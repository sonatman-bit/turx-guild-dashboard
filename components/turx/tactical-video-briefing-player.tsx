'use client'

import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Film,
  Heart,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Skull,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { RaidVideoChapter, VideoScene } from '@/lib/raid-video-scripts'
import { BARROW_VIDEO_CHAPTERS, HYJAL_VIDEO_CHAPTERS } from '@/lib/raid-video-scripts'
import { cn } from '@/lib/utils'
import { Badge, Modal } from './ui'

function pickTurkishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices() || []
  const trVoices = voices.filter((v) => (v.lang || '').toLowerCase().startsWith('tr'))
  if (trVoices.length === 0) return null
  return (
    trVoices.find((v) => v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('emel')) ||
    trVoices.find((v) => v.name.toLowerCase().includes('google')) ||
    trVoices[0]
  )
}

function zoneColors(tone: 'danger' | 'frost' | 'poison' | 'arcane' | 'safe') {
  switch (tone) {
    case 'danger':
      return { fill: 'rgba(239, 68, 68, 0.28)', stroke: 'rgba(248, 113, 113, 0.9)', text: '#fca5a5' }
    case 'frost':
      return { fill: 'rgba(56, 189, 248, 0.28)', stroke: 'rgba(56, 189, 248, 0.9)', text: '#7dd3fc' }
    case 'poison':
      return { fill: 'rgba(34, 197, 94, 0.25)', stroke: 'rgba(74, 222, 128, 0.9)', text: '#86efac' }
    case 'arcane':
      return { fill: 'rgba(168, 85, 247, 0.26)', stroke: 'rgba(192, 132, 252, 0.9)', text: '#d8b4fe' }
    case 'safe':
    default:
      return { fill: 'rgba(0, 242, 254, 0.1)', stroke: 'rgba(0, 242, 254, 0.55)', text: '#67e8f9' }
  }
}

function arrowColor(tone: 'gold' | 'neon' | 'danger' | 'emerald') {
  if (tone === 'gold') return '#f5c842'
  if (tone === 'danger') return '#f87171'
  if (tone === 'emerald') return '#34d399'
  return '#00f2fe'
}

function buildConePath(x: number, y: number, angleDeg: number, spreadDeg: number, length: number): string {
  const half = spreadDeg / 2
  const a1 = ((angleDeg - half) * Math.PI) / 180
  const a2 = ((angleDeg + half) * Math.PI) / 180
  const x1 = x + Math.cos(a1) * length
  const y1 = y + Math.sin(a1) * length
  const x2 = x + Math.cos(a2) * length
  const y2 = y + Math.sin(a2) * length
  const largeArc = spreadDeg > 180 ? 1 : 0
  return `M ${x.toFixed(2)} ${y.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${length} ${length} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
}

function VideoStage({
  chapter,
  progressPct,
  isPlaying,
  muted,
  onTogglePlay,
}: {
  chapter: RaidVideoChapter
  progressPct: number
  isPlaying: boolean
  muted: boolean
  onTogglePlay: () => void
}) {
  const showSplash = progressPct < 11
  const currentSceneIndex = Math.max(
    0,
    chapter.scenes.findIndex((s) => progressPct >= s.startPct && progressPct <= s.endPct),
  )
  const scene: VideoScene = chapter.scenes[currentSceneIndex] || chapter.scenes[0]

  return (
    <div className="relative aspect-video w-full select-none overflow-hidden rounded-xl border border-gold/40 bg-[#040b14] shadow-[0_0_36px_rgb(0_0_0/0.75)]">
      {/* Arena Texture + Dark Vignette */}
      <img
        src={chapter.arenaImage}
        alt={chapter.title}
        draggable={false}
        className={cn(
          'size-full object-cover transition-transform duration-1000',
          showSplash ? 'scale-105 brightness-50 blur-[2px]' : 'scale-100 brightness-95',
        )}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, transparent 32%, rgba(4,10,18,0.72) 100%), repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Top-Right TURX Forever Badge */}
      <div className="pointer-events-none absolute top-2.5 right-3 z-20 flex items-center gap-1.5 rounded-lg border border-gold/45 bg-[#050d17]/90 px-2.5 py-1 backdrop-blur-sm">
        <span className="size-1.5 rounded-full bg-neon shadow-[0_0_8px_#00f2fe]" />
        <span className="font-display text-[9px] font-bold tracking-widest text-gold uppercase sm:text-[10px]">
          TURX · 30sn TAKTİK
        </span>
      </div>

      {/* Top-Left Sound indicator */}
      <div className="pointer-events-none absolute top-2.5 left-3 z-20 rounded-lg border border-white/15 bg-[#050d17]/85 px-2 py-0.5 font-mono text-[9px] text-silver/90 sm:text-[10px]">
        {muted ? '🔇 Ses Kapalı' : '🎙️ Türkçe Anlatım'}
      </div>

      {showSplash ? (
        /* TITLE SPLASH CARD (Hozitojones inspired, TURX Cinzel + Gold/Neon theme) */
        <div className="absolute inset-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-12">
          <div className="max-w-[66%]">
            <div className="inline-flex items-center gap-2 rounded-full border border-neon/45 bg-neon/15 px-3 py-1 text-[10px] font-bold tracking-widest text-neon uppercase sm:text-xs">
              30 SANİYE · ÖZET REHBER
            </div>
            <h4
              className="mt-2 font-display text-2xl font-black tracking-wide text-gold uppercase sm:text-4xl lg:text-5xl"
              style={{ textShadow: '0 4px 18px rgba(0,0,0,0.95), 0 0 24px rgba(212,175,55,0.35)' }}
            >
              {chapter.title}
            </h4>
            <p className="mt-1 font-display text-xs font-bold tracking-widest text-white/90 uppercase sm:text-base">
              {chapter.zoneLabel}
            </p>
          </div>

          {chapter.bossPortrait && (
            <div className="relative hidden size-28 shrink-0 overflow-hidden rounded-2xl border-2 border-gold/60 bg-[#071422]/90 shadow-[0_0_32px_rgb(212_175_55/0.3)] sm:flex sm:size-40 lg:size-48">
              <img
                src={chapter.bossPortrait}
                alt={chapter.title}
                className="size-full object-contain p-2 drop-shadow-[0_6px_18px_rgba(0,0,0,0.9)]"
              />
            </div>
          )}
        </div>
      ) : (
        /* ANIMATED TACTICAL SCENE */
        <>
          {/* Top-Center Red Boss HP Bar + Phase Tick */}
          <div className="pointer-events-none absolute top-3 left-1/2 z-20 w-[44%] -translate-x-1/2 sm:w-[38%]">
            <div className="mb-0.5 flex items-center justify-between text-[9px] font-bold text-white drop-shadow sm:text-[10px]">
              <span className="truncate font-display tracking-wider uppercase">{chapter.title}</span>
              <span className="font-mono text-rose-200">{scene.bossHpPct}%</span>
            </div>
            <div className="relative h-2.5 w-full overflow-hidden rounded-full border border-white/25 bg-[#090d14]/90 shadow-inner sm:h-3">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-700 via-rose-500 to-red-400 transition-all duration-700"
                style={{ width: `${Math.max(4, scene.bossHpPct)}%` }}
              />
              {chapter.phaseTickPct && (
                <div
                  title={`Faz Eşiği: %${chapter.phaseTickPct}`}
                  style={{ left: `${chapter.phaseTickPct}%` }}
                  className="absolute inset-y-0 w-0.5 bg-amber-300 shadow-[0_0_6px_#fde047]"
                />
              )}
            </div>
          </div>

          {/* Vector Zones & Arrows (True 16:9 160x90) */}
          <svg
            viewBox="0 0 160 90"
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <defs>
              {(['gold', 'neon', 'danger', 'emerald'] as const).map((tone) => (
                <marker
                  key={tone}
                  id={`vid-arrow-${chapter.id}-${tone}`}
                  markerWidth="5.5"
                  markerHeight="5.5"
                  refX="3.8"
                  refY="2.75"
                  orient="auto"
                >
                  <path d="M 0 0 L 5.5 2.75 L 0 5.5 z" fill={arrowColor(tone)} />
                </marker>
              ))}
            </defs>

            {(scene.zones || []).map((z, idx) => {
              const c = zoneColors(z.tone)
              const sx = z.x * 1.6
              const sy = z.y * 0.9
              if (z.kind === 'circle') {
                return (
                  <g key={`vz-${idx}`}>
                    <circle
                      cx={sx}
                      cy={sy}
                      r={z.r}
                      fill={c.fill}
                      stroke={c.stroke}
                      strokeWidth="0.6"
                      strokeDasharray="2.2 1.2"
                    />
                    {z.label && (
                      <text
                        x={sx}
                        y={sy + z.r + 3.2}
                        textAnchor="middle"
                        fill={c.text}
                        fontSize="2.8"
                        fontWeight="800"
                        style={{ paintOrder: 'stroke', stroke: '#040b14', strokeWidth: '0.9px' }}
                      >
                        {z.label}
                      </text>
                    )}
                  </g>
                )
              }
              const d = buildConePath(sx, sy, z.angleDeg, z.spreadDeg, z.length)
              const rad = (z.angleDeg * Math.PI) / 180
              return (
                <g key={`vz-${idx}`}>
                  <path d={d} fill={c.fill} stroke={c.stroke} strokeWidth="0.6" />
                  {z.label && (
                    <text
                      x={sx + Math.cos(rad) * (z.length * 0.65)}
                      y={sy + Math.sin(rad) * (z.length * 0.65)}
                      textAnchor="middle"
                      fill={c.text}
                      fontSize="2.7"
                      fontWeight="800"
                      style={{ paintOrder: 'stroke', stroke: '#040b14', strokeWidth: '0.9px' }}
                    >
                      {z.label}
                    </text>
                  )}
                </g>
              )
            })}

            {(scene.arrows || []).map((a, idx) => {
              const stroke = arrowColor(a.tone)
              const fx = a.fromX * 1.6
              const fy = a.fromY * 0.9
              const tx = a.toX * 1.6
              const ty = a.toY * 0.9
              return (
                <g key={`va-${idx}`}>
                  <line
                    x1={fx}
                    y1={fy}
                    x2={tx}
                    y2={ty}
                    stroke={stroke}
                    strokeWidth="0.9"
                    strokeDasharray="2.2 1.2"
                    markerEnd={`url(#vid-arrow-${chapter.id}-${a.tone})`}
                  />
                  {a.label && (
                    <text
                      x={(fx + tx) / 2}
                      y={(fy + ty) / 2 - 2}
                      textAnchor="middle"
                      fill={stroke}
                      fontSize="2.8"
                      fontWeight="800"
                      style={{ paintOrder: 'stroke', stroke: '#040b14', strokeWidth: '0.9px' }}
                    >
                      {a.label}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>

          {/* Animated Role Tokens (Distinct TURX Icons & Smooth CSS Transition) */}
          {scene.tokens.map((tk) => {
            const isBoss = tk.role === 'boss'
            const isAdd = tk.role === 'add'
            const Icon =
              tk.role === 'tank'
                ? Shield
                : tk.role === 'healer'
                  ? Heart
                  : tk.role === 'melee'
                    ? Swords
                    : tk.role === 'ranged'
                      ? Crosshair
                      : Skull

            const ringStyle =
              tk.role === 'boss'
                ? 'size-9 border-rose-400 bg-rose-950/95 text-rose-200 sm:size-11'
                : tk.role === 'add'
                  ? 'size-8 border-amber-400 bg-amber-950/95 text-amber-200 sm:size-9'
                  : tk.role === 'tank'
                    ? 'size-6 border-sky-400 bg-sky-950/95 text-sky-300 sm:size-7'
                    : tk.role === 'healer'
                      ? 'size-6 border-emerald-400 bg-emerald-950/95 text-emerald-300 sm:size-7'
                      : tk.role === 'melee'
                        ? 'size-6 border-rose-400 bg-rose-950/95 text-rose-300 sm:size-7'
                        : 'size-6 border-purple-400 bg-purple-950/95 text-purple-300 sm:size-7'

            return (
              <div
                key={tk.id}
                style={{ left: `${tk.x}%`, top: `${tk.y}%` }}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-in-out"
              >
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      'flex items-center justify-center rounded-full border-2 shadow-[0_0_16px_rgb(0_0_0/0.85)]',
                      ringStyle,
                    )}
                  >
                    <Icon className={isBoss ? 'size-5 sm:size-6' : isAdd ? 'size-4' : 'size-3 sm:size-3.5'} />
                  </div>
                  {tk.label && (
                    <span className="mt-0.5 rounded border border-white/15 bg-[#040b14]/92 px-1.5 py-0.5 font-mono text-[8px] font-bold whitespace-nowrap text-white shadow sm:text-[9px]">
                      {tk.label}
                    </span>
                  )}
                </div>
              </div>
            )
          })}

          {/* Bottom-Right Gold-Bordered Turkish Callout Box */}
          <div className="pointer-events-none absolute right-3 bottom-11 z-20 max-w-[44%] rounded-xl border border-gold/75 bg-[#050d17]/92 p-2.5 shadow-[0_8px_24px_rgb(0_0_0/0.85)] backdrop-blur-md sm:max-w-[34%] sm:p-3">
            <div className="font-display text-[11px] font-bold text-gold sm:text-xs">{scene.calloutTitle}</div>
            <p className="mt-1 text-[10px] leading-snug text-white/95 sm:text-[11px]">{scene.calloutText}</p>
          </div>

          {/* Bottom-Center Bold White Outlined Turkish Subtitle */}
          <div className="pointer-events-none absolute right-4 bottom-2.5 left-4 z-20 flex justify-center">
            <span
              className="rounded-md bg-[#040b14]/70 px-3 py-0.5 text-center font-display text-[11px] font-black tracking-wide text-white uppercase sm:text-sm"
              style={{ textShadow: '0 2px 4px #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' }}
            >
              {scene.subtitleTr}
            </span>
          </div>
        </>
      )}

      {/* Play Overlay Button when Paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label="Videoyu Oynat"
          className="absolute inset-0 z-30 flex items-center justify-center bg-black/25 transition hover:bg-black/35"
        >
          <span className="flex size-14 items-center justify-center rounded-full border-2 border-gold bg-[#071422]/90 text-gold shadow-[0_0_28px_rgb(212_175_55/0.45)] transition hover:scale-110 sm:size-16">
            <Play className="ml-1 size-7 fill-current" />
          </span>
        </button>
      )}
    </div>
  )
}

export function TacticalVideoBriefingPlayer({ raidId }: { raidId: 'barrow' | 'hyjal' }) {
  const chapters = useMemo(
    () => (raidId === 'barrow' ? BARROW_VIDEO_CHAPTERS : HYJAL_VIDEO_CHAPTERS),
    [raidId],
  )
  const [chapterIdx, setChapterIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progressPct, setProgressPct] = useState(0)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState<0.9 | 1 | 1.15>(1)
  const [fullscreenOpen, setFullscreenOpen] = useState(false)

  const spokenSceneKeyRef = useRef<string>('')
  const chapter = chapters[chapterIdx] || chapters[0]

  const cancelSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }, [])

  useEffect(() => {
    setChapterIdx(0)
    setIsPlaying(false)
    setProgressPct(0)
    spokenSceneKeyRef.current = ''
    cancelSpeech()
  }, [raidId, cancelSpeech])

  useEffect(() => {
    return () => {
      cancelSpeech()
    }
  }, [cancelSpeech])

  // Warm up browser voices list
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.getVoices()
  }, [])

  // Speak Turkish narration when entering a new scene while playing
  useEffect(() => {
    if (!isPlaying || muted) {
      cancelSpeech()
      return
    }
    if (progressPct < 8) return
    const idx = Math.max(
      0,
      chapter.scenes.findIndex((s) => progressPct >= s.startPct && progressPct <= s.endPct),
    )
    const scene = chapter.scenes[idx]
    if (!scene) return
    const key = `${chapter.id}::${idx}`
    if (spokenSceneKeyRef.current === key) return
    spokenSceneKeyRef.current = key

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(scene.narrationTr)
      utter.lang = 'tr-TR'
      utter.rate = speed === 1 ? 1.05 : speed === 1.15 ? 1.2 : 0.92
      const trVoice = pickTurkishVoice()
      if (trVoice) utter.voice = trVoice
      window.speechSynthesis.speak(utter)
    }
  }, [isPlaying, muted, progressPct, chapter, speed, cancelSpeech])

  // Deterministic playback ticker (~100ms steps)
  useEffect(() => {
    if (!isPlaying) return
    const tickMs = 100
    const stepPct = (100 / (chapter.durationSec * 1000)) * tickMs * speed

    const timer = window.setInterval(() => {
      setProgressPct((prev) => {
        const next = prev + stepPct
        if (next >= 100) {
          if (chapterIdx < chapters.length - 1) {
            spokenSceneKeyRef.current = ''
            setChapterIdx((c) => c + 1)
            return 0
          }
          setIsPlaying(false)
          cancelSpeech()
          return 100
        }
        return next
      })
    }, tickMs)

    return () => window.clearInterval(timer)
  }, [isPlaying, chapter.durationSec, speed, chapterIdx, chapters.length, cancelSpeech])

  const selectChapter = (idx: number, autoPlay = true) => {
    cancelSpeech()
    spokenSceneKeyRef.current = ''
    setChapterIdx(idx)
    setProgressPct(0)
    setIsPlaying(autoPlay)
  }

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false)
      cancelSpeech()
    } else {
      if (progressPct >= 99) setProgressPct(0)
      spokenSceneKeyRef.current = ''
      setIsPlaying(true)
    }
  }

  const handleRestart = () => {
    cancelSpeech()
    spokenSceneKeyRef.current = ''
    setProgressPct(0)
    setIsPlaying(true)
  }

  const elapsedSec = Math.round((progressPct / 100) * chapter.durationSec)

  const renderControls = () => (
    <div className="space-y-2.5">
      {/* Timeline Scrub */}
      <div className="flex items-center gap-3">
        <span className="w-10 font-mono text-[11px] text-silver">{elapsedSec}sn</span>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={progressPct}
          onChange={(e) => {
            spokenSceneKeyRef.current = ''
            cancelSpeech()
            setProgressPct(Number(e.target.value))
          }}
          aria-label="Video zaman çizelgesi"
          className="h-1.5 flex-1 cursor-pointer accent-[#f5c842]"
        />
        <span className="w-10 text-right font-mono text-[11px] text-muted-foreground">{chapter.durationSec}sn</span>
      </div>

      {/* Transport Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-3 py-1.5 text-xs font-bold text-[#1a1305] transition hover:brightness-110"
          >
            {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5 fill-current" />}
            {isPlaying ? 'Duraklat' : 'Oynat'}
          </button>
          <button
            type="button"
            onClick={handleRestart}
            title="Baştan Oynat"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#0b1b2d] px-2.5 py-1.5 text-xs text-silver hover:border-neon/40"
          >
            <RotateCcw className="size-3.5" />
          </button>
          <button
            type="button"
            disabled={chapterIdx === 0}
            onClick={() => selectChapter(Math.max(0, chapterIdx - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#0b1b2d] px-2.5 py-1.5 text-xs text-silver disabled:opacity-40"
          >
            <ChevronLeft className="size-3.5" />
            Önceki
          </button>
          <button
            type="button"
            disabled={chapterIdx >= chapters.length - 1}
            onClick={() => selectChapter(Math.min(chapters.length - 1, chapterIdx + 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#0b1b2d] px-2.5 py-1.5 text-xs text-silver disabled:opacity-40"
          >
            Sonraki
            <ChevronRight className="size-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              const next = !muted
              setMuted(next)
              if (next) cancelSpeech()
            }}
            className={cn(
              'inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
              muted
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
            )}
          >
            {muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
            {muted ? 'Sesi Aç' : 'Türkçe Ses Açık'}
          </button>
          <button
            type="button"
            onClick={() => setSpeed((s) => (s === 1 ? 1.15 : s === 1.15 ? 0.9 : 1))}
            className="rounded-lg border border-border bg-[#0b1b2d] px-2.5 py-1.5 font-mono text-xs text-silver hover:border-gold/40"
          >
            {speed}x
          </button>
          {!fullscreenOpen && (
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-gold/40 bg-gold/10 px-2.5 py-1.5 text-xs font-semibold text-gold hover:bg-gold/20"
            >
              <Maximize2 className="size-3.5" />
              Tam Ekran
            </button>
          )}
        </div>
      </div>

      {/* Boss Chapter Quick Selector */}
      <div className="flex flex-wrap gap-1.5 border-t border-border/60 pt-2.5">
        {chapters.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => selectChapter(idx, true)}
            className={cn(
              'rounded-md border px-2 py-1 text-[11px] font-semibold transition',
              idx === chapterIdx
                ? 'border-gold bg-gold/15 text-gold'
                : 'border-border/80 bg-[#0b1b2d]/70 text-silver hover:border-neon/40',
            )}
          >
            {ch.order}. {ch.title}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="mb-5 rounded-xl border border-gold/30 bg-gradient-to-br from-[#0b1f35] via-[#081626] to-[#071422] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg border border-gold/45 bg-gold/15 text-gold">
            <Film className="size-4" />
          </span>
          <div>
            <h4 className="font-display text-sm font-bold text-gold uppercase">
              {raidId === 'barrow' ? 'The Barrow Deeps' : 'Hyjal Summit'} — 30 Saniyede Türkçe Taktik Videosu
            </h4>
            <p className="text-[11px] text-muted-foreground">
              {chapters.length} boss için Türkçe sesli anlatım, alt yazı, rol hareketleri ve kritik faz uyarıları
            </p>
          </div>
        </div>
        <Badge className="border-neon/40 bg-neon/10 text-[10px] text-neon">
          Bölüm {chapterIdx + 1}/{chapters.length}
        </Badge>
      </div>

      <div className="space-y-3">
        <VideoStage
          chapter={chapter}
          progressPct={progressPct}
          isPlaying={isPlaying}
          muted={muted}
          onTogglePlay={handleTogglePlay}
        />
        {renderControls()}
      </div>

      <Modal
        open={fullscreenOpen}
        onClose={() => setFullscreenOpen(false)}
        title={`${chapter.title} — 30sn Türkçe Taktik Videosu`}
        description={chapter.zoneLabel}
        className="max-h-[95dvh] w-[96vw] max-w-[96vw] xl:max-w-[1440px]"
      >
        <div className="mx-auto w-full max-w-[min(90vw,calc(72dvh*16/9))] space-y-3">
          <VideoStage
            chapter={chapter}
            progressPct={progressPct}
            isPlaying={isPlaying}
            muted={muted}
            onTogglePlay={handleTogglePlay}
          />
          {renderControls()}
        </div>
      </Modal>
    </div>
  )
}
