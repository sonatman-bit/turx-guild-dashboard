'use client'

import { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext, ReactNode } from 'react'
import Image from 'next/image'
import { User, Pencil, Bell, ShieldAlert, ShieldCheck, ArrowRight, RefreshCw, Loader2, CheckCircle2 } from 'lucide-react'
import { authHeaders, getSessionToken, setSessionToken } from '@/lib/client-session'
import { getAvatarSrc } from '@/lib/wow-avatars'
import {
  isOnboardingComplete,
  loadOnboardingCharacters,
  loadOnboardingProfile,
  saveOnboardingSnapshot,
  type OnboardingCharacter,
  type OnboardingProfile,
} from '@/lib/profile-gate'
import { hashPassword, MIN_PASSWORD_LENGTH, randomSalt, verifyPassword } from '@/lib/password'
import {
  canAccessAdminPanel,
  formatSiteRankLabel,
  isGuildMasterEmail,
  isGuildMasterRole,
  PRIMARY_GUILD_RANKS,
  wipeLegacyTurxData,
  type GuildRank,
  type PrimaryGuildRank,
} from '@/lib/turx-identity'
import { cn } from '@/lib/utils'
import { GoldButton, GhostButton, Modal, Field, inputClass } from './ui'
import { useToast } from './toast'

export type { GuildRank, PrimaryGuildRank }
export type PreviewRankMode = null | 'guest' | PrimaryGuildRank
const PREVIEW_STORAGE_KEY = 'turx_preview_state_v1'
type AuthStep = 'form' | 'verify' | 'forgot' | 'reset'
type LoginResult = 'ok' | 'not_found' | 'bad_password' | 'store_down' | 'server_error'

interface UserAccount {
  username: string
  email: string
  role: GuildRank
}

interface StoredAccount extends UserAccount {
  salt: string
  passwordHash: string
}

interface AuthContextType {
  user: UserAccount | null
  realUser: UserAccount | null
  canPreviewRanks: boolean
  previewRank: PreviewRankMode
  previewOnboardingLocked: boolean
  isPreviewMode: boolean
  setPreviewRank: (mode: PreviewRankMode) => void
  setPreviewOnboardingLocked: (locked: boolean) => void
  clearPreviewRank: () => void
  login: (username: string, password: string) => Promise<LoginResult>
  logout: () => void
  signup: (username: string, email: string, password: string) => Promise<void>
  updateUser: (username: string, email: string) => void
  resetPasswordForEmail: (email: string, password: string, token?: string) => Promise<boolean>
  hydrateFromServerSession: (options?: { preferCookie?: boolean }) => Promise<{ user: UserAccount; profileComplete: boolean } | null>
  hydratingSession: boolean
  profileComplete: boolean
  refreshProfileGate: () => Promise<void>
}

function roleForEmail(email: string): GuildRank {
  return isGuildMasterEmail(email) ? 'Guild Master' : 'OnGoing'
}

function publicUser(account: StoredAccount): UserAccount {
  return { username: account.username, email: account.email, role: roleForEmail(account.email) }
}

const LOCAL_SYNC_SIG_KEY = 'turx_local_synced_sig_v1'

async function pushLocalAccountsToServer(force = false) {
  if (typeof window === 'undefined') return
  const accounts = getRegisteredUsers().map((account) => ({
    username: account.username,
    email: account.email,
    salt: account.salt,
    passwordHash: account.passwordHash,
    profile: loadOnboardingProfile(account.username),
    characters: loadOnboardingCharacters(account.username),
  }))
  if (accounts.length === 0) return
  const sig = JSON.stringify(accounts.map((a) => [a.username, a.email, a.passwordHash]))
  if (!force) {
    try {
      if (localStorage.getItem(LOCAL_SYNC_SIG_KEY) === sig) return
    } catch {
      // ignore storage errors
    }
  }
  const res = await fetch('/api/auth/sync-local', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ accounts }),
  }).catch(() => null)
  if (res?.ok) {
    try {
      localStorage.setItem(LOCAL_SYNC_SIG_KEY, sig)
    } catch {
      // ignore storage errors
    }
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const getRegisteredUsers = (): StoredAccount[] => {
  if (typeof window === 'undefined') return []
  wipeLegacyTurxData()
  const saved = localStorage.getItem('turx_registered_users')
  if (saved) {
    try {
      return JSON.parse(saved) as StoredAccount[]
    } catch {
      return []
    }
  }
  return []
}

const persistUsers = (users: StoredAccount[]) => {
  localStorage.setItem('turx_registered_users', JSON.stringify(users))
}

const saveRegisteredUser = (newUser: StoredAccount) => {
  if (typeof window === 'undefined') return
  const users = getRegisteredUsers()
  const index = users.findIndex(
    (item) =>
      item.username.toLowerCase() === newUser.username.toLowerCase() ||
      item.email.toLowerCase() === newUser.email.toLowerCase(),
  )
  if (index >= 0) users[index] = newUser
  else users.push(newUser)
  persistUsers(users)
}

function readStoredUser(): UserAccount | null {
  if (typeof window === 'undefined') return null
  wipeLegacyTurxData()
  const saved = localStorage.getItem('turx_auth_user')
  if (!saved) return null
  try {
    return JSON.parse(saved) as UserAccount
  } catch {
    return null
  }
}

async function apiJson(path: string, body: Record<string, string>) {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = (await response.json().catch(() => ({}))) as { error?: string; email?: string; ok?: boolean }
  if (!response.ok) {
    throw new Error(data.error || 'İstek başarısız.')
  }
  return data
}

function isValidPreviewRank(value: unknown): value is PreviewRankMode {
  if (value === null || value === 'guest') return true
  return typeof value === 'string' && (PRIMARY_GUILD_RANKS as readonly string[]).includes(value)
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [realUser, setRealUser] = useState<UserAccount | null>(() => readStoredUser())
  const [realProfileComplete, setRealProfileComplete] = useState(() => {
    const stored = readStoredUser()
    return stored ? isOnboardingComplete(stored.username) : true
  })
  const [previewRankState, setPreviewRankState] = useState<PreviewRankMode>(null)
  const [previewOnboardingLockedState, setPreviewOnboardingLockedState] = useState(false)
  const [hydratingSession, setHydratingSession] = useState(false)
  const hydrateInFlightRef = useRef<Promise<{ user: UserAccount; profileComplete: boolean } | null> | null>(null)
  const hydrateInFlightPreferCookieRef = useRef(false)

  const canPreviewRanks = Boolean(realUser && isGuildMasterRole(realUser.role, realUser.email))

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const raw = sessionStorage.getItem(PREVIEW_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as { rank?: unknown; onboardingLocked?: unknown }
      if (isValidPreviewRank(parsed.rank)) {
        setPreviewRankState(parsed.rank)
      }
      if (typeof parsed.onboardingLocked === 'boolean') {
        setPreviewOnboardingLockedState(parsed.onboardingLocked)
      }
    } catch {
      // ignore corrupted sessionStorage
    }
  }, [])

  const persistPreviewState = useCallback((rank: PreviewRankMode, onboardingLocked: boolean) => {
    if (typeof window === 'undefined') return
    try {
      if (rank === null && !onboardingLocked) {
        sessionStorage.removeItem(PREVIEW_STORAGE_KEY)
      } else {
        sessionStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify({ rank, onboardingLocked }))
      }
    } catch {
      // ignore storage quota errors
    }
  }, [])

  const setPreviewRank = useCallback(
    (mode: PreviewRankMode) => {
      if (!canPreviewRanks) return
      if (mode === null) {
        setPreviewRankState(null)
        setPreviewOnboardingLockedState(false)
        persistPreviewState(null, false)
        return
      }
      if (mode === 'guest') {
        setPreviewRankState('guest')
        setPreviewOnboardingLockedState(false)
        persistPreviewState('guest', false)
        return
      }
      setPreviewRankState(mode)
      persistPreviewState(mode, previewOnboardingLockedState)
    },
    [canPreviewRanks, persistPreviewState, previewOnboardingLockedState],
  )

  const setPreviewOnboardingLocked = useCallback(
    (locked: boolean) => {
      if (!canPreviewRanks) return
      if (locked) {
        const nextRank: PreviewRankMode =
          previewRankState === null || previewRankState === 'guest' ? 'OnGoing' : previewRankState
        setPreviewRankState(nextRank)
        setPreviewOnboardingLockedState(true)
        persistPreviewState(nextRank, true)
      } else {
        setPreviewOnboardingLockedState(false)
        persistPreviewState(previewRankState, false)
      }
    },
    [canPreviewRanks, persistPreviewState, previewRankState],
  )

  const clearPreviewRank = useCallback(() => {
    setPreviewRankState(null)
    setPreviewOnboardingLockedState(false)
    persistPreviewState(null, false)
  }, [persistPreviewState])

  const previewRank: PreviewRankMode = canPreviewRanks ? previewRankState : null
  const previewOnboardingLocked = Boolean(canPreviewRanks && previewRank !== 'guest' && previewOnboardingLockedState)
  const isPreviewMode = Boolean(canPreviewRanks && (previewRank !== null || previewOnboardingLocked))

  const user = useMemo<UserAccount | null>(() => {
    if (!realUser) return null
    if (!canPreviewRanks || previewRank === null) return realUser
    if (previewRank === 'guest') return null
    return { ...realUser, role: previewRank }
  }, [realUser, canPreviewRanks, previewRank])

  const profileComplete = previewOnboardingLocked && user ? false : realProfileComplete

  const hydrateFromServerSession = async (
    options?: { preferCookie?: boolean },
  ): Promise<{ user: UserAccount; profileComplete: boolean } | null> => {
    const preferCookie = Boolean(options?.preferCookie)
    if (hydrateInFlightRef.current && (!preferCookie || hydrateInFlightPreferCookieRef.current)) {
      return hydrateInFlightRef.current
    }
    hydrateInFlightPreferCookieRef.current = preferCookie
    const run = (async () => {
      setHydratingSession(true)
      try {
        const response = await fetch('/api/auth/me', {
          credentials: 'same-origin',
          headers: preferCookie ? undefined : authHeaders(),
          cache: 'no-store',
        })
        if (!response.ok) {
          if (response.status === 401 || response.status === 404) {
            setSessionToken(null)
          }
          return null
        }
        const data = (await response.json()) as {
          user?: UserAccount
          token?: string
          profileComplete?: boolean
          profile?: OnboardingProfile | null
          characters?: OnboardingCharacter[]
        }
        if (!data.user) return null
        if (data.token) setSessionToken(data.token)
        if (data.profile || data.characters) {
          saveOnboardingSnapshot(data.user.username, data.profile || {}, data.characters || [])
        }
        setRealUser(data.user)
        setRealProfileComplete(Boolean(data.profileComplete))
        return { user: data.user, profileComplete: Boolean(data.profileComplete) }
      } catch {
        return null
      } finally {
        setHydratingSession(false)
        hydrateInFlightRef.current = null
        hydrateInFlightPreferCookieRef.current = false
      }
    })()
    hydrateInFlightRef.current = run
    return run
  }

  useEffect(() => {
    const googleAuthOk = new URLSearchParams(window.location.search).get('google_auth') === 'ok'
    if (googleAuthOk) {
      // Do NOT let a stale localStorage token overwrite the brand-new Google OAuth cookie
      void hydrateFromServerSession({ preferCookie: true })
    } else {
      const token = getSessionToken()
      if (token) setSessionToken(token)
      if (!realUser && token) {
        void hydrateFromServerSession()
      }
    }
    void pushLocalAccountsToServer()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (realUser) {
      localStorage.setItem('turx_auth_user', JSON.stringify(realUser))
    }
  }, [realUser])

  const refreshProfileGate = async () => {
    if (!realUser) {
      setRealProfileComplete(true)
      return
    }
    if (!getSessionToken()) {
      setRealProfileComplete(isOnboardingComplete(realUser.username))
      return
    }
    try {
      const response = await fetch('/api/profile', { credentials: 'same-origin', headers: authHeaders() })
      const data = (await response.json().catch(() => ({}))) as { profileComplete?: boolean; role?: GuildRank }
      if (response.ok && typeof data.profileComplete === 'boolean') {
        setRealProfileComplete(data.profileComplete)
        if (data.role && data.role !== realUser.role) {
          setRealUser((prev) => (prev ? { ...prev, role: data.role! } : prev))
        }
        return
      }
    } catch {
      // fall back to local snapshot
    }
    setRealProfileComplete(isOnboardingComplete(realUser.username))
  }

  useEffect(() => {
    if (realUser) void refreshProfileGate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [realUser?.username])

  const applyServerSession = async (response: Response) => {
    const data = (await response.json()) as {
      user: UserAccount
      token?: string
      profileComplete?: boolean
      profile?: OnboardingProfile | null
      characters?: OnboardingCharacter[]
    }
    if (data.token) setSessionToken(data.token)
    if (data.profile || data.characters) {
      saveOnboardingSnapshot(data.user.username, data.profile || {}, data.characters || [])
    }
    setRealUser(data.user)
    setRealProfileComplete(Boolean(data.profileComplete))
    return 'ok' as const
  }

  const serverLogin = (name: string, pass: string) =>
    fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: name, password: pass }),
    })

  const login = async (username: string, password: string): Promise<LoginResult> => {
    try {
      let response = await serverLogin(username, password)
      if (response.ok) return applyServerSession(response)
      if (response.status === 401) return 'bad_password'
      if (response.status === 503) return 'store_down'

      if (response.status === 404) {
        const found = getRegisteredUsers().find(
          (item) =>
            item.username.toLowerCase() === username.toLowerCase() ||
            item.email.toLowerCase() === username.toLowerCase(),
        )
        if (found?.salt && found.passwordHash && (await verifyPassword(password, found.salt, found.passwordHash))) {
          await fetch('/api/auth/register', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: found.username, email: found.email, password }),
          }).catch(() => undefined)
        }
        await pushLocalAccountsToServer(true)
        response = await serverLogin(found?.username || username, password)
        if (response.ok) return applyServerSession(response)
        if (response.status === 401) return 'bad_password'
        if (response.status === 404) return 'not_found'
      }

      return 'server_error'
    } catch {
      return 'server_error'
    }
  }

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('turx_auth_user')
      sessionStorage.removeItem(PREVIEW_STORAGE_KEY)
    }
    setSessionToken(null)
    setRealUser(null)
    setRealProfileComplete(true)
    setPreviewRankState(null)
    setPreviewOnboardingLockedState(false)
  }

  const signup = async (username: string, email: string, password: string) => {
    const salt = randomSalt()
    const passwordHash = await hashPassword(password, salt)
    const stored: StoredAccount = {
      username,
      email,
      role: roleForEmail(email),
      salt,
      passwordHash,
    }

    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    })
    if (response.status === 409) {
      throw new Error('Bu kullanıcı adı veya e-posta zaten kayıtlı.')
    }
    if (!response.ok && response.status !== 503) {
      const data = (await response.json().catch(() => ({}))) as { error?: string }
      throw new Error(data.error || 'Hesap sunucuya kaydedilemedi.')
    }

    saveRegisteredUser(stored)
    await pushLocalAccountsToServer()
    if (response.ok) {
      const data = (await response.json()) as { user?: UserAccount; token?: string }
      if (data.token) setSessionToken(data.token)
      setRealUser(data.user || publicUser(stored))
    } else {
      setRealUser(publicUser(stored))
    }
    setRealProfileComplete(false)
  }

  const updateUser = (username: string, email: string) => {
    if (realUser) {
      const nextRole = isGuildMasterEmail(email) ? 'Guild Master' : realUser.role
      const updated = { ...realUser, username, email, role: nextRole }
      setRealUser(updated)
    }
  }

  const resetPasswordForEmail = async (email: string, password: string, token?: string) => {
    if (token) {
      try {
        await apiJson('/api/auth/reset-password', { token, password })
      } catch (err) {
        if (err instanceof Error && err.message.includes('Hesap deposu')) {
          // continue to local fallback
        } else {
          throw err
        }
      }
    }
    const users = getRegisteredUsers()
    const found = users.find((item) => item.email.toLowerCase() === email.toLowerCase())
    if (!found) return Boolean(token)
    const salt = randomSalt()
    const passwordHash = await hashPassword(password, salt)
    saveRegisteredUser({ ...found, salt, passwordHash })
    return true
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        realUser,
        canPreviewRanks,
        previewRank,
        previewOnboardingLocked,
        isPreviewMode,
        setPreviewRank,
        setPreviewOnboardingLocked,
        clearPreviewRank,
        login,
        logout,
        signup,
        updateUser,
        resetPasswordForEmail,
        hydrateFromServerSession,
        hydratingSession,
        profileComplete,
        refreshProfileGate,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function openTurxAuthModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('turx:open-auth'))
  }
}

type AdminActionItemDto = {
  id: string
  category: 'armory' | 'applications' | 'bank' | 'raids' | 'anonymous' | 'main_change'
  severity: 'high' | 'medium' | 'info'
  title: string
  description: string
  count: number
  targetTab: 'admin' | 'bank' | 'raid-signup'
  targetSubTab?: 'members' | 'applications' | 'anonymous'
  previewItems: string[]
}

type AdminActionCenterDto = {
  totalCount: number
  highPriorityCount: number
  unreadAnonymousCount?: number
  lastArmoryCheckAt: string | null
  armorySource?: 'cron' | 'manual' | null
  items: AdminActionItemDto[]
}

export function AuthNavbarWidget({
  onNavigate,
  onUnreadAnonymousCountChange,
}: {
  onNavigate?: (tab: 'profile' | 'admin' | 'bank' | 'raid-signup') => void
  onUnreadAnonymousCountChange?: (count: number) => void
}) {
  const { user, login, logout, signup, resetPasswordForEmail, hydrateFromServerSession } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [userAvatar, setUserAvatar] = useState<string | null>(null)
  const [googleEnabled, setGoogleEnabled] = useState(false)
  const [adminCenter, setAdminCenter] = useState<AdminActionCenterDto>({
    totalCount: 0,
    highPriorityCount: 0,
    lastArmoryCheckAt: null,
    armorySource: null,
    items: [],
  })
  const [adminCenterOpen, setAdminCenterOpen] = useState(false)
  const [armoryRefreshing, setArmoryRefreshing] = useState(false)
  const isStaff = canAccessAdminPanel(user?.role)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || user) return
    fetch('/api/auth/google?status=1')
      .then(async (res) => {
        if (!res.ok) return
        const data = (await res.json().catch(() => ({}))) as { enabled?: boolean }
        setGoogleEnabled(Boolean(data.enabled))
      })
      .catch(() => setGoogleEnabled(false))
  }, [mounted, user])

  useEffect(() => {
    if (!user) {
      setUnreadCount(0)
      setUserAvatar(null)
      return
    }

    const refreshAvatar = () => {
      const prof = loadOnboardingProfile(user.username)
      if (prof?.selectedAvatar) {
        setUserAvatar(prof.selectedAvatar)
      }
    }

    const fetchUnreadCount = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      fetch('/api/messages?countOnly=1', { credentials: 'same-origin', headers: authHeaders() })
        .then(async (res) => {
          if (!res.ok) return
          const data = (await res.json().catch(() => ({}))) as { unreadCount?: number }
          if (typeof data.unreadCount === 'number') {
            setUnreadCount(data.unreadCount)
          }
        })
        .catch(() => undefined)
    }

    refreshAvatar()
    fetchUnreadCount()
    window.addEventListener('turx:messages-updated', fetchUnreadCount)
    window.addEventListener('turx:profile-saved', refreshAvatar)
    const interval = setInterval(fetchUnreadCount, 20 * 60_000)

    return () => {
      window.removeEventListener('turx:messages-updated', fetchUnreadCount)
      window.removeEventListener('turx:profile-saved', refreshAvatar)
      clearInterval(interval)
    }
  }, [user?.username])

  useEffect(() => {
    if (!user || !isStaff) {
      setAdminCenter({
        totalCount: 0,
        highPriorityCount: 0,
        unreadAnonymousCount: 0,
        lastArmoryCheckAt: null,
        armorySource: null,
        items: [],
      })
      onUnreadAnonymousCountChange?.(0)
      return
    }

    const fetchAdminTasks = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      fetch('/api/admin/action-center', {
        credentials: 'same-origin',
        headers: authHeaders(),
        cache: 'no-store',
      })
        .then(async (res) => {
          if (!res.ok) return
          const data = (await res.json().catch(() => null)) as AdminActionCenterDto | null
          if (data && Array.isArray(data.items)) {
            setAdminCenter(data)
            const anonCount =
              typeof data.unreadAnonymousCount === 'number'
                ? data.unreadAnonymousCount
                : data.items.find((i) => i.category === 'anonymous')?.count ?? 0
            onUnreadAnonymousCountChange?.(anonCount)
          }
        })
        .catch(() => undefined)
    }

    fetchAdminTasks()
    window.addEventListener('turx:admin-tasks-updated', fetchAdminTasks)
    window.addEventListener('turx:anonymous-messages-updated', fetchAdminTasks)
    const timer = setInterval(fetchAdminTasks, 15 * 60_000)

    return () => {
      window.removeEventListener('turx:admin-tasks-updated', fetchAdminTasks)
      window.removeEventListener('turx:anonymous-messages-updated', fetchAdminTasks)
      clearInterval(timer)
    }
  }, [user?.username, isStaff, onUnreadAnonymousCountChange])

  const [authModalOpen, setAuthModalOpen] = useState(false)

  useEffect(() => {
    const handleOpen = () => setAuthModalOpen(true)
    window.addEventListener('turx:open-auth', handleOpen)
    return () => window.removeEventListener('turx:open-auth', handleOpen)
  }, [])
  const [isSignup, setIsSignup] = useState(false)
  const [step, setStep] = useState<AuthStep>('form')
  const [pendingData, setPendingData] = useState<{ username: string; email: string; pass: string } | null>(null)
  const [inputCode, setInputCode] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [resetEmail, setResetEmail] = useState('')
  const [forgotSentHint, setForgotSentHint] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const toast = useToast()
  const googleHandledRef = useRef(false)

  useEffect(() => {
    if (!mounted || googleHandledRef.current) return
    const params = new URLSearchParams(window.location.search)
    const googleStatus = params.get('google_auth')
    if (!googleStatus) return
    googleHandledRef.current = true

    const cleanUrl = () => {
      const url = new URL(window.location.href)
      url.searchParams.delete('google_auth')
      url.searchParams.delete('reason')
      window.history.replaceState({}, '', url.pathname + url.search)
    }

    if (googleStatus === 'ok') {
      hydrateFromServerSession({ preferCookie: true }).then((hydrated) => {
        cleanUrl()
        if (!hydrated) {
          toast({
            variant: 'error',
            title: 'Google oturumu başlatılamadı',
            description: 'Oturum doğrulanamadı. Lütfen sayfayı yenileyip tekrar dene veya e-posta ile giriş yap.',
          })
          return
        }
        if (!hydrated.profileComplete) onNavigate?.('profile')
        toast({
          title: 'Google ile giriş başarılı',
          description: hydrated.profileComplete
            ? `Hoş geldin, ${hydrated.user.username}!`
            : `Hoş geldin, ${hydrated.user.username}. Devam etmek için profilini ve Main karakterini tamamla.`,
        })
      })
    } else {
      const reason = params.get('reason')
      cleanUrl()
      toast({
        variant: 'error',
        title: 'Google ile giriş tamamlanamadı',
        description:
          reason === 'cancelled'
            ? 'Google oturum açma işlemi iptal edildi.'
            : reason === 'unverified'
              ? 'Google hesabının e-posta adresi doğrulanmamış.'
              : 'Google girişi sırasında bir sorun oluştu. E-posta ile devam edebilirsin.',
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted])

  useEffect(() => {
    if (!mounted) return
    const token = new URLSearchParams(window.location.search).get('reset')
    if (!token) return
    setResetToken(token)
    setIsSignup(false)
    setStep('reset')
    setAuthModalOpen(true)
    setBusy(true)
    apiJson('/api/auth/verify-reset', { token })
      .then((data) => {
        if (data.email) setResetEmail(data.email)
      })
      .catch((err: unknown) => {
        toast({
          title: 'Sıfırlama bağlantısı geçersiz',
          description: err instanceof Error ? err.message : 'Bağlantının süresi dolmuş olabilir.',
        })
        setStep('forgot')
      })
      .finally(() => {
        setBusy(false)
        const url = new URL(window.location.href)
        url.searchParams.delete('reset')
        window.history.replaceState({}, '', url.pathname + url.search)
      })
  }, [mounted])

  if (!mounted) {
    return <div className="h-9 w-24" />
  }

  const modalTitle =
    step === 'verify'
      ? 'E-posta adresini doğrula'
      : step === 'forgot'
        ? 'Şifremi unuttum'
        : step === 'reset'
          ? 'Yeni şifre belirle'
          : isSignup
            ? 'TURX — Yeni Hesap Oluştur (Sign Up)'
            : 'TURX — Hesaba Giriş Yap (Log In)'

  const handleAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const username = ((formData.get('username') as string) || '').trim()
    const email = ((formData.get('email') as string) || '').trim().toLowerCase()
    const password = (formData.get('password') as string) || ''
    const passwordConfirm = (formData.get('passwordConfirm') as string) || ''

    const existingUsers = getRegisteredUsers()

    if (isSignup) {
      if (password.length < MIN_PASSWORD_LENGTH) {
        toast({ variant: 'error', title: 'Hata', description: `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalı.` })
        return
      }
      if (password !== passwordConfirm) {
        toast({ variant: 'error', title: 'Hata', description: 'Girdiğiniz şifreler birbiriyle eşleşmiyor!' })
        return
      }

      const usernameExists = existingUsers.some((item) => item.username.toLowerCase() === username.toLowerCase())
      const emailExists = existingUsers.some((item) => item.email.toLowerCase() === email.toLowerCase())

      if (usernameExists) {
        toast({ variant: 'error', title: 'Kayıt Hatası', description: `"${username}" kullanıcı adı zaten alınmış.` })
        return
      }
      if (emailExists) {
        toast({ variant: 'error', title: 'Kayıt Hatası', description: `"${email}" e-posta adresiyle zaten bir hesap kayıtlı.` })
        return
      }

      setBusy(true)
      try {
        // Server-side uniqueness check for username/profile name and email before sending code
        const checkRes = await fetch(
          `/api/profile/check-name?username=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}`,
          { cache: 'no-store' },
        )
        if (checkRes.ok) {
          const checkData = (await checkRes.json().catch(() => ({}))) as {
            usernameTaken?: boolean
            emailTaken?: boolean
            message?: string
          }
          if (checkData.usernameTaken) {
            toast({
              variant: 'error',
              title: 'Profil / Kullanıcı Adı Kullanılıyor',
              description:
                checkData.message ||
                `"${username}" ismi daha önce kullanılmış. Lütfen başka bir isim seçin.`,
            })
            return
          }
          if (checkData.emailTaken) {
            toast({
              variant: 'error',
              title: 'E-posta Zaten Kayıtlı',
              description:
                checkData.message || `"${email}" e-posta adresiyle zaten bir hesap kayıtlı.`,
            })
            return
          }
        }

        await apiJson('/api/auth/send-code', { purpose: 'signup', email })
        setPendingData({ username, email, pass: password })
        setInputCode('')
        setStep('verify')
        toast({
          title: 'Doğrulama kodu e-postana gönderildi',
          description: `${email} gelen kutusunu (ve spam klasörünü) kontrol et. Kod ekranda gösterilmez.`,
        })
      } catch (err: unknown) {
        toast({
          variant: 'error',
          title: 'Kod gönderilemedi',
          description: err instanceof Error ? err.message : 'E-posta gönderilemedi.',
        })
      } finally {
        setBusy(false)
      }
      return
    }

    setBusy(true)
    try {
      const result = await login(username, password)
      if (result === 'store_down') {
        toast({
          variant: 'error',
          title: 'Önizleme deposu bağlı değil',
          description: 'Hesap deposu şu an bağlı değil. Canlı siteden giriş yapın.',
        })
        return
      }
      if (result === 'server_error') {
        toast({
          variant: 'error',
          title: 'Giriş şu an yapılamıyor',
          description: 'Sunucu hesabı doğrulayamadı. Biraz sonra tekrar dene.',
        })
        return
      }
      if (result === 'not_found') {
        toast({
          variant: 'error',
          title: 'Giriş Hatası',
          description: 'Bu kullanıcı adı kayıtlı değil. Lütfen kontrol et veya kayıt ol.',
        })
        return
      }
      if (result === 'bad_password') {
        toast({ variant: 'error', title: 'Giriş Hatası', description: 'Şifre yanlış. Tekrar dene veya şifremi unuttum kullan.' })
        return
      }
      const locked = !isOnboardingComplete(username)
      if (locked) onNavigate?.('profile')
      toast({
        title: 'Giriş Başarılı',
        description: locked
          ? `Hoş geldin, ${username}. Devam etmek için profilini tamamla.`
          : `Hoş geldin, ${username}`,
      })
      setAuthModalOpen(false)
    } finally {
      setBusy(false)
    }
  }

  const handleVerifySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!pendingData) return
    setBusy(true)
    try {
      await apiJson('/api/auth/verify-code', { email: pendingData.email, code: inputCode.trim() })
      await signup(pendingData.username, pendingData.email, pendingData.pass)
      onNavigate?.('profile')
      const gm = isGuildMasterEmail(pendingData.email)
      toast({
        title: gm ? 'GM hesabı oluşturuldu' : 'Kayıt Tamamlandı!',
        description: gm
          ? `Hoş geldin ${pendingData.username}. Guild Master yetkin aktif. Önce profilini ve Main karakterini kaydet.`
          : `Hoş geldin ${pendingData.username}. Lonca paneline geçmeden önce profilini ve Main karakterini kaydet.`,
      })
      setAuthModalOpen(false)
      setStep('form')
      setPendingData(null)
      setInputCode('')
    } catch (err: unknown) {
      toast({
        title: 'Doğrulama Hatası',
        description: err instanceof Error ? err.message : 'Girdiğiniz onay kodu hatalı!',
      })
    } finally {
      setBusy(false)
    }
  }

  const handleForgotSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const identifier = ((formData.get('email') as string) || '').trim()
    setBusy(true)
    setForgotSentHint(null)
    try {
      const res = (await apiJson('/api/auth/send-code', {
        purpose: 'reset',
        identifier,
        email: identifier,
      })) as { ok?: boolean; maskedEmail?: string }
      const targetLabel = res.maskedEmail || identifier
      setForgotSentHint(targetLabel)
      toast({
        title: 'Sıfırlama bağlantısı gönderildi',
        description: `${targetLabel} adresine link gönderildi. Gelen kutusunda yoksa Spam / Gereksiz klasörünü kontrol et.`,
      })
    } catch (err: unknown) {
      toast({
        variant: 'error',
        title: 'Sıfırlama bağlantısı gönderilemedi',
        description: err instanceof Error ? err.message : 'Daha sonra tekrar dene.',
      })
    } finally {
      setBusy(false)
    }
  }

  const handleResetSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const password = (formData.get('password') as string) || ''
    const passwordConfirm = (formData.get('passwordConfirm') as string) || ''
    if (password.length < MIN_PASSWORD_LENGTH) {
      toast({ title: 'Hata', description: `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalı.` })
      return
    }
    if (password !== passwordConfirm) {
      toast({ title: 'Hata', description: 'Girdiğiniz şifreler birbiriyle eşleşmiyor!' })
      return
    }
    setBusy(true)
    try {
      const verified = await apiJson('/api/auth/verify-reset', { token: resetToken })
      const email = verified.email || resetEmail
      if (!email) throw new Error('Sıfırlama bağlantısı geçersiz.')
      const updated = await resetPasswordForEmail(email, password, resetToken)
      if (!updated) {
        toast({
          title: 'Hesap bu tarayıcıda yok',
          description: 'Şifre ancak kayıt olduğun tarayıcıda güncellenebilir.',
        })
        return
      }
      toast({ title: 'Şifre güncellendi', description: 'Yeni şifrenle giriş yapabilirsin.' })
      setAuthModalOpen(true)
      setIsSignup(false)
      setStep('form')
      setResetToken('')
      setResetEmail('')
    } catch (err: unknown) {
      toast({
        title: 'Şifre sıfırlanamadı',
        description: err instanceof Error ? err.message : 'Bağlantı geçersiz.',
      })
    } finally {
      setBusy(false)
    }
  }

  const handleGoogleLogin = () => {
    if (!googleEnabled) {
      toast({
        variant: 'info',
        title: 'Google girişi şu an aktif değil',
        description: 'Gmail dahil tüm e-posta adreslerinle aşağıdaki formdan güvenle kayıt olabilirsin.',
      })
      return
    }
    window.location.href = '/api/auth/google'
  }

  const handleLogout = () => {
    logout()
    if (typeof window !== 'undefined') {
      localStorage.removeItem('turx_auth_user')
    }
    toast({ title: 'Çıkış Yapıldı', description: 'Oturum sonlandırıldı.' })
  }

  return (
    <div className="flex items-center gap-3">
      {user ? (
        <div className="flex items-center gap-3.5 rounded-xl border border-gold/40 bg-gradient-to-r from-[#071422] to-card px-4 py-2.5 shadow-lg">
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('profile')}
            className="group flex items-center gap-3.5 text-left cursor-pointer rounded-lg transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-gold"
            title="Profil ve Karakter Sayfasına Git"
          >
            <div className="relative flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-gold/15 text-gold shadow-[0_0_12px_rgb(212,175,55/0.3)] overflow-hidden transition group-hover:scale-105 group-hover:shadow-[0_0_16px_rgb(212,175,55/0.55)]">
              {userAvatar ? (
                <Image
                  src={getAvatarSrc(userAvatar)}
                  alt={user.username}
                  width={40}
                  height={40}
                  className="size-full rounded-full object-cover"
                />
              ) : (
                <User className="size-5" />
              )}
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-card bg-success z-10" />
              {unreadCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 z-20 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-black text-white shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse"
                  title={`${unreadCount} okunmamış mesaj`}
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </div>

            <div className="flex flex-col text-left leading-tight">
              <span className="text-sm font-bold text-foreground flex items-center gap-1.5 group-hover:text-gold transition">
                {user.username}
                <span
                  className={cn(
                    'rounded px-1.5 py-0.2 text-[10px] font-semibold border',
                    formatSiteRankLabel(user.role) === 'OnGoing'
                      ? 'bg-amber-500/15 text-amber-300 border-amber-400/40'
                      : formatSiteRankLabel(user.role) === 'Görevli'
                        ? 'bg-neon/10 text-neon border-neon/40'
                        : formatSiteRankLabel(user.role) === 'Turx'
                          ? 'bg-sky-500/15 text-sky-300 border-sky-400/40'
                          : 'bg-gold/15 text-gold border-gold/30',
                  )}
                >
                  {formatSiteRankLabel(user.role)}
                </span>
              </span>
              <span className="text-xs text-muted-foreground mt-0.5">{user.email}</span>
            </div>
          </button>

          <div className="flex items-center gap-1.5 ml-2 pl-3 border-l border-border">
            {isStaff && (
              <button
                type="button"
                onClick={() => setAdminCenterOpen(true)}
                className={cn(
                  'relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition cursor-pointer',
                  adminCenter.totalCount > 0
                    ? adminCenter.highPriorityCount > 0
                      ? 'border-red-500/80 bg-red-500/20 text-red-200 hover:bg-red-500/30 shadow-[0_0_14px_rgba(239,68,68,0.45)] animate-pulse'
                      : 'border-gold/70 bg-gold/20 text-gold hover:bg-gold/30 shadow-[0_0_12px_rgba(212,175,55,0.4)] animate-pulse'
                    : 'border-border/80 bg-background/50 text-muted-foreground hover:border-gold/40 hover:text-gold',
                )}
                title={
                  adminCenter.totalCount > 0
                    ? `${adminCenter.totalCount} bekleyen yönetim işi / hatırlatma (Tıklayıp listeyi gör)`
                    : 'Yönetim Bildirimleri & Yapılacak İşler (Bekleyen iş yok)'
                }
              >
                {adminCenter.totalCount > 0 ? (
                  <>
                    <span className="relative flex size-2.5 shrink-0">
                      <span
                        className={cn(
                          'absolute inline-flex size-full animate-ping rounded-full opacity-80',
                          adminCenter.highPriorityCount > 0 ? 'bg-red-400' : 'bg-gold',
                        )}
                      />
                      <span
                        className={cn(
                          'relative inline-flex size-2.5 rounded-full',
                          adminCenter.highPriorityCount > 0 ? 'bg-red-500' : 'bg-gold',
                        )}
                      />
                    </span>
                    <ShieldAlert className="size-3.5 shrink-0" />
                    <span className="text-xs font-black tabular-nums">{adminCenter.totalCount}</span>
                  </>
                ) : (
                  <ShieldCheck className="size-4 text-emerald-400/80" />
                )}
              </button>
            )}

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('profile')}
                className="relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gold/15 border border-gold/50 text-gold hover:bg-gold/25 transition cursor-pointer shadow-[0_0_10px_rgba(212,175,55,0.25)]"
                title={`${unreadCount} okunmamış lonca mesajı (Profile Git)`}
              >
                <Bell className="size-3.5 text-gold animate-bounce" />
                <span className="text-xs font-bold">{unreadCount}</span>
              </button>
            )}

            <GhostButton
              onClick={() => onNavigate && onNavigate('profile')}
              className="p-2 text-silver hover:text-gold hover:bg-gold/10 transition rounded-lg cursor-pointer"
              title="Detaylı Profil ve Karakter Sayfasına Git"
            >
              <Pencil className="size-4" />
            </GhostButton>

            <GhostButton onClick={handleLogout} className="text-xs py-1.5 px-3 text-muted-foreground hover:text-destructive cursor-pointer">
              Çıkış Yap
            </GhostButton>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <GhostButton
            onClick={() => {
              setIsSignup(false)
              setStep('form')
              setAuthModalOpen(true)
            }}
            className="text-xs py-1.5 px-3 cursor-pointer"
          >
            Giriş Yap
          </GhostButton>
          <GoldButton
            onClick={() => {
              setIsSignup(true)
              setStep('form')
              setAuthModalOpen(true)
            }}
            className="text-xs py-1.5 px-3 cursor-pointer"
          >
            Kayıt Ol
          </GoldButton>
        </div>
      )}

      <Modal
        open={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false)
          setStep('form')
          setForgotSentHint(null)
        }}
        title={modalTitle}
        description="Alliance PvE (EU) - Forever Guild Yönetim Paneli"
      >
        {step === 'verify' ? (
          <form onSubmit={handleVerifySubmit} className="flex flex-col gap-4">
            <div className="rounded-lg border border-neon/30 bg-neon/10 p-3 text-xs text-neon">
              <p className="font-bold">Kod e-postana gönderildi</p>
              <p className="mt-1 text-muted-foreground">
                <span className="text-foreground font-semibold">{pendingData?.email}</span> adresine giden 6 haneli
                kodu gir. Gelen kutusu boşsa spam klasörüne bak.
              </p>
            </div>

            <Field label="6 Haneli Onay Kodu">
              <input
                name="code"
                type="text"
                inputMode="numeric"
                required
                maxLength={6}
                autoComplete="one-time-code"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.replace(/\D/g, ''))}
                className={inputClass + ' text-center font-mono tracking-widest text-lg'}
                placeholder="______"
              />
            </Field>

            <div className="flex justify-end gap-2 pt-3 border-t border-border">
              <GhostButton
                type="button"
                onClick={() => {
                  setStep('form')
                  setInputCode('')
                }}
                className="cursor-pointer"
              >
                Geri Dön
              </GhostButton>
              <GoldButton type="submit" disabled={busy} className="cursor-pointer">
                {busy ? 'Kontrol ediliyor…' : 'Kodu Onayla ve Kaydı Tamamla'}
              </GoldButton>
            </div>
          </form>
        ) : step === 'forgot' ? (
          <form onSubmit={handleForgotSubmit} className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              Kayıtlı <strong>e-posta adresini</strong>, <strong>kullanıcı adını</strong> veya{' '}
              <strong>karakter adını</strong> yaz; şifre sıfırlama bağlantısı hesabındaki kayıtlı e-postaya
              gönderilir.
            </p>
            {forgotSentHint && (
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-200">
                <p className="font-bold text-emerald-300">Sıfırlama linki gönderildi ✓</p>
                <p className="mt-1">
                  Bağlantı <strong className="text-foreground">{forgotSentHint}</strong> adresine gönderildi (30 dk
                  geçerli). Gelen kutunda görünmüyorsa <strong>Spam / Gereksiz / Tanıtımlar</strong> klasörlerini
                  kontrol et.
                </p>
                <p className="mt-1 text-[11px] text-emerald-200/80">
                  Mail hâlâ ulaşmıyorsa Guild Master&apos;dan tek kullanımlık sıfırlama linki isteyebilir veya Gmail
                  hesabınla <em>Google ile Devam Et</em> seçeneğini kullanabilirsin.
                </p>
              </div>
            )}
            <Field label="E-posta, Kullanıcı Adı veya Karakter Adı">
              <input
                name="email"
                type="text"
                required
                className={inputClass}
                placeholder="ornek@mail.com veya karakter adın (ör. Zelthara)"
              />
            </Field>
            <div className="flex justify-between items-center pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => {
                  setForgotSentHint(null)
                  setStep('form')
                }}
                className="text-xs text-gold hover:underline cursor-pointer font-medium"
              >
                Girişe dön
              </button>
              <GoldButton type="submit" disabled={busy} className="cursor-pointer">
                {busy ? 'Gönderiliyor…' : forgotSentHint ? 'Tekrar gönder' : 'Sıfırlama linki gönder'}
              </GoldButton>
            </div>
          </form>
        ) : step === 'reset' ? (
          <form onSubmit={handleResetSubmit} className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              {resetEmail ? `${resetEmail} için yeni şifre belirle.` : 'Bağlantı doğrulanıyor…'}
            </p>
            <Field label="Yeni Şifre">
              <input name="password" type="password" required minLength={MIN_PASSWORD_LENGTH} className={inputClass} placeholder="••••••••" />
            </Field>
            <Field label="Yeni Şifre (Tekrar)">
              <input name="passwordConfirm" type="password" required minLength={MIN_PASSWORD_LENGTH} className={inputClass} placeholder="••••••••" />
            </Field>
            <div className="flex justify-end gap-2 pt-3 border-t border-border">
              <GoldButton type="submit" disabled={busy || !resetEmail} className="cursor-pointer">
                {busy ? 'Kaydediliyor…' : 'Şifreyi güncelle'}
              </GoldButton>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            {googleEnabled && (
              <>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="flex items-center justify-center gap-3 w-full py-2.5 px-4 rounded-xl border border-border bg-card hover:bg-muted/50 text-foreground font-medium text-sm transition cursor-pointer shadow-sm"
                >
                  <svg className="size-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  Google (Gmail) ile Devam Et
                </button>

                <div className="flex items-center gap-4 text-xs text-muted-foreground uppercase tracking-wider">
                  <div className="h-px bg-border flex-1" />
                  <span>VEYA E-POSTA İLE</span>
                  <div className="h-px bg-border flex-1" />
                </div>
              </>
            )}

            <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
              {isSignup && (
                <div className="rounded-lg border border-gold/35 bg-gold/10 px-3 py-2.5 text-xs leading-relaxed text-silver">
                  <strong className="text-gold">WoW Armory (TURX) Doğrulaması:</strong> Hesap oluşturduktan sonra
                  siteye tam erişim açılmadan önce aktif <strong className="text-foreground">Main</strong> karakterinizin
                  WoW Forever Armory üzerinde <strong className="text-gold">TURX</strong> guildinde olduğu doğrulanacaktır.
                </div>
              )}

              <Field label="Kullanıcı Adı (Siteye Özel)">
                <input name="username" required className={inputClass} placeholder="Kullanıcı adı" autoComplete="username" />
              </Field>

              {isSignup && (
                <Field label="E-posta Adresi">
                  <input name="email" type="email" required className={inputClass} placeholder="eposta@ornek.com" autoComplete="email" />
                </Field>
              )}

              <Field label="Şifre">
                <input
                  name="password"
                  type="password"
                  required
                  minLength={isSignup ? MIN_PASSWORD_LENGTH : undefined}
                  className={inputClass}
                  placeholder="••••••••"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                />
              </Field>

              {isSignup && (
                <Field label="Şifre (Tekrar)">
                  <input
                    name="passwordConfirm"
                    type="password"
                    required
                    minLength={MIN_PASSWORD_LENGTH}
                    className={inputClass}
                    placeholder="••••••••"
                    autoComplete="new-password"
                  />
                </Field>
              )}

              <div className="flex justify-between items-center pt-3 border-t border-border gap-3">
                <div className="flex flex-col items-start gap-1">
                  <button
                    type="button"
                    onClick={() => setIsSignup(!isSignup)}
                    className="text-xs text-gold hover:underline cursor-pointer font-medium"
                  >
                    {isSignup ? 'Zaten hesabın var mı? Giriş yap' : 'Hesabın yok mu? Kayıt ol'}
                  </button>
                  {!isSignup && (
                    <button
                      type="button"
                      onClick={() => {
                        setForgotSentHint(null)
                        setStep('forgot')
                      }}
                      className="text-xs text-muted-foreground hover:text-gold hover:underline cursor-pointer"
                    >
                      Şifremi unuttum
                    </button>
                  )}
                </div>

                <div className="flex gap-2">
                  <GhostButton type="button" onClick={() => setAuthModalOpen(false)} className="cursor-pointer">
                    Vazgeç
                  </GhostButton>
                  <GoldButton type="submit" disabled={busy} className="cursor-pointer">
                    {busy ? 'İşleniyor…' : isSignup ? 'Kodu e-postaya gönder' : 'Giriş Yap'}
                  </GoldButton>
                </div>
              </div>
            </form>
          </div>
        )}
      </Modal>

      {isStaff && (
        <Modal
          open={adminCenterOpen}
          onClose={() => setAdminCenterOpen(false)}
          title="Yönetim Bildirimleri & Yapılacak İşler"
          description="Guild Master ve Görevliler (Officer) için bekleyen onaylar, günlük WoW Armory uyarıları ve hatırlatmalar."
          className="max-w-xl"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/60 px-3.5 py-2.5 text-xs">
              <span className="text-muted-foreground">
                Son WoW Armory Taraması:{' '}
                <strong className="text-silver">
                  {adminCenter.lastArmoryCheckAt
                    ? new Date(adminCenter.lastArmoryCheckAt).toLocaleString('tr-TR', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : 'Henüz yapılmadı'}
                </strong>
                {adminCenter.armorySource === 'cron' && (
                  <span className="ml-1.5 text-[10px] text-neon">(Günlük Oto)</span>
                )}
              </span>
              <GhostButton
                type="button"
                disabled={armoryRefreshing}
                onClick={async () => {
                  setArmoryRefreshing(true)
                  try {
                    const res = await fetch('/api/admin/armory-audit', {
                      credentials: 'same-origin',
                      headers: authHeaders(),
                      cache: 'no-store',
                    })
                    if (res.ok) {
                      window.dispatchEvent(new CustomEvent('turx:admin-tasks-updated'))
                      toast({
                        title: 'WoW Armory Taraması Güncellendi',
                        description: 'Tüm üyelerin TURX guild durumu yenilendi.',
                      })
                    }
                  } finally {
                    setArmoryRefreshing(false)
                  }
                }}
                className="text-[11px] py-1 px-2.5 cursor-pointer"
              >
                {armoryRefreshing ? <Loader2 className="size-3 animate-spin" /> : <RefreshCw className="size-3" />}
                {armoryRefreshing ? 'Taranıyor...' : 'Armory Tara'}
              </GhostButton>
            </div>

            {adminCenter.items.length === 0 ? (
              <div className="flex flex-col items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="size-8 text-emerald-400" />
                <p className="font-display text-sm font-bold text-emerald-300">Bekleyen yönetim işlemi yok!</p>
                <p className="text-xs text-muted-foreground">
                  Tüm WoW Armory kontrolleri, başvurular ve talepler güncel durumda.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 max-h-[55vh] overflow-y-auto pr-1">
                {adminCenter.items.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      'rounded-xl border p-4 flex flex-col gap-2.5',
                      item.severity === 'high'
                        ? 'border-red-500/60 bg-red-500/[0.08]'
                        : item.severity === 'medium'
                          ? 'border-gold/50 bg-gold/[0.07]'
                          : 'border-neon/40 bg-neon/[0.06]',
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p
                          className={cn(
                            'text-sm font-bold',
                            item.severity === 'high'
                              ? 'text-red-300'
                              : item.severity === 'medium'
                                ? 'text-gold'
                                : 'text-neon',
                          )}
                        >
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                      </div>
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2.5 py-0.5 text-xs font-black tabular-nums border',
                          item.severity === 'high'
                            ? 'border-red-500/60 bg-red-500/20 text-red-200'
                            : item.severity === 'medium'
                              ? 'border-gold/50 bg-gold/15 text-gold'
                              : 'border-neon/40 bg-neon/15 text-neon',
                        )}
                      >
                        {item.count}
                      </span>
                    </div>

                    {item.previewItems.length > 0 && (
                      <ul className="flex flex-wrap gap-1.5 pt-1">
                        {item.previewItems.map((line, idx) => (
                          <li
                            key={`${item.id}-${idx}`}
                            className="rounded-md border border-border/80 bg-background/70 px-2 py-0.5 text-[11px] text-silver"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex justify-end pt-1">
                      <GoldButton
                        type="button"
                        onClick={() => {
                          if (item.targetSubTab && typeof window !== 'undefined') {
                            sessionStorage.setItem('turx_admin_pending_subtab', item.targetSubTab)
                            window.dispatchEvent(
                              new CustomEvent('turx:admin-subtab', { detail: item.targetSubTab }),
                            )
                          }
                          setAdminCenterOpen(false)
                          onNavigate?.(item.targetTab)
                        }}
                        className="text-xs py-1.5 px-3 cursor-pointer"
                      >
                        İlgili Bölüme Git <ArrowRight className="size-3.5" />
                      </GoldButton>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-2 border-t border-border">
              <GhostButton type="button" onClick={() => setAdminCenterOpen(false)} className="text-xs cursor-pointer">
                Kapat
              </GhostButton>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
