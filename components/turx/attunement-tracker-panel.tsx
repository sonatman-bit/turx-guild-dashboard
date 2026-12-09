'use client'

import {
  CheckCircle2,
  Clock,
  Download,
  KeyRound,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  Users,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  FOREVER_ATTUNE_CATALOG,
  type AttuneCatalogItem,
  type AttuneGroupId,
  type StoredAttuneSnapshot,
} from '@/lib/attune-sync'
import { authHeaders } from '@/lib/client-session'
import { ATTUNEMENTS, CLASS_COLORS, type WowClass } from '@/lib/guild-data'
import { cn } from '@/lib/utils'
import { useSiteCopy } from './site-copy-provider'
import { useToast } from './toast'
import { Badge, GhostButton, GoldButton, Modal, Panel, PanelTitle, inputClass } from './ui'

const QUICK_MATRIX_IDS = [
  { id: '40', short: 'Ony' },
  { id: '120', short: 'BRD' },
  { id: '150', short: 'Scholo' },
  { id: '154', short: 'Dal' },
  { id: '50', short: 'BWL' },
] as const

const GROUP_TABS: Array<{ id: AttuneGroupId; label: string }> = [
  { id: 'raid', label: 'Raidler' },
  { id: 'key', label: 'Zindan Anahtarları' },
  { id: 'misc', label: 'Özel Zincirler' },
]

function formatSyncDate(iso?: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

export function AttunementTrackerPanel() {
  const { copy } = useSiteCopy()
  const toast = useToast()

  const [snapshot, setSnapshot] = useState<StoredAttuneSnapshot | null>(null)
  const [catalog, setCatalog] = useState<AttuneCatalogItem[]>(FOREVER_ATTUNE_CATALOG)
  const [canManage, setCanManage] = useState(false)
  const [loading, setLoading] = useState(true)
  const [onyxiaFallback, setOnyxiaFallback] = useState<{ done: number; total: number } | null>(null)

  const [activeGroup, setActiveGroup] = useState<AttuneGroupId>('raid')
  const [selectedAttuneId, setSelectedAttuneId] = useState<string>('40')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'ready' | 'progress' | 'none'>('all')
  const [classFilter, setClassFilter] = useState<string>('ALL')

  const [syncModalOpen, setSyncModalOpen] = useState(false)
  const [syncTab, setSyncTab] = useState<'auto' | 'upload'>('auto')
  const [uploading, setUploading] = useState(false)
  const [downloadingBat, setDownloadingBat] = useState(false)

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const [attuneRes, progressRes] = await Promise.all([
        fetch('/api/attune', {
          credentials: 'same-origin',
          headers: authHeaders(),
          cache: 'no-store',
        }),
        fetch('/api/progress', { cache: 'no-store' }),
      ])

      if (attuneRes.ok) {
        const data = (await attuneRes.json().catch(() => ({}))) as {
          snapshot?: StoredAttuneSnapshot | null
          catalog?: AttuneCatalogItem[]
          canManage?: boolean
        }
        setSnapshot(data.snapshot ?? null)
        if (Array.isArray(data.catalog) && data.catalog.length > 0) {
          setCatalog(data.catalog)
        }
        setCanManage(Boolean(data.canManage))
      }

      if (progressRes.ok) {
        const pData = (await progressRes.json().catch(() => ({}))) as {
          progress?: { onyxiaAttunedCount?: number; onyxiaAttunedTarget?: number }
        }
        if (pData.progress) {
          setOnyxiaFallback({
            done: Number(pData.progress.onyxiaAttunedCount) || 0,
            total: Math.max(1, Number(pData.progress.onyxiaAttunedTarget) || 40),
          })
        }
      }
    } catch {
      // keep existing UI state
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const groupItems = useMemo(
    () => catalog.filter((item) => item.group === activeGroup),
    [catalog, activeGroup],
  )

  const selectedItem = useMemo(
    () => catalog.find((item) => item.id === selectedAttuneId) || catalog[0],
    [catalog, selectedAttuneId],
  )

  const characters = useMemo(() => snapshot?.characters ?? [], [snapshot])

  const statsByAttune = useMemo(() => {
    const map = new Map<string, { ready: number; inProgress: number; none: number }>()
    for (const item of catalog) {
      let ready = 0
      let inProgress = 0
      let none = 0
      for (const ch of characters) {
        const pct = ch.attuned?.[item.id] ?? 0
        if (pct >= 100) ready += 1
        else if (pct > 0 || Boolean(ch.nextSteps?.[item.id])) inProgress += 1
        else none += 1
      }
      map.set(item.id, { ready, inProgress, none })
    }
    return map
  }, [catalog, characters])

  const selectedStats = statsByAttune.get(selectedItem.id) || { ready: 0, inProgress: 0, none: 0 }

  const filteredCharacters = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR')
    return characters
      .filter((ch) => {
        if (q && !ch.name.toLocaleLowerCase('tr-TR').includes(q)) return false
        if (classFilter !== 'ALL' && ch.wowClass !== classFilter) return false
        const pct = ch.attuned?.[selectedItem.id] ?? 0
        const hasNext = Boolean(ch.nextSteps?.[selectedItem.id])
        if (statusFilter === 'ready' && pct < 100) return false
        if (statusFilter === 'progress' && (pct >= 100 || (pct === 0 && !hasNext))) return false
        if (statusFilter === 'none' && (pct > 0 || hasNext)) return false
        return true
      })
      .sort((a, b) => {
        const pctA = a.attuned?.[selectedItem.id] ?? 0
        const pctB = b.attuned?.[selectedItem.id] ?? 0
        if (pctB !== pctA) return pctB - pctA
        const nextA = a.nextSteps?.[selectedItem.id] ? 1 : 0
        const nextB = b.nextSteps?.[selectedItem.id] ? 1 : 0
        if (nextB !== nextA) return nextB - nextA
        if (b.level !== a.level) return b.level - a.level
        return a.name.localeCompare(b.name, 'tr')
      })
  }, [characters, searchQuery, classFilter, statusFilter, selectedItem.id])

  const handleSelectGroup = (group: AttuneGroupId) => {
    setActiveGroup(group)
    const first = catalog.find((c) => c.group === group)
    if (first) setSelectedAttuneId(first.id)
    setStatusFilter('all')
  }

  const handleUploadLua = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setUploading(true)
    try {
      const text = await file.text()
      const res = await fetch('/api/attune/sync', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          ...authHeaders(),
          'Content-Type': 'text/plain; charset=utf-8',
        },
        body: text,
      })
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        characterCount?: number
        onyxiaReady?: number
      }
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Attune.lua yüklenemedi.')
      }
      toast({
        title: 'Attune Verisi Güncellendi!',
        description: `${json.characterCount ?? 0} TURX karakteri işlendi (${json.onyxiaReady ?? 0} Onyxia hazır).`,
      })
      setSyncModalOpen(false)
      await loadData()
    } catch (err) {
      toast({
        title: 'Yükleme Hatası',
        description: err instanceof Error ? err.message : 'Attune.lua işlenemedi.',
        variant: 'error',
      })
    } finally {
      setUploading(false)
    }
  }

  const handleDownloadInstaller = async () => {
    setDownloadingBat(true)
    try {
      const res = await fetch('/api/attune/sync-installer', {
        credentials: 'same-origin',
        headers: authHeaders(),
        cache: 'no-store',
      })
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string }
        throw new Error(j.error || 'Kurulum dosyası indirilemedi.')
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'TURXAttuneSync-Kurulum.bat'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      toast({
        title: 'Kurulum Dosyası İndirildi',
        description: 'TURXAttuneSync-Kurulum.bat dosyasına çift tıklayarak günlük otomatik senkronizasyonu kurabilirsiniz.',
      })
    } catch (err) {
      toast({
        title: 'İndirilemedi',
        description: err instanceof Error ? err.message : 'Kurulum dosyası hazırlanamadı.',
        variant: 'error',
      })
    } finally {
      setDownloadingBat(false)
    }
  }

  const availableClasses = useMemo(() => {
    const set = new Set<string>()
    for (const ch of characters) {
      if (ch.wowClass && ch.wowClass !== 'Unknown') set.add(ch.wowClass)
    }
    return [...set].sort()
  }, [characters])

  return (
    <Panel className="mt-6">
      <PanelTitle
        icon={KeyRound}
        action={
          <div className="flex flex-wrap items-center gap-2">
            {snapshot && (
              <Badge className="border-emerald-500/40 bg-emerald-500/10 text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                {characters.length} Karakter · {formatSyncDate(snapshot.syncedAt)}
              </Badge>
            )}
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#071422] px-2.5 py-1 text-xs text-silver transition hover:border-neon/40 hover:text-neon disabled:opacity-50"
              title="Attune verilerini yenile"
            >
              <RefreshCw className={cn('size-3.5', loading && 'animate-spin')} />
              Yenile
            </button>
            {canManage && (
              <button
                type="button"
                onClick={() => setSyncModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gold/45 bg-gold/15 px-3 py-1 text-xs font-semibold text-gold transition hover:bg-gold/25"
              >
                <Upload className="size-3.5" />
                Attune Sync
              </button>
            )}
          </div>
        }
      >
        {copy('strategy.attunement.title')}
      </PanelTitle>

      {/* Kategori Sekmeleri */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" aria-label="Attunement kategorileri" className="flex flex-wrap gap-1.5">
          {GROUP_TABS.map((tab) => {
            const count = catalog.filter((c) => c.group === tab.id).length
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === tab.id}
                onClick={() => handleSelectGroup(tab.id)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
                  activeGroup === tab.id
                    ? 'border-gold bg-gold/15 text-gold'
                    : 'border-border bg-[#071422] text-silver hover:border-neon/40',
                )}
              >
                {tab.label} ({count})
              </button>
            )
          })}
        </div>
        {snapshot && (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="size-3.5 text-neon" />
            Kaynak: Attune Addon ({snapshot.source === 'auto_sync' ? 'Günlük Otomatik Sync' : `Manuel · ${snapshot.syncedBy}`})
          </span>
        )}
      </div>

      {/* Seçilebilir Attunement Özet Kartları */}
      <div
        className={cn(
          'grid gap-3',
          activeGroup === 'key' ? 'sm:grid-cols-2 lg:grid-cols-5' : 'sm:grid-cols-3',
        )}
      >
        {groupItems.map((item) => {
          const st = statsByAttune.get(item.id) || { ready: 0, inProgress: 0, none: 0 }
          const fallbackReady =
            item.id === '40' && !snapshot && onyxiaFallback ? onyxiaFallback.done : st.ready
          const denom = item.target ? item.target : Math.max(1, characters.length)
          const pct = Math.min(100, Math.round((fallbackReady / denom) * 100))
          const isSelected = selectedItem.id === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedAttuneId(item.id)
                setStatusFilter('all')
              }}
              className={cn(
                'flex flex-col rounded-xl border p-3.5 text-left transition',
                isSelected
                  ? 'border-gold bg-gold/10 shadow-[0_0_20px_rgb(212_175_55/0.12)]'
                  : 'border-border bg-[#071422] hover:border-neon/40',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className={cn('font-display text-sm font-bold', isSelected ? 'text-gold' : 'text-foreground')}>
                  {item.name}
                </span>
                {item.required && (
                  <Badge className="border-gold/50 bg-gold/10 text-[10px] text-gold">Zorunlu</Badge>
                )}
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-emerald-300 tabular-nums">
                  {fallbackReady}
                  {item.target ? `/${item.target}` : `/${characters.length}`} Hazır
                </span>
                {st.inProgress > 0 && (
                  <span className="text-amber-300 tabular-nums">{st.inProgress} Devam</span>
                )}
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold to-neon transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          )
        })}
      </div>

      {/* Seçili Attunement Açıklama & Phase 1 Notları */}
      <div className="mt-4 flex flex-col gap-2 rounded-xl border border-border/70 bg-[#071422]/80 px-4 py-3 text-xs">
        <p className="text-silver">
          <strong className="text-gold">{selectedItem.name}:</strong> {selectedItem.note}
        </p>
        <div className="grid gap-1.5 border-t border-border/50 pt-2 sm:grid-cols-2">
          <p className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="size-3.5 shrink-0" />
            <span>{copy('strategy.attunement.note1')}</span>
          </p>
          <p className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="size-3.5 shrink-0" />
            <span>{copy('strategy.attunement.note2')}</span>
          </p>
        </div>
      </div>

      {/* Şeffaf Lonca Karakter Matrisi */}
      {snapshot && characters.length > 0 ? (
        <div className="mt-5">
          {/* Arama & Filtreler */}
          <div className="mb-3 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Tümü (${characters.length})` },
                  { id: 'ready', label: `Hazır %100 (${selectedStats.ready})` },
                  { id: 'progress', label: `Devam (${selectedStats.inProgress})` },
                  { id: 'none', label: `Başlanmadı (${selectedStats.none})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 text-xs font-medium transition',
                    statusFilter === f.id
                      ? f.id === 'ready'
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                        : f.id === 'progress'
                          ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                          : 'border-neon bg-neon/10 text-neon'
                      : 'border-border bg-[#071422] text-muted-foreground hover:border-neon/40 hover:text-silver',
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[180px] flex-1 sm:flex-initial">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Karakter ara..."
                  className={cn(inputClass, 'py-1.5 pl-8 text-xs')}
                />
              </div>
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                aria-label="Sınıf filtresi"
                className={cn(inputClass, 'w-auto py-1.5 text-xs')}
              >
                <option value="ALL">Tüm Sınıflar</option>
                {availableClasses.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tablo */}
          <div className="overflow-x-auto rounded-xl border border-border bg-[#071422]">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border/80 bg-[#0b1b2d] text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  <th className="px-3.5 py-2.5">Karakter</th>
                  <th className="px-3 py-2.5">Seviye</th>
                  <th className="px-3 py-2.5">{selectedItem.short} İlerleme</th>
                  <th className="px-3 py-2.5">Sıradaki Adım / Durum</th>
                  <th className="px-3 py-2.5 text-right">Hızlı Özet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredCharacters.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                      Seçili filtrelere uyan karakter bulunamadı.
                    </td>
                  </tr>
                ) : (
                  filteredCharacters.map((ch) => {
                    const pct = ch.attuned?.[selectedItem.id] ?? 0
                    const nextStep = ch.nextSteps?.[selectedItem.id]
                    const classColor =
                      ch.wowClass !== 'Unknown' ? CLASS_COLORS[ch.wowClass as WowClass] : '#c0c8d4'

                    return (
                      <tr key={ch.name} className="transition hover:bg-[#0c1f34]/70">
                        <td className="px-3.5 py-2.5">
                          <div className="flex items-center gap-2">
                            <span
                              className="size-2 shrink-0 rounded-full"
                              style={{ backgroundColor: classColor }}
                              aria-hidden
                            />
                            <span className="font-semibold" style={{ color: classColor }}>
                              {ch.name}
                            </span>
                            {ch.wowClass !== 'Unknown' && (
                              <span className="text-[11px] text-muted-foreground">{ch.wowClass}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-2.5 font-mono text-silver tabular-nums">
                          {ch.level > 0 ? `Lv${ch.level}` : '—'}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-2.5">
                            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                              <div
                                className={cn(
                                  'h-full rounded-full transition-all',
                                  pct >= 100
                                    ? 'bg-emerald-400'
                                    : pct > 0 || nextStep
                                      ? 'bg-amber-400'
                                      : 'bg-muted-foreground/30',
                                )}
                                style={{ width: `${pct >= 100 ? 100 : Math.max(pct, nextStep ? 12 : 0)}%` }}
                              />
                            </div>
                            <span
                              className={cn(
                                'w-10 font-mono text-[11px] font-bold tabular-nums',
                                pct >= 100
                                  ? 'text-emerald-300'
                                  : pct > 0 || nextStep
                                    ? 'text-amber-300'
                                    : 'text-muted-foreground',
                              )}
                            >
                              %{pct}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5">
                          {pct >= 100 ? (
                            <Badge className="border-emerald-500/45 bg-emerald-500/15 text-[11px] text-emerald-300">
                              <ShieldCheck className="size-3" />
                              Attuned (Hazır)
                            </Badge>
                          ) : nextStep ? (
                            <span className="inline-flex items-center gap-1.5 text-amber-200">
                              <Sparkles className="size-3 shrink-0 text-amber-400" />
                              {nextStep}
                            </span>
                          ) : pct > 0 ? (
                            <Badge className="border-amber-500/40 bg-amber-500/10 text-[11px] text-amber-300">
                              Devam Ediyor
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">Başlanmadı</span>
                          )}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center justify-end gap-1">
                            {QUICK_MATRIX_IDS.map((q) => {
                              const qPct = ch.attuned?.[q.id] ?? 0
                              const qNext = ch.nextSteps?.[q.id]
                              return (
                                <span
                                  key={q.id}
                                  title={`${q.short}: %${qPct}${qNext ? ` · ${qNext}` : ''}`}
                                  className={cn(
                                    'rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold',
                                    qPct >= 100
                                      ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300'
                                      : qPct > 0 || qNext
                                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                                        : 'border-border/60 bg-[#08121e] text-muted-foreground/60',
                                  )}
                                >
                                  {q.short}
                                </span>
                              )
                            })}
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-dashed border-border bg-[#071422]/70 p-5 text-center">
          <Users className="mx-auto size-7 text-neon/70" />
          <p className="mt-2 text-sm font-semibold text-foreground">
            Henüz Attune Addon Taraması Aktarılmadı
          </p>
          <p className="mx-auto mt-1 max-w-lg text-xs text-muted-foreground">
            Oyun içinde <code className="rounded bg-muted px-1.5 py-0.5 text-neon">/attune</code> üzerinden Guild Survey
            yapıldıktan sonra GM veya Officer ekibi <code className="rounded bg-muted px-1.5 py-0.5 text-gold">Attune.lua</code> dosyasını
            aktardığında tüm loncanın attunement yüzdeleri burada canlı ve şeffaf olarak görünecektir.
          </p>
          {ATTUNEMENTS[0] && onyxiaFallback && (
            <p className="mt-3 text-xs text-silver">
              Mevcut profil/Armory verisi: <strong className="text-neon">{onyxiaFallback.done}/{onyxiaFallback.total}</strong> Onyxia Attuned
            </p>
          )}
          {canManage && (
            <div className="mt-4 flex justify-center">
              <GoldButton type="button" onClick={() => setSyncModalOpen(true)}>
                <Upload className="size-4" />
                İlk Attune Verisini Aktar
              </GoldButton>
            </div>
          )}
        </div>
      )}

      {/* GM / Officer Attune Sync Modal */}
      <Modal
        open={syncModalOpen}
        onClose={() => setSyncModalOpen(false)}
        title="TURX Attune — Otomatik & Manuel Senkronizasyon"
        description="WoW: Forever Attune addonunun Guild Survey verisini tüm loncaya şeffaf olarak aktarın."
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSyncTab('auto')}
              className={cn(
                'rounded-lg border px-3 py-2 text-xs font-semibold transition',
                syncTab === 'auto'
                  ? 'border-gold bg-gold/15 text-gold'
                  : 'border-border bg-[#071422] text-silver hover:border-neon/40',
              )}
            >
              Günlük Otomatik Sync (.bat)
            </button>
            <button
              type="button"
              onClick={() => setSyncTab('upload')}
              className={cn(
                'rounded-lg border px-3 py-2 text-xs font-semibold transition',
                syncTab === 'upload'
                  ? 'border-neon bg-neon/15 text-neon'
                  : 'border-border bg-[#071422] text-silver hover:border-neon/40',
              )}
            >
              Anlık Attune.lua Yükle
            </button>
          </div>

          {syncTab === 'auto' ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-gold/30 bg-[#071422] p-4">
                <p className="text-xs leading-relaxed text-silver">
                  İndireceğiniz <code className="text-gold">TURXAttuneSync-Kurulum.bat</code> dosyası bilgisayarınızdaki{' '}
                  <code className="text-neon">_forever_\WTF\Account\...\SavedVariables\Attune.lua</code> dosyasını otomatik bulur,
                  her gün <strong>20:30</strong>&apos;da sessizce siteye gönderen Windows görevini kurar ve ilk aktarımı anında yapar.
                </p>
                <div className="mt-3">
                  <GoldButton
                    type="button"
                    disabled={downloadingBat}
                    onClick={() => void handleDownloadInstaller()}
                    className="w-full"
                  >
                    <Download className="size-4" />
                    {downloadingBat ? 'Hazırlanıyor...' : 'Tek Tık Kurulum İndir (TURXAttuneSync-Kurulum.bat)'}
                  </GoldButton>
                </div>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Not: Oyunda <code className="text-neon">/attune</code> → <strong>Survey</strong> yaptıktan sonra oyundan çıktığınızda
                veya <code className="text-neon">/reload</code> attığınızda WoW güncel veriyi <code className="text-silver">Attune.lua</code> dosyasına yazar.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-neon/45 bg-neon/5 p-6 text-center transition hover:bg-neon/10">
                <Upload className="size-6 text-neon" />
                <span className="text-sm font-semibold text-foreground">
                  {uploading ? 'Attune.lua işleniyor...' : 'SavedVariables\\Attune.lua dosyasını seç'}
                </span>
                <span className="text-xs text-muted-foreground">
                  Yol: World of Warcraft\_forever_\WTF\Account\&lt;Hesap&gt;\SavedVariables\Attune.lua
                </span>
                <input
                  type="file"
                  accept=".lua,.txt,.json"
                  disabled={uploading}
                  onChange={handleUploadLua}
                  className="hidden"
                />
              </label>
              <div className="flex justify-end">
                <GhostButton type="button" onClick={() => setSyncModalOpen(false)}>
                  Kapat
                </GhostButton>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </Panel>
  )
}
