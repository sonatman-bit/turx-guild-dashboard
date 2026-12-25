'use client'

import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { authHeaders } from '@/lib/client-session'
import type { PublicModuleFlags } from '@/lib/raid-loot-system'
import { canAccessAdminPanel } from '@/lib/turx-identity'
import { useAuth } from './auth-provider'
import { GuildPresenceBar } from './guild-presence-bar'
import { Header, Sidebar, type TabId } from './navigation'
import { RankPreviewBanner } from './rank-preview-controls'
import { SiteCopyProvider } from './site-copy-provider'
import { ToastProvider, useToast } from './toast'
import { AdminDashboardView } from './views/admin'
import { AttendanceTrackerView } from './views/attendance-tracker'
import { BankView } from './views/bank'
import { FeedbackView } from './views/feedback'
import { LootDistributionView } from './views/loot-distribution'
import { OverviewView } from './views/overview'
import { ProfileView } from './views/profile'
import { RaidReadinessView } from './views/raid-readiness'
import { RaidSignupView } from './views/raid-signup'
import { RecruitView } from './views/recruit'
import { RoadmapView } from './views/roadmap'
import { RosterView } from './views/roster'
import { StrategyView } from './views/strategy'

const TAB_IDS: TabId[] = [
  'overview',
  'roadmap',
  'roster',
  'applications',
  'strategy',
  'anonymous',
  'raid-signup',
  'raid-readiness',
  'loot',
  'attendance',
  'bank',
  'profile',
  'admin',
]

const MODULE_TAB_MAP: Partial<Record<TabId, keyof PublicModuleFlags>> = {
  'raid-signup': 'raidSignup',
  'raid-readiness': 'raidReadiness',
  loot: 'loot',
  attendance: 'attendance',
  bank: 'bank',
}

function parseTabParam(raw: string | null): TabId | null {
  if (!raw) return null
  return TAB_IDS.includes(raw as TabId) ? (raw as TabId) : null
}

function readUrlState(): {
  tab: TabId
  hasTabParam: boolean
  isValidTabParam: boolean
  player: string | null
} {
  if (typeof window === 'undefined') {
    return { tab: 'overview', hasTabParam: false, isValidTabParam: false, player: null }
  }
  const params = new URLSearchParams(window.location.search)
  const hasTabParam = params.has('tab')
  const parsed = parseTabParam(params.get('tab'))
  const rawPlayer = params.get('player')?.trim() || null
  return {
    tab: parsed ?? 'overview',
    hasTabParam,
    isValidTabParam: parsed !== null,
    player: parsed === 'raid-readiness' ? rawPlayer : null,
  }
}

function writeUrlState(
  nextTab: TabId,
  options?: { mode?: 'push' | 'replace'; player?: string | null },
) {
  if (typeof window === 'undefined') return
  const mode = options?.mode ?? 'push'
  const url = new URL(window.location.href)

  if (nextTab === 'overview') {
    url.searchParams.delete('tab')
  } else {
    url.searchParams.set('tab', nextTab)
  }

  if (nextTab === 'raid-readiness') {
    if (options && 'player' in options) {
      if (options.player) {
        url.searchParams.set('player', options.player)
      } else {
        url.searchParams.delete('player')
      }
    }
  } else {
    url.searchParams.delete('player')
  }

  const nextHref = `${url.pathname}${url.search}${url.hash}`
  const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`
  if (nextHref === currentHref) return

  if (mode === 'replace') {
    window.history.replaceState(null, '', nextHref)
  } else {
    window.history.pushState(null, '', nextHref)
  }
}

function DashboardShellInner() {
  const { user, profileComplete, isPreviewMode, hydratingSession } = useAuth()
  const toast = useToast()
  const [mounted, setMounted] = useState(false)
  const navigationLocked = mounted && Boolean(user && !profileComplete)
  const canOpenAdmin = canAccessAdminPanel(user?.role)
  const [tab, setTab] = useState<TabId>('overview')
  const [pendingUrlTab, setPendingUrlTab] = useState<TabId | null>(null)
  const [focusReadinessSlug, setFocusReadinessSlug] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [unreadAnonymousCount, setUnreadAnonymousCount] = useState(0)
  const [publicModulesLoaded, setPublicModulesLoaded] = useState(false)
  const [publicModules, setPublicModules] = useState<PublicModuleFlags>({
    raidSignup: false,
    raidReadiness: false,
    loot: false,
    attendance: false,
    roadmap: false,
    bank: false,
    strategy: false,
  })
  const closeMobile = useCallback(() => setMobileOpen(false), [])
  const initialTabAppliedRef = useRef(false)
  const pendingUrlPlayerRef = useRef<string | null>(null)
  const hadUserRef = useRef(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const syncVisibility = () => {
      document.documentElement.classList.toggle('turx-page-hidden', document.hidden)
    }
    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility)
      document.documentElement.classList.remove('turx-page-hidden')
    }
  }, [mounted])

  const fetchPublicFlags = useCallback(async (forceFresh = false) => {
    try {
      const res = await fetch(
        forceFresh ? '/api/raid-system?meta=1' : '/api/raid-system?meta=1&public=1',
        forceFresh
          ? {
              credentials: 'same-origin',
              headers: authHeaders(),
              cache: 'no-store',
            }
          : undefined,
      )
      if (!res.ok) return
      const json = (await res.json()) as { publicModules?: PublicModuleFlags }
      if (json.publicModules) {
        const next = json.publicModules
        setPublicModules((prev) =>
          prev.raidSignup === next.raidSignup &&
          prev.raidReadiness === next.raidReadiness &&
          prev.loot === next.loot &&
          prev.attendance === next.attendance &&
          prev.roadmap === next.roadmap &&
          prev.bank === next.bank &&
          prev.strategy === next.strategy
            ? prev
            : next,
        )
      }
    } catch {
      // keep safe default (all beta)
    } finally {
      setPublicModulesLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    void fetchPublicFlags(false)
  }, [mounted, fetchPublicFlags])

  useEffect(() => {
    if (!mounted) return
    const onModulesUpdated = () => {
      void fetchPublicFlags(true)
    }
    window.addEventListener('turx:modules-updated', onModulesUpdated)
    return () => window.removeEventListener('turx:modules-updated', onModulesUpdated)
  }, [mounted, fetchPublicFlags])

  const canAccessTab = useCallback(
    (id: TabId) => {
      if (id === 'admin') return canOpenAdmin
      if (id === 'strategy') {
        return canOpenAdmin || Boolean(publicModules.strategy)
      }
      const modKey = MODULE_TAB_MAP[id]
      if (modKey) {
        return Boolean(user) && (canOpenAdmin || Boolean(publicModules[modKey]))
      }
      return true
    },
    [user, canOpenAdmin, publicModules],
  )

  useEffect(() => {
    if (!mounted) return
    if (user) hadUserRef.current = true

    if (!initialTabAppliedRef.current) {
      initialTabAppliedRef.current = true
      const { tab: urlTab, hasTabParam, isValidTabParam, player: urlPlayer } = readUrlState()

      if (hasTabParam && !isValidTabParam) {
        writeUrlState('overview', { mode: 'replace' })
      } else if (urlTab === 'overview') {
        if (hasTabParam) writeUrlState('overview', { mode: 'replace' })
      } else if (navigationLocked && urlTab !== 'profile') {
        setTab('profile')
        writeUrlState('profile', { mode: 'replace' })
        return
      } else if (canAccessTab(urlTab)) {
        setTab(urlTab)
        if (urlTab === 'raid-readiness' && urlPlayer) {
          setFocusReadinessSlug(urlPlayer)
        }
        return
      } else {
        pendingUrlPlayerRef.current = urlPlayer
        setPendingUrlTab(urlTab)
        return
      }
    }

    if (pendingUrlTab) {
      if (navigationLocked && pendingUrlTab !== 'profile') {
        pendingUrlPlayerRef.current = null
        setPendingUrlTab(null)
        setTab('profile')
        writeUrlState('profile', { mode: 'replace' })
        return
      }
      if (canAccessTab(pendingUrlTab)) {
        const resolvedTab = pendingUrlTab
        const resolvedPlayer = pendingUrlPlayerRef.current
        pendingUrlPlayerRef.current = null
        setPendingUrlTab(null)
        setTab(resolvedTab)
        if (resolvedTab === 'raid-readiness' && resolvedPlayer) {
          setFocusReadinessSlug(resolvedPlayer)
        }
        return
      }
      if (publicModulesLoaded && !hydratingSession) {
        pendingUrlPlayerRef.current = null
        setPendingUrlTab(null)
        setTab('overview')
        writeUrlState('overview', { mode: 'replace' })
      }
      return
    }

    if (!user) {
      if (hadUserRef.current) {
        hadUserRef.current = false
        if (!canAccessTab(tab) || tab === 'profile') {
          setTab('overview')
          writeUrlState('overview', { mode: 'replace' })
        }
      }
      return
    }
    if (!profileComplete && tab !== 'profile') {
      setTab('profile')
      writeUrlState('profile', { mode: 'replace' })
    }
  }, [
    mounted,
    user,
    profileComplete,
    navigationLocked,
    canAccessTab,
    pendingUrlTab,
    publicModulesLoaded,
    hydratingSession,
    tab,
  ])

  useEffect(() => {
    if (!mounted || pendingUrlTab) return
    if (!publicModulesLoaded || hydratingSession) return
    if (!canAccessTab(tab)) {
      setTab('overview')
      writeUrlState('overview', { mode: 'replace' })
    }
  }, [mounted, pendingUrlTab, publicModulesLoaded, hydratingSession, tab, canAccessTab])

  useEffect(() => {
    if (!mounted) return
    const onPopState = () => {
      const { tab: urlTab, hasTabParam, isValidTabParam, player: urlPlayer } = readUrlState()
      pendingUrlPlayerRef.current = null
      setPendingUrlTab(null)

      if (navigationLocked && urlTab !== 'profile') {
        setTab('profile')
        writeUrlState('profile', { mode: 'replace' })
        return
      }
      if (hasTabParam && !isValidTabParam) {
        setTab('overview')
        writeUrlState('overview', { mode: 'replace' })
        return
      }
      if (!canAccessTab(urlTab)) {
        setTab('overview')
        writeUrlState('overview', { mode: 'replace' })
        return
      }
      setTab(urlTab)
      setFocusReadinessSlug(urlTab === 'raid-readiness' ? urlPlayer : null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [mounted, navigationLocked, canAccessTab])

  const select = (id: TabId, options?: { player?: string | null }) => {
    initialTabAppliedRef.current = true
    pendingUrlPlayerRef.current = null
    setPendingUrlTab(null)
    if (navigationLocked && id !== 'profile') {
      toast({
        variant: 'error',
        title: 'Profil kilidi aktif',
        description: '5 adımlı profil ve WoW Armory (TURX) doğrulamasını tamamlamadan diğer sekmelere geçilemez.',
      })
      setTab('profile')
      writeUrlState('profile', { mode: 'replace' })
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (!canAccessTab(id)) {
      toast({
        variant: 'error',
        title: !user ? 'Üye girişi gerekli' : 'Yetki yok',
        description: !user
          ? 'Bu bölüm yalnızca TURX lonca üyelerine açıktır. Lütfen giriş yapın veya kayıt olun.'
          : 'Bu bölüm şu an yalnızca Guild Master ve Görevli (Officer) deneme yayınına açıktır.',
      })
      return
    }
    setTab(id)
    writeUrlState(id, { mode: 'push', player: options?.player })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleClearFocusReadinessPlayer = useCallback(() => {
    setFocusReadinessSlug(null)
    writeUrlState('raid-readiness', { mode: 'replace', player: null })
  }, [])

  return (
    <div className="flex min-h-dvh flex-col">
      <GuildPresenceBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar
          active={pendingUrlTab ?? tab}
          onSelect={select}
          mobileOpen={mobileOpen}
          onCloseMobile={closeMobile}
          navigationLocked={navigationLocked}
          publicModules={publicModules}
          unreadAnonymousCount={canOpenAdmin ? unreadAnonymousCount : 0}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header
            active={pendingUrlTab ?? tab}
            onSelect={select}
            onOpenMobile={() => setMobileOpen(true)}
            mobileOpen={mobileOpen}
            unreadAnonymousCount={canOpenAdmin ? unreadAnonymousCount : 0}
            onUnreadAnonymousCountChange={setUnreadAnonymousCount}
          />

          <main key={pendingUrlTab ? 'resolving' : tab} className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 animate-in fade-in slide-in-from-bottom-2 md:px-6 md:py-8">
            {pendingUrlTab ? (
              <div className="flex min-h-[40vh] items-center justify-center">
                <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/60 px-5 py-3.5 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin text-neon" />
                  <span>Modül yükleniyor…</span>
                </div>
              </div>
            ) : (
              <>
                {tab === 'overview' && (
                  <OverviewView onNavigate={select} canOpenRaidSignup={canAccessTab('raid-signup')} />
                )}
                {tab === 'raid-signup' && canAccessTab('raid-signup') && (
                  <RaidSignupView
                    onOpenReadinessPlayer={(slug) => {
                      if (!canAccessTab('raid-readiness')) return
                      setFocusReadinessSlug(slug)
                      select('raid-readiness', { player: slug })
                    }}
                  />
                )}
                {tab === 'raid-readiness' && canAccessTab('raid-readiness') && (
                  <RaidReadinessView
                    focusPlayerSlug={focusReadinessSlug}
                    onClearFocusPlayer={handleClearFocusReadinessPlayer}
                  />
                )}
                {tab === 'loot' && canAccessTab('loot') && <LootDistributionView />}
                {tab === 'attendance' && canAccessTab('attendance') && <AttendanceTrackerView />}
                {tab === 'roadmap' && canAccessTab('roadmap') && <RoadmapView />}
                {tab === 'roster' && canAccessTab('roster') && <RosterView />}
                {tab === 'applications' && (
                  <RecruitView onNavigate={select} canOpenRoadmap={canAccessTab('roadmap')} />
                )}
                {tab === 'bank' && canAccessTab('bank') && <BankView />}
                {tab === 'strategy' && canAccessTab('strategy') && <StrategyView />}
                {tab === 'anonymous' && <FeedbackView />}
                {tab === 'profile' && <ProfileView />}
                {tab === 'admin' && canOpenAdmin && <AdminDashboardView />}
              </>
            )}
          </main>

          <footer className={isPreviewMode ? 'border-t border-border px-6 pt-5 pb-24 text-center text-xs text-muted-foreground' : 'border-t border-border px-6 py-5 text-center text-xs text-muted-foreground'}>
            <div className="mx-auto max-w-4xl space-y-2">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <span>TURX · TURX FOREVER · Alliance PvE (EU) — WoW: Forever lonca paneli</span>
                <span className="opacity-40">·</span>
                <Link href="/privacy" className="underline-offset-4 transition hover:text-foreground hover:underline">
                  Gizlilik Politikası (Privacy Policy)
                </Link>
                <span className="opacity-40">·</span>
                <Link href="/terms" className="underline-offset-4 transition hover:text-foreground hover:underline">
                  Kullanım Koşulları (Terms of Service)
                </Link>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground/80">
                TURX Forever is a community guild management web application for World of Warcraft: Forever (EU Alliance
                PvE) players, providing raid scheduling, roster planning, attendance tracking, and transparent loot
                distribution. Optional Google Sign-In is used solely to authenticate guild members with basic email and
                profile information.
              </p>
            </div>
          </footer>
        </div>
      </div>
      <RankPreviewBanner />
    </div>
  )
}

export function DashboardShell() {
  return (
    <ToastProvider>
      <SiteCopyProvider>
        <DashboardShellInner />
      </SiteCopyProvider>
    </ToastProvider>
  )
}
