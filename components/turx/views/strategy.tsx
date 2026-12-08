'use client'

import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Info,
  KeyRound,
  Maximize2,
  Puzzle,
  ShieldCheck,
  Skull,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { ADDONS, ATTUNEMENTS, BOSS_TACTICS, CURSEFORGE_GUIDE, type GuildAddon } from '@/lib/guild-data'
import { cn } from '@/lib/utils'
import { useSiteCopy } from '../site-copy-provider'
import { useToast } from '../toast'
import { Badge, Modal, Panel, PanelTitle, SectionHeader } from '../ui'

function AddonCard({
  addon,
  onPreview,
  onCopyQuery,
  copied,
}: {
  addon: GuildAddon
  onPreview: (addon: GuildAddon) => void
  onCopyQuery: (addon: GuildAddon) => void
  copied: boolean
}) {
  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border bg-[#071422] transition hover:-translate-y-0.5',
        addon.required
          ? 'border-gold/30 shadow-[0_0_24px_rgb(212_175_55/0.06)] hover:border-gold/55'
          : 'border-border hover:border-neon/40',
      )}
    >
      <button
        type="button"
        onClick={() => onPreview(addon)}
        className="relative aspect-video w-full overflow-hidden bg-[#050d17] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
        aria-label={`${addon.name} görselini büyüt`}
      >
        <img
          src={addon.image}
          alt={`${addon.name} görseli`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071422] via-[#071422]/20 to-transparent" />
        <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
          <Badge
            className={
              addon.required
                ? 'border-gold/60 bg-[#08121e]/85 text-gold backdrop-blur-sm'
                : 'border-neon/40 bg-[#08121e]/85 text-neon backdrop-blur-sm'
            }
          >
            {addon.required ? 'Zorunlu' : 'Tavsiye Edilen'}
          </Badge>
          <Badge className="border-white/15 bg-[#08121e]/80 text-silver backdrop-blur-sm">{addon.category}</Badge>
        </div>
        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#08121e]/80 px-2 py-1 text-[11px] font-medium text-silver opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
          <Maximize2 className="size-3 text-neon" />
          Büyüt
        </span>
      </button>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h4 className={cn('font-display text-base font-bold', addon.required ? 'text-gold' : 'text-foreground')}>
            {addon.name}
          </h4>
          {addon.command && (
            <span
              title={`Oyun içi komut: ${addon.command}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border/80 bg-[#0c1c2e] px-1.5 py-0.5 font-mono text-[11px] text-neon"
            >
              <Terminal className="size-2.5" />
              {addon.command}
            </span>
          )}
        </div>

        <p className="mt-2 text-xs leading-relaxed text-pretty text-silver/90">{addon.summary}</p>

        <ul className="mt-3 mb-4 space-y-1.5">
          {addon.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[11px] text-muted-foreground">
              <span
                className={cn('mt-1.5 size-1.5 shrink-0 rounded-full', addon.required ? 'bg-gold' : 'bg-neon')}
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-2 border-t border-border/60 pt-3.5">
          <button
            type="button"
            onClick={() => onCopyQuery(addon)}
            className={cn(
              'inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
              copied
                ? 'border-success/50 bg-success/10 text-success'
                : 'border-border bg-[#0c1c2e] text-silver hover:border-neon/40 hover:text-neon',
            )}
            title={`CurseForge arama adını kopyala: ${addon.curseforgeQuery}`}
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? 'Ad Kopyalandı' : 'Arama Adını Kopyala'}
          </button>
          <a
            href={addon.curseforgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-gold/35 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-gold transition hover:bg-gold/20"
          >
            CurseForge
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>
    </article>
  )
}

export function StrategyView() {
  const { copy } = useSiteCopy()
  const toast = useToast()
  const [active, setActive] = useState(0)
  const [addonFilter, setAddonFilter] = useState<'all' | 'required' | 'recommended'>('all')
  const [showGuide, setShowGuide] = useState(true)
  const [copiedAddonId, setCopiedAddonId] = useState<string | null>(null)
  const [previewAddon, setPreviewAddon] = useState<GuildAddon | null>(null)
  const [onyxiaLive, setOnyxiaLive] = useState<{ done: number; total: number } | null>(null)
  const boss = BOSS_TACTICS[active]

  const requiredAddons = ADDONS.filter((a) => a.required)
  const recommendedAddons = ADDONS.filter((a) => !a.required)

  const handleCopyAddonQuery = async (addon: GuildAddon) => {
    try {
      await navigator.clipboard.writeText(addon.curseforgeQuery)
      setCopiedAddonId(addon.id)
      toast({
        title: 'CurseForge Arama Adı Kopyalandı!',
        description: `CurseForge → Get More Addons kısmına "${addon.curseforgeQuery}" yapıştırabilirsiniz.`,
      })
      setTimeout(() => setCopiedAddonId((curr) => (curr === addon.id ? null : curr)), 2000)
    } catch {
      toast({ title: 'Kopyalanamadı', description: 'Tarayıcı panoya erişimi engelledi.', variant: 'error' })
    }
  }

  useEffect(() => {
    let cancelled = false
    fetch('/api/progress', { cache: 'no-store' })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          progress?: { onyxiaAttunedCount?: number; onyxiaAttunedTarget?: number }
        }
        if (!res.ok || cancelled || !data.progress) return
        setOnyxiaLive({
          done: Number(data.progress.onyxiaAttunedCount) || 0,
          total: Math.max(1, Number(data.progress.onyxiaAttunedTarget) || 40),
        })
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div>
      <SectionHeader
        eyebrow={copy('strategy.eyebrow')}
        title={copy('strategy.title')}
        description={copy('strategy.description')}
      />

      <Panel>
        <PanelTitle icon={Skull}>{copy('strategy.tactics.title')}</PanelTitle>
        <div role="tablist" aria-label="Raid seçimi" className="flex gap-2 overflow-x-auto pb-1">
          {BOSS_TACTICS.map((b, i) => (
            <button
              key={b.raid}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={cn(
                'shrink-0 rounded-lg border px-4 py-2 text-sm font-medium transition',
                active === i ? 'border-gold bg-gold/10 text-gold' : 'border-border text-silver hover:border-neon/40',
              )}
            >
              {b.raid}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="mt-4 grid gap-4 md:grid-cols-[2fr_1fr]">
          <div>
            <h3 className="font-display text-lg font-bold text-neon">{boss.boss}</h3>
            <p className="mt-2 text-sm leading-relaxed text-pretty text-silver">{boss.summary}</p>
          </div>
          <ul className="flex flex-col gap-2">
            {boss.tips.map((t) => (
              <li key={t} className="flex items-start gap-2 rounded-lg border border-border bg-[#071422] px-3 py-2 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel className="mt-6">
        <PanelTitle
          icon={Puzzle}
          action={
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Tümü (${ADDONS.length})` },
                  { id: 'required', label: `Zorunlu (${requiredAddons.length})` },
                  { id: 'recommended', label: `Tavsiye (${recommendedAddons.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAddonFilter(tab.id)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 text-xs font-medium transition',
                    addonFilter === tab.id
                      ? tab.id === 'required'
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-neon bg-neon/10 text-neon'
                      : 'border-border text-muted-foreground hover:border-neon/40 hover:text-silver',
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          }
        >
          {copy('strategy.addons.title')}
        </PanelTitle>

        {/* CurseForge Kurulum Rehberi */}
        <div className="mb-6 overflow-hidden rounded-xl border border-gold/25 bg-gradient-to-br from-[#0b1f35] via-[#081626] to-[#071422]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg border border-[#f16436]/40 bg-[#f16436]/15 text-[#ff8b66]">
                <Download className="size-4" />
              </span>
              <div>
                <h4 className="font-display text-sm font-bold text-gold">{CURSEFORGE_GUIDE.title}</h4>
                <p className="text-xs text-muted-foreground">WoW: Forever eklentilerini tek tıkla kur ve güncel tut</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={CURSEFORGE_GUIDE.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-3 py-1.5 text-xs font-semibold text-[#1a1305] shadow-[0_0_16px_rgb(212_175_55/0.25)] transition hover:brightness-110"
              >
                <Download className="size-3.5" />
                CurseForge İndir
                <ExternalLink className="size-3" />
              </a>
              <button
                type="button"
                onClick={() => setShowGuide((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#071422] px-2.5 py-1.5 text-xs text-silver transition hover:border-neon/40 hover:text-neon"
                aria-expanded={showGuide}
              >
                {showGuide ? 'Gizle' : 'Anlatımı Aç'}
                {showGuide ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              </button>
            </div>
          </div>

          {showGuide && (
            <div className="grid gap-5 p-4 lg:grid-cols-[300px_1fr] xl:grid-cols-[340px_1fr]">
              <div className="flex flex-col gap-3">
                <div className="relative aspect-video overflow-hidden rounded-lg border border-border/80 bg-[#050d17]">
                  <img
                    src={CURSEFORGE_GUIDE.image}
                    alt="CurseForge uygulama kurulum görseli"
                    className="size-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071422]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <Badge className="border-[#f16436]/50 bg-[#08121e]/85 text-[#ff9b7a] backdrop-blur-sm">
                      CurseForge App
                    </Badge>
                    <span className="rounded bg-[#08121e]/80 px-2 py-0.5 text-[10px] font-medium text-silver backdrop-blur-sm">
                      Windows · macOS · Linux
                    </span>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-silver/90">{CURSEFORGE_GUIDE.subtitle}</p>
              </div>

              <div className="flex flex-col justify-between gap-3">
                <ol className="grid gap-3 sm:grid-cols-2">
                  {CURSEFORGE_GUIDE.steps.map((s) => (
                    <li
                      key={s.step}
                      className="rounded-lg border border-border/80 bg-[#071422]/90 p-3 transition hover:border-neon/35"
                    >
                      <div className="flex items-center gap-2">
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-neon/40 bg-neon/10 font-mono text-[11px] font-bold text-neon">
                          {s.step}
                        </span>
                        <span className="text-xs font-semibold text-foreground">{s.title}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.description}</p>
                    </li>
                  ))}
                </ol>

                <div className="grid gap-2 rounded-lg border border-border/60 bg-[#071422]/70 p-3 text-xs sm:grid-cols-2">
                  <p className="flex items-start gap-2 text-gold/90">
                    <Sparkles className="mt-0.5 size-3.5 shrink-0 text-gold" />
                    <span>{CURSEFORGE_GUIDE.tip}</span>
                  </p>
                  <p className="flex items-start gap-2 text-emerald-300/90">
                    <Info className="mt-0.5 size-3.5 shrink-0 text-emerald-300" />
                    <span>{CURSEFORGE_GUIDE.ingameNote}</span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Zorunlu Addonlar */}
        {(addonFilter === 'all' || addonFilter === 'required') && (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold tracking-wide text-gold uppercase">
                <ShieldCheck className="size-4 text-gold" />
                Zorunlu Addonlar
              </h4>
              <span className="text-xs text-muted-foreground">Raid katılımı için tüm üyelerde kurulu ve güncel olmalı</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {requiredAddons.map((addon) => (
                <AddonCard
                  key={addon.id}
                  addon={addon}
                  onPreview={setPreviewAddon}
                  onCopyQuery={handleCopyAddonQuery}
                  copied={copiedAddonId === addon.id}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tavsiye Edilen Addonlar */}
        {(addonFilter === 'all' || addonFilter === 'recommended') && (
          <div className={addonFilter === 'all' ? 'mt-7 border-t border-border/60 pt-6' : ''}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold tracking-wide text-neon uppercase">
                <Sparkles className="size-4 text-neon" />
                Tavsiye Edilenler
              </h4>
              <span className="text-xs text-muted-foreground">Seviye kasma, zindan ve günlük oyun kalitesini artıran eklentiler</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedAddons.map((addon) => (
                <AddonCard
                  key={addon.id}
                  addon={addon}
                  onPreview={setPreviewAddon}
                  onCopyQuery={handleCopyAddonQuery}
                  copied={copiedAddonId === addon.id}
                />
              ))}
            </div>
          </div>
        )}
      </Panel>

      <Panel className="mt-6">
        <PanelTitle icon={KeyRound}>{copy('strategy.attunement.title')}</PanelTitle>
        <ul className="flex flex-col gap-4">
          {ATTUNEMENTS.map((a) => {
            const done = a.id === 'onyxia' && onyxiaLive ? onyxiaLive.done : a.done
            const total = a.id === 'onyxia' && onyxiaLive ? onyxiaLive.total : a.total
            const pct = Math.min(100, Math.round((done / Math.max(1, total)) * 100))
            return (
              <li key={a.name}>
                <div className="mb-1.5 flex justify-between gap-2 text-sm">
                  <span className="font-medium text-silver">{a.name}</span>
                  <span className="text-neon tabular-nums">
                    {done}/{total} Oyuncu
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={a.name}>
                  <div className="h-full rounded-full bg-gradient-to-r from-gold to-neon transition-all" style={{ width: `${pct}%` }} />
                </div>
                {a.note && <p className="mt-2 text-xs text-muted-foreground">{a.note}</p>}
              </li>
            )
          })}
        </ul>
        <div className="mt-4 grid gap-2 border-t border-border/60 pt-3 text-xs text-muted-foreground sm:grid-cols-2">
          <p className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="size-3.5 shrink-0" />
            <span>{copy('strategy.attunement.note1')}</span>
          </p>
          <p className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="size-3.5 shrink-0" />
            <span>{copy('strategy.attunement.note2')}</span>
          </p>
        </div>
      </Panel>

      {/* Addon Görsel & Detay Önizleme Modalı */}
      <Modal
        open={Boolean(previewAddon)}
        onClose={() => setPreviewAddon(null)}
        title={previewAddon?.name ?? ''}
        description={previewAddon ? `${previewAddon.required ? 'Zorunlu Addon' : 'Tavsiye Edilen Addon'} · ${previewAddon.category}` : undefined}
        className="max-w-2xl"
      >
        {previewAddon && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-border bg-[#050d17]">
              <img src={previewAddon.image} alt={`${previewAddon.name} önizleme`} className="aspect-video w-full object-cover" />
            </div>
            <p className="text-sm leading-relaxed text-silver">{previewAddon.summary}</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {previewAddon.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 rounded-lg border border-border bg-[#071422] px-3 py-2 text-xs text-silver">
                  <CheckCircle2 className={cn('size-3.5 shrink-0', previewAddon.required ? 'text-gold' : 'text-neon')} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
              <div className="text-xs text-muted-foreground">
                CurseForge arama adı:{' '}
                <code className="rounded bg-[#071422] px-1.5 py-0.5 font-mono text-neon">{previewAddon.curseforgeQuery}</code>
                {previewAddon.command && (
                  <>
                    {' '}
                    · Komut: <code className="rounded bg-[#071422] px-1.5 py-0.5 font-mono text-gold">{previewAddon.command}</code>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyAddonQuery(previewAddon)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neon/35 bg-neon/10 px-3 py-1.5 text-xs font-medium text-neon transition hover:bg-neon/20"
                >
                  {copiedAddonId === previewAddon.id ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  {copiedAddonId === previewAddon.id ? 'Kopyalandı' : 'Adı Kopyala'}
                </button>
                <a
                  href={previewAddon.curseforgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-3 py-1.5 text-xs font-semibold text-[#1a1305] transition hover:brightness-110"
                >
                  CurseForge’da Aç
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
