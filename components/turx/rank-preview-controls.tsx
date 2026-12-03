'use client'

import {
  Check,
  ChevronDown,
  Crown,
  Eye,
  Lock,
  RotateCcw,
  Shield,
  Swords,
  User,
  Users,
  UserX,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { useAuth, type PreviewRankMode } from './auth-provider'

type PreviewOption = {
  id: PreviewRankMode
  label: string
  shortLabel: string
  description: string
  badgeClass: string
  icon: React.ComponentType<{ className?: string }>
}

const PREVIEW_OPTIONS: PreviewOption[] = [
  {
    id: null,
    label: 'Gerçek Hesabım (Guild Master)',
    shortLabel: 'GM',
    description: 'Varsayılan tam yetkili GM görünümü',
    badgeClass: 'border-gold/55 bg-gold/15 text-gold',
    icon: Crown,
  },
  {
    id: 'Görevli',
    label: 'Görevli (Officer)',
    shortLabel: 'Görevli',
    description: 'Yönetim paneli ve subay araçları açık, GM ayarları gizli',
    badgeClass: 'border-neon/50 bg-neon/15 text-neon',
    icon: Shield,
  },
  {
    id: 'Raider',
    label: 'Raider',
    shortLabel: 'Raider',
    description: 'Onaylı üye görünümü — yalnızca canlı üye modülleri',
    badgeClass: 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300',
    icon: Swords,
  },
  {
    id: 'Turx',
    label: 'Turx',
    shortLabel: 'Turx',
    description: 'Standart lonca üyesi görünümü',
    badgeClass: 'border-sky-400/50 bg-sky-500/15 text-sky-300',
    icon: Users,
  },
  {
    id: 'Alt',
    label: 'Alt',
    shortLabel: 'Alt',
    description: 'Alt rütbesi üye görünümü',
    badgeClass: 'border-purple-400/50 bg-purple-500/15 text-purple-300',
    icon: User,
  },
  {
    id: 'Sosyal',
    label: 'Sosyal',
    shortLabel: 'Sosyal',
    description: 'Sosyal rütbesi üye görünümü',
    badgeClass: 'border-slate-500/50 bg-slate-500/15 text-slate-300',
    icon: User,
  },
  {
    id: 'guest',
    label: 'Ziyaretçi (Giriş Yapmamış)',
    shortLabel: 'Ziyaretçi',
    description: 'Hesapsız dış ziyaretçi görünümü (Üye alanı kapalı)',
    badgeClass: 'border-amber-400/55 bg-amber-500/15 text-amber-200',
    icon: UserX,
  },
]

function optionForMode(mode: PreviewRankMode): PreviewOption {
  return PREVIEW_OPTIONS.find((item) => item.id === mode) ?? PREVIEW_OPTIONS[0]
}

export function RankPreviewTrigger() {
  const {
    canPreviewRanks,
    previewRank,
    previewOnboardingLocked,
    isPreviewMode,
    setPreviewRank,
    setPreviewOnboardingLocked,
    clearPreviewRank,
  } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (!mounted || !canPreviewRanks) return null

  const activeOpt = optionForMode(previewRank)
  const buttonLabel = isPreviewMode
    ? previewOnboardingLocked
      ? `${activeOpt.shortLabel} · Kilitli`
      : activeOpt.shortLabel
    : 'Önizle'

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        title="Siteyi farklı bir rank veya yeni üye gözüyle önizle (Sadece GM)"
        className={cn(
          'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition',
          isPreviewMode
            ? 'border-amber-400/75 bg-amber-500/15 text-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.28)] hover:bg-amber-500/25'
            : 'border-gold/35 bg-[#071422]/90 text-gold/90 hover:border-gold/65 hover:bg-gold/10 hover:text-gold',
        )}
      >
        {isPreviewMode && (
          <span className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-80" />
            <span className="relative inline-flex size-2 rounded-full bg-amber-400" />
          </span>
        )}
        <Eye className="size-3.5 shrink-0" />
        <span className="hidden sm:inline">{buttonLabel}</span>
        <ChevronDown className={cn('size-3.5 shrink-0 transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-80 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-gold/40 bg-[#071320]/98 shadow-[0_18px_48px_rgba(0,0,0,0.7)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center justify-between border-b border-border/80 bg-gradient-to-r from-gold/10 to-transparent px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <Eye className="size-4 text-gold" />
              <div>
                <p className="font-display text-xs font-bold tracking-wider text-gold uppercase">
                  Rank Önizleme
                </p>
                <p className="text-[10px] text-muted-foreground">
                  Siteyi başka bir rütbenin gözünden gör
                </p>
              </div>
            </div>
            {isPreviewMode && (
              <button
                type="button"
                onClick={() => {
                  clearPreviewRank()
                  setOpen(false)
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-amber-400/50 bg-amber-500/15 px-2 py-1 text-[10px] font-bold text-amber-200 transition hover:bg-amber-500/25"
              >
                <RotateCcw className="size-3" />
                Sıfırla
              </button>
            )}
          </div>

          <div className="max-h-72 overflow-y-auto p-1.5">
            {PREVIEW_OPTIONS.map((opt) => {
              const Icon = opt.icon
              const isSelected = previewRank === opt.id && (opt.id !== null || !previewOnboardingLocked)
              return (
                <button
                  key={opt.id ?? 'real-gm'}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setPreviewRank(opt.id)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition',
                    isSelected
                      ? 'bg-gold/12 ring-1 ring-gold/45'
                      : 'hover:bg-white/5',
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border',
                      opt.badgeClass,
                    )}
                  >
                    <Icon className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <span className="truncate">{opt.label}</span>
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                      {opt.description}
                    </span>
                  </span>
                  {isSelected && <Check className="mt-1 size-4 shrink-0 text-gold" />}
                </button>
              )
            })}
          </div>

          <div className="border-t border-border/80 bg-[#050e18] p-3">
            <button
              type="button"
              role="switch"
              aria-checked={previewOnboardingLocked}
              onClick={() => setPreviewOnboardingLocked(!previewOnboardingLocked)}
              className={cn(
                'flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition',
                previewOnboardingLocked
                  ? 'border-amber-400/65 bg-amber-500/15'
                  : 'border-border/80 bg-background/40 hover:border-gold/40',
              )}
            >
              <div className="flex min-w-0 items-start gap-2">
                <Lock
                  className={cn(
                    'mt-0.5 size-4 shrink-0',
                    previewOnboardingLocked ? 'text-amber-300' : 'text-muted-foreground',
                  )}
                />
                <div className="min-w-0">
                  <p
                    className={cn(
                      'text-xs font-semibold',
                      previewOnboardingLocked ? 'text-amber-200' : 'text-foreground',
                    )}
                  >
                    Doğrulama Tamamlanmamış Üye
                  </p>
                  <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">
                    Yeni kayıt olmuş, 5 adımlı Armory kilidindeki üye görünümü
                  </p>
                </div>
              </div>
              <span
                aria-hidden
                className={cn(
                  'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors',
                  previewOnboardingLocked
                    ? 'border-amber-300/70 bg-amber-400/80'
                    : 'border-border bg-muted/60',
                )}
              >
                <span
                  className={cn(
                    'inline-block size-3.5 rounded-full bg-white shadow transition-transform',
                    previewOnboardingLocked ? 'translate-x-4' : 'translate-x-0.5',
                  )}
                />
              </span>
            </button>

            <p className="mt-2 text-center text-[10px] text-muted-foreground/85">
              Yalnızca görsel önizleme · Gerçek GM oturumun arka planda korunur.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export function RankPreviewBanner() {
  const {
    canPreviewRanks,
    previewRank,
    previewOnboardingLocked,
    isPreviewMode,
    setPreviewRank,
    setPreviewOnboardingLocked,
    clearPreviewRank,
  } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !canPreviewRanks || !isPreviewMode) return null

  const activeOpt = optionForMode(previewRank)
  const selectValue = previewRank ?? 'real-gm'

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-[55] w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 rounded-2xl border border-amber-400/70 bg-[#071320]/96 px-3.5 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.72),0_0_24px_rgba(251,191,36,0.2)] backdrop-blur-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-amber-400/60 bg-amber-500/15 text-amber-300">
            <Eye className="size-4" />
          </span>
          <div className="min-w-0 leading-tight">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold tracking-wide text-amber-200 uppercase">
                Önizleme Modu
              </span>
              <span
                className={cn(
                  'rounded-md border px-1.5 py-0.5 text-[10px] font-bold',
                  activeOpt.badgeClass,
                )}
              >
                {activeOpt.shortLabel}
              </span>
              {previewOnboardingLocked && (
                <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/60 bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-200">
                  <Lock className="size-2.5" />
                  Profil Kilidi
                </span>
              )}
            </div>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
              Gerçek GM oturumun korunuyor — yalnızca arayüz simüle edilir.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="turx-rank-preview-select">
            Önizleme rütbesi seç
          </label>
          <select
            id="turx-rank-preview-select"
            value={selectValue}
            onChange={(e) => {
              const val = e.target.value
              if (val === 'real-gm') {
                clearPreviewRank()
              } else {
                setPreviewRank(val as PreviewRankMode)
              }
            }}
            className="h-8 cursor-pointer rounded-lg border border-border bg-[#0b1b2e] px-2.5 text-xs font-semibold text-foreground outline-none transition hover:border-gold/50 focus:border-amber-400"
          >
            <option value="Görevli">Görevli (Officer)</option>
            <option value="Raider">Raider</option>
            <option value="Turx">Turx</option>
            <option value="Alt">Alt</option>
            <option value="Sosyal">Sosyal</option>
            <option value="guest">Ziyaretçi (Girişsiz)</option>
            <option value="real-gm">Gerçek Hesabım (GM)</option>
          </select>

          <button
            type="button"
            role="switch"
            aria-checked={previewOnboardingLocked}
            onClick={() => setPreviewOnboardingLocked(!previewOnboardingLocked)}
            title="Yeni üye profil kilidi (5 adımlı Armory doğrulaması tamamlanmamış) simülasyonunu aç/kapat"
            className={cn(
              'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition',
              previewOnboardingLocked
                ? 'border-amber-400/75 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30'
                : 'border-border bg-background/50 text-muted-foreground hover:border-gold/40 hover:text-foreground',
            )}
          >
            <Lock className="size-3.5" />
            <span className="hidden sm:inline">Profil Kilidi</span>
          </button>

          <button
            type="button"
            onClick={clearPreviewRank}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-gold/65 bg-gold/20 px-3 text-xs font-bold text-gold transition hover:bg-gold/30"
          >
            <RotateCcw className="size-3.5" />
            <span>GM&apos;e Dön</span>
          </button>
        </div>
      </div>
    </div>
  )
}
