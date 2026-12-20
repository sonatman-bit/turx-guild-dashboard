'use client'

import {
  Award,
  Check,
  Coins,
  Copy,
  Crown,
  Download,
  Gem,
  Heart,
  History,
  KeyRound,
  Layers,
  Medal,
  Package,
  PackagePlus,
  RefreshCw,
  Search,
  ShieldAlert,
  Sparkles,
  TestTube2,
  Trophy,
  Upload,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { BankItemTooltipMeta } from '@/app/api/wow-item/route'
import {
  formatCopperText,
  splitCopper,
  type BankContributorSummary,
  type StoredBankLogEntry,
  type StoredBankSnapshot,
} from '@/lib/bank-sync'
import { authHeaders } from '@/lib/client-session'
import { BANK_ITEMS } from '@/lib/guild-data'
import { cn } from '@/lib/utils'
import { useAuth } from '../auth-provider'
import { BankItemIcon, BankItemTooltipTrigger, getBankQualityMeta } from '../bank-item-tooltip'
import { useSiteCopy } from '../site-copy-provider'
import { useToast } from '../toast'
import { Badge, Field, GhostButton, GoldButton, Modal, Panel, PanelTitle, SectionHeader, inputClass } from '../ui'

const CATEGORIES = [
  { id: 'Potions', label: 'Potions & Consumables', icon: TestTube2 },
  { id: 'Gems', label: 'Gems & Mats', icon: Gem },
  { id: 'Enchants', label: 'Enchants', icon: Sparkles },
  { id: 'Other', label: 'Diğer Eşyalar', icon: Package },
] as const

const TARGET_MAX_BY_NAME = new Map(BANK_ITEMS.map((i) => [i.name.toLowerCase(), i.max]))

const PODIUM_STYLES = [
  {
    rankLabel: '1. Sıra · Altın Destekçi',
    thanks: 'Tebrikler! TURX lonca hazinesinin en büyük destekçisi, emeğin için çok teşekkürler!',
    cardClass: 'border-gold/55 bg-gradient-to-br from-gold/20 via-gold/5 to-[#071422] shadow-[0_0_24px_rgba(212,175,55,0.12)]',
    badgeClass: 'border-gold/60 bg-gold/20 text-gold',
    nameClass: 'text-gold',
    icon: Crown,
  },
  {
    rankLabel: '2. Sıra · Gümüş Destekçi',
    thanks: 'Harika katkı! Raid hazırlığımıza ve kasamıza verdiğin destek için teşekkürler!',
    cardClass: 'border-slate-300/40 bg-gradient-to-br from-slate-300/15 via-slate-400/5 to-[#071422]',
    badgeClass: 'border-slate-300/45 bg-slate-300/15 text-slate-200',
    nameClass: 'text-slate-100',
    icon: Medal,
  },
  {
    rankLabel: '3. Sıra · Bronz Destekçi',
    thanks: 'Lonca bankasına değer kattığın ve ekibimizi güçlendirdiğin için çok teşekkürler!',
    cardClass: 'border-amber-500/40 bg-gradient-to-br from-amber-600/15 via-amber-700/5 to-[#071422]',
    badgeClass: 'border-amber-500/45 bg-amber-500/15 text-amber-300',
    nameClass: 'text-amber-200',
    icon: Award,
  },
] as const

const HISTORY_TYPE_META: Record<
  StoredBankLogEntry['type'],
  { label: string; badgeClass: string; textClass: string }
> = {
  deposit: {
    label: 'Bağışladı',
    badgeClass: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
    textClass: 'text-emerald-300',
  },
  money_deposit: {
    label: 'Altın Yatırdı',
    badgeClass: 'border-gold/50 bg-gold/15 text-gold',
    textClass: 'text-gold',
  },
  withdraw: {
    label: 'Çekti',
    badgeClass: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    textClass: 'text-amber-200',
  },
  money_withdraw: {
    label: 'Altın Çekti',
    badgeClass: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
    textClass: 'text-rose-300',
  },
  repair: {
    label: 'Tamir',
    badgeClass: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    textClass: 'text-sky-300',
  },
  move: {
    label: 'Taşıdı',
    badgeClass: 'border-border bg-muted/40 text-silver',
    textClass: 'text-silver',
  },
}

function formatRelativeTime(iso?: string): string {
  if (!iso) return ''
  const ts = Date.parse(iso)
  if (Number.isNaN(ts)) return ''
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000))
  if (diffSec < 60) return 'az önce'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin} dk önce`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr} sa önce`
  const diffDay = Math.floor(diffHr / 24)
  return `${diffDay} gün önce`
}

function formatShortDate(iso?: string): string {
  if (!iso) return ''
  const ts = Date.parse(iso)
  if (Number.isNaN(ts)) return ''
  return new Date(ts).toLocaleString('tr-TR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

interface BankRequestDto {
  id: string
  username: string
  item: string
  qty: number
  raid?: string
  note?: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  createdAt: string
}

interface BankLedgerDto {
  id: string
  who: string
  what: string
  time: string
}

export function BankView() {
  const toast = useToast()
  const { user } = useAuth()
  const { copy } = useSiteCopy()
  const [open, setOpen] = useState(false)
  const [preset, setPreset] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [ledger, setLedger] = useState<BankLedgerDto[]>([])
  const [requests, setRequests] = useState<BankRequestDto[]>([])
  const [snapshot, setSnapshot] = useState<StoredBankSnapshot | null>(null)
  const [history, setHistory] = useState<StoredBankLogEntry[]>([])
  const [contributors, setContributors] = useState<BankContributorSummary[]>([])
  const [itemMetaMap, setItemMetaMap] = useState<Record<string, BankItemTooltipMeta>>({})
  const [syncToken, setSyncToken] = useState('')

  // Inventory & History filter state
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'categories' | 'tabs'>('categories')
  const [activeTabIndex, setActiveTabIndex] = useState<number | 'all'>('all')
  const [ledgerTab, setLedgerTab] = useState<'history' | 'site'>('history')
  const [historyFilter, setHistoryFilter] = useState<'all' | 'deposits' | 'gold' | 'withdrawals'>('all')
  const [historySearch, setHistorySearch] = useState('')

  // Sync setup modal state (GM / Officer)
  const [syncModalOpen, setSyncModalOpen] = useState(false)
  const [syncModalTab, setSyncModalTab] = useState<'auto' | 'manual'>('auto')
  const [downloadingInstaller, setDownloadingInstaller] = useState(false)
  const [rotatingToken, setRotatingToken] = useState(false)
  const [manualPayload, setManualPayload] = useState('')
  const [syncingManual, setSyncingManual] = useState(false)

  const isOfficerOrGm = user?.role === 'Guild Master' || user?.role === 'Görevli' || user?.role === 'Officer'

  const loadBankData = () => {
    fetch('/api/bank', { credentials: 'same-origin', headers: authHeaders(), cache: 'no-store' })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          requests?: BankRequestDto[]
          ledger?: BankLedgerDto[]
          snapshot?: StoredBankSnapshot | null
          history?: StoredBankLogEntry[]
          contributors?: BankContributorSummary[]
          syncToken?: string
        }
        if (res.ok) {
          if (Array.isArray(data.ledger)) setLedger(data.ledger)
          if (Array.isArray(data.requests)) setRequests(data.requests)
          if (data.snapshot !== undefined) setSnapshot(data.snapshot)
          if (Array.isArray(data.history)) {
            setHistory(data.history)
            if (data.history.length === 0) setLedgerTab('site')
          }
          if (Array.isArray(data.contributors)) setContributors(data.contributors)
          if (typeof data.syncToken === 'string') setSyncToken(data.syncToken)
        }
      })
      .catch(() => undefined)
  }

  useEffect(() => {
    loadBankData()
  }, [])

  // Fetch cached WoW icons + Forever/Wowhead hover tooltips for all synced bank items
  useEffect(() => {
    if (!snapshot?.items?.length) return
    const missingIds = [
      ...new Set(
        snapshot.items
          .map((i) => i.itemId)
          .filter((id) => id > 0 && !itemMetaMap[String(id)]),
      ),
    ]
    if (missingIds.length === 0) return

    let cancelled = false
    const chunkSize = 80
    const fetchChunks = async () => {
      for (let offset = 0; offset < missingIds.length; offset += chunkSize) {
        const chunk = missingIds.slice(offset, offset + chunkSize)
        try {
          const res = await fetch(`/api/wow-item?ids=${chunk.join(',')}`)
          if (!res.ok) continue
          const data = (await res.json().catch(() => ({}))) as { items?: Record<string, BankItemTooltipMeta> }
          if (!cancelled && data.items && Object.keys(data.items).length > 0) {
            setItemMetaMap((prev) => ({ ...prev, ...data.items }))
          }
        } catch {
          // Ignore transient metadata failures
        }
      }
    }
    void fetchChunks()
    return () => {
      cancelled = true
    }
  }, [snapshot])

  const openRequest = (item = '') => {
    setPreset(item)
    setOpen(true)
  }

  const handleRequestAction = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      const res = await fetch('/api/bank', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      })
      if (res.ok) {
        toast({
          title: status === 'APPROVED' ? 'Talep Onaylandı' : 'Talep Reddedildi',
          description: 'İşlem başarıyla banka defterine kaydedildi.',
        })
        loadBankData()
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        toast({ title: 'İşlem Başarısız', description: data.error || 'Talep güncellenemedi.' })
      }
    } catch {
      toast({ title: 'Bağlantı Hatası', description: 'Sunucuya ulaşılamadı.' })
    }
  }

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!user) {
      toast({ title: 'Giriş Yapmalısınız', description: 'Malzeme talep etmek için oturum açmalısınız.' })
      return
    }

    setSubmitting(true)
    const formData = new FormData(e.currentTarget)
    const item = String(formData.get('item') || '')
    const qty = parseInt(String(formData.get('qty') || '1'), 10)
    const raid = String(formData.get('raid') || '')
    const note = String(formData.get('note') || '')

    try {
      const res = await fetch('/api/bank', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ item, qty, raid, note }),
      })

      if (res.ok) {
        setOpen(false)
        toast({
          title: 'Malzeme Talebiniz Alındı! 📦',
          description: `${qty}x ${item} talebi subay heyetine ve Discord kanalına iletildi.`,
        })
        loadBankData()
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        toast({ title: 'Talep Gönderilemedi', description: data.error || 'Lütfen tekrar deneyin.' })
      }
    } catch {
      toast({ title: 'Bağlantı Hatası', description: 'Sunucuya ulaşılamadı.' })
    } finally {
      setSubmitting(false)
    }
  }

  const handleDownloadInstaller = async () => {
    setDownloadingInstaller(true)
    try {
      const res = await fetch('/api/bank/sync-installer', {
        credentials: 'same-origin',
        headers: authHeaders(),
        cache: 'no-store',
      })
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string }
        toast({ title: 'İndirme Başarısız', description: err.error || 'Kurulum dosyası oluşturulamadı.' })
        return
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'TURXBankSync-Kurulum.ps1'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      toast({
        title: 'Kurulum Scripti İndirildi',
        description: 'TURXBankSync-Kurulum.ps1 dosyasına sağ tıklayıp "PowerShell ile Çalıştır" deyin.',
      })
      loadBankData()
    } catch {
      toast({ title: 'Bağlantı Hatası', description: 'Kurulum paketi indirilemedi.' })
    } finally {
      setDownloadingInstaller(false)
    }
  }

  const handleEnsureOrRotateToken = async (rotate: boolean) => {
    setRotatingToken(true)
    try {
      const res = await fetch('/api/bank/sync', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ rotate }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; syncToken?: string; error?: string }
      if (res.ok && data.syncToken) {
        setSyncToken(data.syncToken)
        toast({
          title: rotate ? 'Sync Anahtarı Yenilendi' : 'Sync Anahtarı Oluşturuldu',
          description: rotate
            ? 'Eski bilgisayarlardaki yetki iptal edildi. Yeni kurulum dosyasını indirip çalıştırın.'
            : 'Otomatik senkronizasyon anahtarı hazır.',
        })
      } else {
        toast({ title: 'Hata', description: data.error || 'Anahtar güncellenemedi.' })
      }
    } catch {
      toast({ title: 'Bağlantı Hatası', description: 'Sunucuya ulaşılamadı.' })
    } finally {
      setRotatingToken(false)
    }
  }

  const handleManualSync = async (rawText?: string) => {
    const payload = (rawText ?? manualPayload).trim()
    if (!payload) {
      toast({
        title: 'Veri Eksik',
        description: 'Lütfen Syndicator.lua / TURXBankSync.lua dosyasını seçin veya metni yapıştırın.',
      })
      return
    }
    setSyncingManual(true)
    try {
      const res = await fetch('/api/bank/sync', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { ...authHeaders(), 'Content-Type': 'text/plain; charset=utf-8' },
        body: payload,
      })
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        itemCount?: number
        tabCount?: number
        historyCount?: number
        error?: string
      }
      if (res.ok && data.ok) {
        setManualPayload('')
        setSyncModalOpen(false)
        toast({
          title: 'Guild Bank Güncellendi!',
          description: `${data.tabCount || 0} sekme, ${data.itemCount || 0} çeşit eşya ve ${data.historyCount || 0} geçmiş kaydı yansıtıldı.`,
        })
        loadBankData()
      } else {
        toast({ title: 'Senkronizasyon Hatası', description: data.error || 'Geçerli banka verisi okunamadı.' })
      }
    } catch {
      toast({ title: 'Bağlantı Hatası', description: 'Sunucuya ulaşılamadı.' })
    } finally {
      setSyncingManual(false)
    }
  }

  const handleLuaFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    setManualPayload(text)
    await handleManualSync(text)
    e.target.value = ''
  }

  const pendingRequests = requests.filter((r) => r.status === 'PENDING')
  const hasLiveSnapshot = Boolean(
    snapshot && (snapshot.items.length > 0 || snapshot.moneyCopper > 0 || snapshot.tabs.length > 0),
  )
  const money = splitCopper(snapshot?.moneyCopper || 0)
  const totalLiveQty = useMemo(
    () => (snapshot ? snapshot.items.reduce((sum, i) => sum + i.qty, 0) : 0),
    [snapshot],
  )

  const filteredLiveItems = useMemo(() => {
    if (!snapshot) return []
    const q = searchQuery.trim().toLowerCase()
    return snapshot.items.filter((item) => {
      if (q && !item.name.toLowerCase().includes(q) && !(item.itemSubType || '').toLowerCase().includes(q)) {
        return false
      }
      if (viewMode === 'tabs' && activeTabIndex !== 'all') {
        return item.tabs.some((t) => t.tabIndex === activeTabIndex)
      }
      return true
    })
  }, [snapshot, searchQuery, viewMode, activeTabIndex])

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase()
    return history.filter((entry) => {
      if (historyFilter === 'deposits' && entry.type !== 'deposit') return false
      if (historyFilter === 'gold' && entry.type !== 'money_deposit' && entry.type !== 'money_withdraw' && entry.type !== 'repair') {
        return false
      }
      if (historyFilter === 'withdrawals' && entry.type !== 'withdraw' && entry.type !== 'money_withdraw' && entry.type !== 'repair') {
        return false
      }
      if (q) {
        const hay = `${entry.player} ${entry.itemName || ''} ${entry.tabName || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [history, historyFilter, historySearch])

  const topThreeContributors = useMemo(() => contributors.slice(0, 3), [contributors])
  const otherContributors = useMemo(() => contributors.slice(3, 10), [contributors])

  const requestItemOptions = useMemo(() => {
    const map = new Map<string, number>()
    if (snapshot) {
      for (const item of snapshot.items) {
        map.set(item.name, item.qty)
      }
    }
    for (const def of BANK_ITEMS) {
      if (!map.has(def.name)) map.set(def.name, 0)
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [snapshot])

  const visibleCategories = useMemo(() => {
    if (!hasLiveSnapshot) return CATEGORIES.filter((c) => c.id !== 'Other')
    const hasOther = filteredLiveItems.some((i) => i.category === 'Other')
    return hasOther ? CATEGORIES : CATEGORIES.filter((c) => c.id !== 'Other')
  }, [hasLiveSnapshot, filteredLiveItems])

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow={copy('bank.eyebrow')}
        title={copy('bank.title')}
        description={copy('bank.description')}
        action={
          <div className="flex flex-wrap items-center gap-2">
            {isOfficerOrGm && (
              <GhostButton onClick={() => setSyncModalOpen(true)}>
                <RefreshCw className="size-4 text-neon" />
                <span>Otomatik Senkronizasyon</span>
                {hasLiveSnapshot && <span className="ml-1 size-2 rounded-full bg-emerald-400" />}
              </GhostButton>
            )}
            <GoldButton onClick={() => openRequest()}>
              <PackagePlus className="size-4" /> Malzeme Talep Et
            </GoldButton>
          </div>
        }
      />

      {isOfficerOrGm && pendingRequests.length > 0 && (
        <Panel className="border-gold/40 bg-gold/5">
          <PanelTitle
            icon={ShieldAlert}
            action={<Badge className="border-gold/50 text-gold">{pendingRequests.length} Bekleyen</Badge>}
          >
            {copy('bank.pending.title')}
          </PanelTitle>
          <ul className="mt-3 divide-y divide-border/60">
            {pendingRequests.map((req) => (
              <li key={req.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-silver">{req.username}</span>
                    <Badge className="border-border bg-background text-[11px] text-neon">{req.raid || 'Genel'}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-foreground">
                    <span className="font-semibold text-gold">{req.qty}x</span> {req.item}
                    {req.note && <span className="ml-2 italic text-muted-foreground">({req.note})</span>}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <GoldButton onClick={() => handleRequestAction(req.id, 'APPROVED')} className="h-8 px-3 text-xs">
                    <Check className="mr-1 size-3.5" /> Onayla
                  </GoldButton>
                  <GhostButton
                    onClick={() => handleRequestAction(req.id, 'REJECTED')}
                    className="h-8 px-3 text-xs text-destructive hover:text-destructive"
                  >
                    <X className="mr-1 size-3.5" /> Reddet
                  </GhostButton>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {/* Top Row: Gold Summary + Readable History / Site Ledger */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="glow-border flex flex-col justify-between bg-gradient-to-br from-gold/10 to-card">
          <PanelTitle
            icon={Coins}
            action={
              hasLiveSnapshot ? (
                <Badge className="border-emerald-500/40 bg-emerald-500/10 text-[11px] text-emerald-300">
                  {snapshot?.source === 'baganator' ? 'Canlı · Baganator' : 'Canlı · Otomatik'}
                </Badge>
              ) : undefined
            }
          >
            {copy('bank.gold.title')}
          </PanelTitle>
          <p className="font-display text-5xl font-black text-gold tabular-nums text-glow-gold">
            {money.gold.toLocaleString('tr-TR')}
            <span className="ml-1 text-2xl">g</span>
          </p>
          <p className="mt-1 text-sm text-silver">
            {money.silver}s {money.copper}c ·{' '}
            {snapshot
              ? `Son tarama: ${snapshot.scannedBy} (${formatRelativeTime(snapshot.scannedAt)})`
              : 'lonca kasası aktif'}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg border border-border bg-[#071422] p-3">
              <p className="text-xs text-muted-foreground">{hasLiveSnapshot ? 'Banka Sekmeleri' : 'Raid Repair Fonu'}</p>
              <p className="font-semibold text-neon tabular-nums">
                {hasLiveSnapshot ? `${snapshot?.tabs.length || 0} sekme · ${snapshot?.items.length || 0} çeşit` : '0g'}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-[#071422] p-3">
              <p className="text-xs text-muted-foreground">{hasLiveSnapshot ? 'Toplam Stok' : 'Consumable Fonu'}</p>
              <p className="font-semibold text-neon tabular-nums">
                {hasLiveSnapshot ? `${totalLiveQty.toLocaleString('tr-TR')} adet` : '0g'}
              </p>
            </div>
          </div>
        </Panel>

        <Panel className="lg:col-span-2">
          <PanelTitle
            icon={History}
            action={
              <div className="flex items-center gap-1 rounded-lg border border-border bg-[#071422] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLedgerTab('history')}
                  className={cn(
                    'rounded-md px-2.5 py-1 font-medium transition',
                    ledgerTab === 'history' ? 'bg-neon/20 text-neon' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  Banka Geçmişi ({history.length})
                </button>
                <button
                  type="button"
                  onClick={() => setLedgerTab('site')}
                  className={cn(
                    'rounded-md px-2.5 py-1 font-medium transition',
                    ledgerTab === 'site' ? 'bg-gold/20 text-gold' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  Site Talepleri ({ledger.length})
                </button>
              </div>
            }
          >
            {ledgerTab === 'history' ? 'Guild Bank İşlem Geçmişi (History)' : 'Site Malzeme Talep Defteri'}
          </PanelTitle>

          {ledgerTab === 'history' ? (
            <div className="flex flex-col gap-3">
              {history.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {(
                      [
                        { id: 'all', label: 'Tümü' },
                        { id: 'deposits', label: 'Eşya Bağışları' },
                        { id: 'gold', label: 'Altın İşlemleri' },
                        { id: 'withdrawals', label: 'Çekim / Tamir' },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setHistoryFilter(f.id)}
                        className={cn(
                          'rounded-md border px-2.5 py-1 text-[11px] font-medium transition',
                          historyFilter === f.id
                            ? 'border-neon/50 bg-neon/15 text-neon'
                            : 'border-border bg-[#071422] text-muted-foreground hover:text-foreground',
                        )}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                  <div className="relative min-w-[160px] flex-1 max-w-[220px]">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      value={historySearch}
                      onChange={(e) => setHistorySearch(e.target.value)}
                      placeholder="Oyuncu veya eşya ara..."
                      className={cn(inputClass, 'h-7 pl-8 text-xs')}
                    />
                  </div>
                </div>
              )}

              <ul className="max-h-64 divide-y divide-border/70 overflow-y-auto pr-1">
                {filteredHistory.length === 0 ? (
                  <li className="py-5 text-sm text-muted-foreground">
                    {history.length === 0
                      ? 'Henüz oyun içi Guild Bank logu senkronize edilmedi. Otomatik Senkronizasyon kurulduktan sonra Guild Bank açıldığında tüm yatırma ve çekme geçmişi burada anlaşılır şekilde listelenecektir.'
                      : 'Bu filtreye uygun banka geçmişi bulunamadı.'}
                  </li>
                ) : (
                  filteredHistory.map((entry) => {
                    const meta = HISTORY_TYPE_META[entry.type] || HISTORY_TYPE_META.deposit
                    const detailText =
                      entry.type === 'money_deposit'
                        ? `+${formatCopperText(entry.amountCopper || 0)}`
                        : entry.type === 'money_withdraw'
                          ? `-${formatCopperText(entry.amountCopper || 0)}`
                          : entry.type === 'repair'
                            ? `-${formatCopperText(entry.amountCopper || 0)} (Lonca Tamiri)`
                            : `${entry.type === 'deposit' ? '+' : entry.type === 'withdraw' ? '-' : ''}${entry.count || 1}x ${entry.itemName || 'Eşya'}`
                    return (
                      <li
                        key={entry.id}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className={cn(
                              'shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold',
                              meta.badgeClass,
                            )}
                          >
                            {meta.label}
                          </span>
                          <span className="font-semibold text-silver">{entry.player}</span>
                          <span className={cn('truncate text-xs sm:text-sm', meta.textClass)}>{detailText}</span>
                          {entry.tabName && (
                            <span className="hidden rounded bg-muted/50 px-1.5 py-0.5 text-[10px] text-muted-foreground sm:inline">
                              {entry.tabName}
                            </span>
                          )}
                        </div>
                        <span
                          title={formatShortDate(entry.approxAt)}
                          className="shrink-0 text-xs text-muted-foreground tabular-nums"
                        >
                          {entry.approxAt ? formatRelativeTime(entry.approxAt) : entry.ageText || ''}
                        </span>
                      </li>
                    )
                  })
                )}
              </ul>
            </div>
          ) : (
            <ul className="max-h-64 divide-y divide-border overflow-y-auto pr-1">
              {ledger.length === 0 && (
                <li className="py-4 text-sm text-muted-foreground">Henüz site banka talebi yok.</li>
              )}
              {ledger.map((l) => (
                <li key={l.id || l.what} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="font-medium text-silver">{l.who}</span>
                  <span
                    className={cn(
                      'flex-1 text-right',
                      l.what.startsWith('Onay')
                        ? 'text-success'
                        : l.what.startsWith('Red')
                          ? 'text-destructive'
                          : l.what.startsWith('Banka Tarandı')
                            ? 'text-neon'
                            : 'text-gold',
                    )}
                  >
                    {l.what}
                  </span>
                  <span className="w-24 text-right text-xs text-muted-foreground">{l.time}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      {/* Top 3 Contributors — Tebrik & Teşekkür Podyumu */}
      <Panel className="border-gold/30 bg-gradient-to-br from-gold/[0.06] via-card to-[#071422]">
        <PanelTitle
          icon={Trophy}
          action={
            <Badge className="border-gold/40 bg-gold/10 text-[11px] text-gold">
              <Heart className="mr-1 inline size-3" /> Tebrik &amp; Teşekkür
            </Badge>
          }
        >
          Lonca Bankasına En Çok Katkı Verenler (İlk 3)
        </PanelTitle>

        {topThreeContributors.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gold/25 bg-[#071422]/70 p-5 text-center">
            <p className="text-sm font-medium text-silver">
              İlk Guild Bank log taramasından sonra en çok katkı veren 3 kahramanımız burada otomatik sıralanacaktır.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Bağışlanan altın ve raid malzemeleri loglardan otomatik hesaplanır, en yüksek katkı veren 3 üyemiz lonca
              adına burada tebrik edilir.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-xs text-silver/90">
              TURX lonca kasasına malzeme ve altın bağışlayarak tüm raid ekibimizi sırtlayan en büyük destekçilerimize
              yürekten teşekkür ederiz!{' '}
              <span className="text-muted-foreground">(Guild Master ve Officer karakterleri sıralamadan muaftır.)</span>
            </p>

            <div className="grid gap-4 md:grid-cols-3">
              {topThreeContributors.map((c, idx) => {
                const style = PODIUM_STYLES[idx] || PODIUM_STYLES[2]
                const RankIcon = style.icon
                return (
                  <div
                    key={c.player}
                    className={cn(
                      'flex flex-col justify-between gap-3 rounded-xl border p-4 transition',
                      style.cardClass,
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                            style.badgeClass,
                          )}
                        >
                          <RankIcon className="size-3.5" />
                          {style.rankLabel}
                        </span>
                        <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
                          {c.depositEvents} bağış
                        </span>
                      </div>

                      <h3 className={cn('mt-3 font-display text-2xl font-black tracking-tight', style.nameClass)}>
                        {c.player}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-silver/90">{style.thanks}</p>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-border/50 pt-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {c.totalCopper > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-gold/35 bg-gold/10 px-2 py-0.5 font-semibold text-gold tabular-nums">
                            <Coins className="size-3" /> {formatCopperText(c.totalCopper)}
                          </span>
                        )}
                        {c.totalItems > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-semibold text-emerald-300 tabular-nums">
                            <Package className="size-3" /> {c.totalItems.toLocaleString('tr-TR')} eşya
                          </span>
                        )}
                      </div>
                      {c.topItems.length > 0 && (
                        <p className="truncate text-[11px] text-muted-foreground">
                          Öne çıkanlar: {c.topItems.map((it) => `${it.name} x${it.qty}`).join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {otherContributors.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border/70 bg-[#071422]/70 px-3 py-2 text-xs">
                <span className="font-semibold text-silver">Diğer Destekçilerimiz:</span>
                {otherContributors.map((c, idx) => (
                  <span
                    key={c.player}
                    className="rounded-md border border-border bg-background/60 px-2 py-0.5 text-[11px] text-silver"
                  >
                    <span className="text-muted-foreground">{idx + 4}.</span>{' '}
                    <strong className="text-foreground">{c.player}</strong>{' '}
                    <span className="text-muted-foreground">
                      (
                      {[
                        c.totalCopper > 0 ? formatCopperText(c.totalCopper) : '',
                        c.totalItems > 0 ? `${c.totalItems} eşya` : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                      )
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </Panel>

      {/* Live Inventory Search & View Switcher */}
      {hasLiveSnapshot && snapshot && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-[#071422]/80 px-4 py-3">
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Bankada eşya ara..."
              className={cn(inputClass, 'h-9 pl-9 text-sm')}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-border bg-background p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('categories')}
                className={cn(
                  'rounded-md px-3 py-1.5 font-medium transition',
                  viewMode === 'categories' ? 'bg-gold/20 text-gold' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Kategoriler
              </button>
              <button
                type="button"
                onClick={() => setViewMode('tabs')}
                className={cn(
                  'flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition',
                  viewMode === 'tabs' ? 'bg-neon/20 text-neon' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Layers className="size-3.5" /> Banka Sekmeleri ({snapshot.tabs.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inventory Display */}
      {hasLiveSnapshot && snapshot && viewMode === 'tabs' ? (
        <Panel>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTabIndex('all')}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
                activeTabIndex === 'all'
                  ? 'border-gold/60 bg-gold/15 text-gold'
                  : 'border-border bg-[#071422] text-silver hover:border-border/80',
              )}
            >
              Tümü ({snapshot.items.length})
            </button>
            {snapshot.tabs.map((tab) => (
              <button
                key={tab.index}
                type="button"
                onClick={() => setActiveTabIndex(tab.index)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
                  activeTabIndex === tab.index
                    ? 'border-neon/60 bg-neon/15 text-neon'
                    : 'border-border bg-[#071422] text-silver hover:border-border/80',
                )}
              >
                {tab.name} · {tab.itemCount}
              </button>
            ))}
          </div>

          {filteredLiveItems.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">Bu görünümde eşya bulunamadı.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredLiveItems.map((item) => {
                const tabQty =
                  activeTabIndex === 'all'
                    ? item.qty
                    : item.tabs.find((t) => t.tabIndex === activeTabIndex)?.qty || item.qty
                const meta = item.itemId > 0 ? itemMetaMap[String(item.itemId)] : undefined
                const effectiveIcon = item.icon || meta?.icon
                const effectiveQuality = item.quality ?? meta?.quality ?? 1
                const qMeta = getBankQualityMeta(effectiveQuality)
                return (
                  <div
                    key={`${item.itemId}-${item.name}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-[#071422] p-3 transition hover:border-gold/35"
                  >
                    <BankItemTooltipTrigger item={item} meta={meta} displayQty={tabQty}>
                      <BankItemIcon
                        slug={effectiveIcon}
                        quality={effectiveQuality}
                        name={item.name}
                        size={38}
                        qty={tabQty}
                        itemId={item.itemId}
                        clickable
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold" style={{ color: qMeta.text }}>
                          {item.name}
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {item.tabs.map((t) => `${t.tabName} (${t.qty})`).join(' · ')}
                        </p>
                      </div>
                    </BankItemTooltipTrigger>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded bg-muted/60 px-2 py-0.5 text-xs font-semibold tabular-nums text-silver">
                        x{tabQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => openRequest(item.name)}
                        className="rounded-md border border-neon/30 px-2 py-0.5 text-[11px] font-medium text-neon hover:bg-neon/10"
                      >
                        Talep
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Panel>
      ) : hasLiveSnapshot && snapshot ? (
        <div className={cn('grid gap-6', visibleCategories.length >= 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3')}>
          {visibleCategories.map((cat) => {
            const itemsInCat = filteredLiveItems.filter((i) => i.category === cat.id)
            return (
              <Panel key={cat.id}>
                <PanelTitle
                  icon={cat.icon}
                  action={<Badge className="border-border text-[11px] text-silver">{itemsInCat.length} çeşit</Badge>}
                >
                  {cat.label}
                </PanelTitle>
                {itemsInCat.length === 0 ? (
                  <p className="py-4 text-sm text-muted-foreground">Bu kategoride eşya yok.</p>
                ) : (
                  <ul className="flex max-h-[420px] flex-col gap-2.5 overflow-y-auto pr-1">
                    {itemsInCat.map((item) => {
                      const targetMax = TARGET_MAX_BY_NAME.get(item.name.toLowerCase())
                      const pct = targetMax ? Math.min(100, Math.round((item.qty / targetMax) * 100)) : null
                      const low = pct !== null && pct < 35
                      const meta = item.itemId > 0 ? itemMetaMap[String(item.itemId)] : undefined
                      const effectiveIcon = item.icon || meta?.icon
                      const effectiveQuality = item.quality ?? meta?.quality ?? 1
                      const qMeta = getBankQualityMeta(effectiveQuality)
                      return (
                        <li
                          key={`${item.itemId}-${item.name}`}
                          className="rounded-lg border border-border bg-[#071422] p-3 transition hover:border-gold/35"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <BankItemTooltipTrigger item={item} meta={meta}>
                              <BankItemIcon
                                slug={effectiveIcon}
                                quality={effectiveQuality}
                                name={item.name}
                                size={36}
                                qty={item.qty}
                                itemId={item.itemId}
                                clickable
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold" style={{ color: qMeta.text }}>
                                  {item.name}
                                </p>
                                <p className="truncate text-[11px] text-muted-foreground">
                                  {item.tabs.map((t) => t.tabName).join(', ')}
                                </p>
                              </div>
                            </BankItemTooltipTrigger>
                            <div className="flex shrink-0 items-center gap-2">
                              <span className="text-xs font-semibold tabular-nums text-gold">
                                {targetMax ? `${item.qty}/${targetMax}` : `x${item.qty}`}
                              </span>
                              <button
                                type="button"
                                onClick={() => openRequest(item.name)}
                                className="shrink-0 rounded-md border border-neon/30 px-2 py-0.5 text-[11px] font-medium text-neon hover:bg-neon/10"
                              >
                                Talep
                              </button>
                            </div>
                          </div>
                          {pct !== null && (
                            <div className="mt-2 flex items-center gap-2">
                              <span className="h-1.5 flex-1 rounded-full bg-muted">
                                <span
                                  className={cn(
                                    'block h-full rounded-full',
                                    low ? 'bg-destructive' : 'bg-gradient-to-r from-azure to-neon',
                                  )}
                                  style={{ width: `${pct}%` }}
                                />
                              </span>
                              <span className={cn('text-[11px] tabular-nums', low ? 'text-destructive' : 'text-silver')}>
                                %{pct}
                              </span>
                            </div>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </Panel>
            )
          })}
        </div>
      ) : (
        <div className="mt-2 grid gap-6 lg:grid-cols-3">
          {CATEGORIES.filter((c) => c.id !== 'Other').map((cat) => (
            <Panel key={cat.id}>
              <PanelTitle icon={cat.icon}>{cat.label}</PanelTitle>
              <ul className="flex flex-col gap-3">
                {BANK_ITEMS.filter((i) => i.category === cat.id).map((item) => {
                  const pct = Math.round((item.qty / item.max) * 100)
                  const low = pct < 35
                  return (
                    <li key={item.name} className="rounded-lg border border-border bg-[#071422] p-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-pretty">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => openRequest(item.name)}
                          className="shrink-0 rounded-md border border-neon/30 px-2 py-0.5 text-[11px] font-medium text-neon hover:bg-neon/10"
                        >
                          Talep
                        </button>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="h-1.5 flex-1 rounded-full bg-muted">
                          <span
                            className={cn('block h-full rounded-full', low ? 'bg-destructive' : 'bg-gradient-to-r from-azure to-neon')}
                            style={{ width: `${pct}%` }}
                          />
                        </span>
                        <span className={cn('text-xs tabular-nums', low ? 'text-destructive' : 'text-silver')}>
                          {item.qty}/{item.max}
                        </span>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Panel>
          ))}
        </div>
      )}

      {/* Malzeme Talep Modal */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Malzeme Talep Et"
        description="Talebiniz Görevli onayına ve Discord'a iletilir."
      >
        <form key={preset} className="flex flex-col gap-4" onSubmit={handleFormSubmit}>
          <Field label="Malzeme">
            <select name="item" required defaultValue={preset} className={inputClass}>
              <option value="" disabled>
                Seçiniz
              </option>
              {requestItemOptions.map(([name, qty]) => (
                <option key={name} value={name}>
                  {qty > 0 ? `${name} (Stok: ${qty})` : name}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Adet">
              <input name="qty" type="number" min={1} max={100} defaultValue={5} required className={inputClass} />
            </Field>
            <Field label="Raid">
              <select name="raid" className={inputClass}>
                <option>Barrow Deeps</option>
                <option>Hyjal Summit</option>
                <option>Onyxia&apos;s Lair</option>
                <option>Genel Consumable</option>
              </select>
            </Field>
          </div>
          <Field label="Not (opsiyonel)">
            <textarea
              name="note"
              rows={2}
              className={inputClass}
              placeholder="Örn: Onyxia Fire Resistance seti veya raid hazırlığı için"
            />
          </Field>
          <div className="flex justify-end gap-2">
            <GhostButton type="button" onClick={() => setOpen(false)}>
              Vazgeç
            </GhostButton>
            <GoldButton type="submit" disabled={submitting}>
              {submitting ? 'Gönderiliyor...' : 'Talebi Gönder'}
            </GoldButton>
          </div>
        </form>
      </Modal>

      {/* Otomatik Senkronizasyon Modal (GM / Officer) */}
      {isOfficerOrGm && (
        <Modal
          open={syncModalOpen}
          onClose={() => setSyncModalOpen(false)}
          title="Otomatik Guild Bank Senkronizasyonu (Baganator + Log)"
          description="Her gün normal şekilde Guild Bank'ı açtığınızda stok, altın, işlem geçmişi ve en çok katkı veren ilk 3 üye siteye otomatik yansır."
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1 rounded-lg border border-border bg-[#071422] p-1 text-xs">
              <button
                type="button"
                onClick={() => setSyncModalTab('auto')}
                className={cn(
                  'flex-1 rounded-md px-3 py-1.5 font-medium transition',
                  syncModalTab === 'auto' ? 'bg-gold/20 text-gold' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Tek Tık Otomatik Kurulum
              </button>
              <button
                type="button"
                onClick={() => setSyncModalTab('manual')}
                className={cn(
                  'flex-1 rounded-md px-3 py-1.5 font-medium transition',
                  syncModalTab === 'manual' ? 'bg-neon/20 text-neon' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                Manuel / .lua Yükle
              </button>
            </div>

            {syncModalTab === 'auto' ? (
              <div className="flex flex-col gap-4">
                <div className="rounded-xl border border-gold/35 bg-gold/5 p-4">
                  <p className="text-sm font-semibold text-gold">1 Kere Kur, Bir Daha Hiçbir Şey Yapma!</p>
                  <p className="mt-1 text-xs text-silver/90">
                    Mevcut <strong>Baganator</strong> arayüzünüze hiç dokunmadan arka planda sessizce çalışan log +
                    stok toplayıcıyı ve otomatik Windows takipçisini kurar. Kurulum bittiği an mevcut{' '}
                    <code className="text-neon">Syndicator.lua</code> stoğunuzu hemen siteye aktarır; sonraki her
                    girişinizde Guild Bank logları ve <strong>İlk 3 Katkı Verenler</strong> de otomatik güncellenir.
                  </p>
                  <div className="mt-3">
                    <GoldButton
                      type="button"
                      onClick={handleDownloadInstaller}
                      disabled={downloadingInstaller}
                      className="w-full justify-center"
                    >
                      <Download className="size-4" />
                      {downloadingInstaller ? 'Script Hazırlanıyor...' : 'Temiz Kurulum İndir (TURXBankSync-Kurulum.ps1)'}
                    </GoldButton>
                  </div>
                </div>

                <ol className="space-y-2 rounded-xl border border-border bg-[#071422] p-4 text-xs text-silver">
                  <li>
                    <span className="font-bold text-gold">1.</span> İndirilen <code className="text-foreground">TURXBankSync-Kurulum.ps1</code> dosyasına <strong>sağ tıklayın → PowerShell ile Çalıştır</strong> (tamamen açık metin, şifreleme/VBS içermez).
                  </li>
                  <li>
                    <span className="font-bold text-gold">2.</span> Mevcut Baganator (<code className="text-foreground">Syndicator.lua</code>) veriniz anında siteye aktarılır; sessiz <code className="text-foreground">TURXBankSync</code> log toplayıcı kurulur ve resmi Windows Görev Zamanlayıcı&apos;ya günlük görev (20:30) eklenir.
                  </li>
                  <li>
                    <span className="font-bold text-gold">3.</span> Artık ekstra hiçbir şey yapmanıza gerek yok! Her gün normal şekilde <strong>Guild Bank</strong>&apos;ı açıp oyundan çıktığınızda stok, log geçmişi ve İlk 3 Katkı Podyumu <strong>otomatik güncellenir</strong>.
                  </li>
                </ol>

                <div className="rounded-xl border border-border bg-[#071422] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-silver">
                      <KeyRound className="size-3.5 text-gold" />
                      <span>Senkronizasyon Anahtarı</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {syncToken && (
                        <button
                          type="button"
                          onClick={() => {
                            void navigator.clipboard.writeText(syncToken)
                            toast({ title: 'Kopyalandı', description: 'Sync anahtarı panoya kopyalandı.' })
                          }}
                          className="inline-flex items-center gap-1 rounded border border-border px-2 py-1 text-[11px] text-silver hover:text-foreground"
                        >
                          <Copy className="size-3" /> Kopyala
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={rotatingToken}
                        onClick={() => handleEnsureOrRotateToken(Boolean(syncToken))}
                        className="inline-flex items-center gap-1 rounded border border-gold/40 px-2 py-1 text-[11px] text-gold hover:bg-gold/10"
                      >
                        <RefreshCw className={cn('size-3', rotatingToken && 'animate-spin')} />
                        {syncToken ? 'Yenile' : 'Oluştur'}
                      </button>
                    </div>
                  </div>
                  <p className="mt-1.5 truncate font-mono text-[11px] text-muted-foreground">
                    {syncToken
                      ? `${syncToken.slice(0, 16)}••••••••••••••••${syncToken.slice(-6)}`
                      : 'Kurulum dosyasını indirdiğinizde otomatik oluşturulur.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-neon/40 bg-neon/5 p-4 text-xs font-medium text-neon hover:bg-neon/10">
                  <Upload className="size-4" />
                  <span>Syndicator.lua (Baganator) veya TURXBankSync.lua dosyasını seç</span>
                  <input type="file" accept=".lua,.txt,.json" onChange={handleLuaFileUpload} className="hidden" />
                </label>

                <Field label="Veya oyun içi /turxbank çıktısını yapıştır">
                  <textarea
                    rows={4}
                    value={manualPayload}
                    onChange={(e) => setManualPayload(e.target.value)}
                    placeholder="Oyunda /turxbank yazıp kopyaladığınız metni buraya yapıştırın..."
                    className={cn(inputClass, 'font-mono text-xs')}
                  />
                </Field>

                <div className="flex justify-end gap-2">
                  <GhostButton type="button" onClick={() => setSyncModalOpen(false)}>
                    Kapat
                  </GhostButton>
                  <GoldButton
                    type="button"
                    disabled={syncingManual || !manualPayload.trim()}
                    onClick={() => handleManualSync()}
                  >
                    {syncingManual ? 'İşleniyor...' : 'Şimdi Senkronize Et'}
                  </GoldButton>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  )
}
