'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  Captions,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { Badge } from './ui'
import { cn } from '@/lib/utils'
import type {
  NarratedActorState,
  NarratedGuideConfig,
  NarratedStep,
  NarratedTone,
  NarratedZone,
} from '@/lib/narrated-tactics-types'

interface NarratedTacticsPlayerProps {
  guide: NarratedGuideConfig
  rosterCount?: number
  rosterLabel?: string
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

function smoothstep(t: number) {
  const c = clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function lerpAngleDeg(a: number, b: number, t: number) {
  const diff = ((((b - a) % 360) + 540) % 360) - 180
  return a + diff * t
}

function formatClock(sec: number) {
  const safe = Math.max(0, Math.floor(sec))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

function polarPoint(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + Math.cos(rad) * radius,
    y: cy + Math.sin(rad) * radius,
  }
}

function buildConePath(cx: number, cy: number, length: number, angleDeg: number, spreadDeg: number) {
  const half = spreadDeg / 2
  const start = polarPoint(cx, cy, length, angleDeg - half)
  const end = polarPoint(cx, cy, length, angleDeg + half)
  const largeArc = spreadDeg > 180 ? 1 : 0
  return `M ${cx.toFixed(2)} ${cy.toFixed(2)} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${length.toFixed(2)} ${length.toFixed(2)} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`
}

const ZONE_STYLE: Record<NarratedTone, { fill: string; stroke: string; text: string }> = {
  danger: { fill: 'rgba(244, 63, 94, 0.16)', stroke: 'rgba(251, 113, 133, 0.85)', text: '#fda4af' },
  blue: { fill: 'rgba(56, 189, 248, 0.16)', stroke: 'rgba(56, 189, 248, 0.88)', text: '#7dd3fc' },
  emerald: { fill: 'rgba(16, 185, 129, 0.15)', stroke: 'rgba(52, 211, 153, 0.85)', text: '#6ee7b7' },
  gold: { fill: 'rgba(245, 158, 11, 0.15)', stroke: 'rgba(251, 191, 36, 0.85)', text: '#fde68a' },
}

const CAST_BAR_TONE: Record<NarratedTone, string> = {
  danger: 'from-rose-600 to-amber-500 border-rose-400/60',
  blue: 'from-sky-500 to-cyan-400 border-sky-400/60',
  emerald: 'from-emerald-600 to-teal-400 border-emerald-400/60',
  gold: 'from-amber-600 to-yellow-400 border-amber-400/60',
}

interface InterpolatedFrame {
  activeStep: NarratedStep
  u: number
  fightTimeSec: number
  actors: NarratedActorState[]
  actorMap: Record<string, NarratedActorState>
  zones: NarratedZone[]
}

function interpolateFrame(guide: NarratedGuideConfig, timeSec: number): InterpolatedFrame {
  const clampedTime = clamp(timeSec, 0, Math.max(0.1, guide.totalDurationSec))
  let stepIdx = guide.steps.findIndex((s) => clampedTime >= s.startSec && clampedTime < s.endSec)
  if (stepIdx === -1) {
    stepIdx = clampedTime >= guide.totalDurationSec ? guide.steps.length - 1 : 0
  }
  const activeStep = guide.steps[stepIdx]
  const stepDur = Math.max(0.1, activeStep.endSec - activeStep.startSec)
  const u = clamp((clampedTime - activeStep.startSec) / stepDur, 0, 1)
  const fightTimeSec = Math.round(lerp(activeStep.fightTimeStartSec, activeStep.fightTimeEndSec, u))

  // Build baseline actor state carried through all earlier steps
  const baseline: Record<string, NarratedActorState> = {}
  for (const base of guide.baseActors) {
    baseline[base.id] = {
      visible: true,
      scale: 1,
      opacity: 1,
      facingDeg: 0,
      glowing: null,
      rooted: false,
      ...base,
    }
  }
  for (let i = 0; i < stepIdx; i += 1) {
    const kfs = guide.steps[i].keyframes
    for (const kf of kfs) {
      if (!kf.actors) continue
      for (const [id, patch] of Object.entries(kf.actors)) {
        if (baseline[id]) {
          baseline[id] = { ...baseline[id], ...patch }
        }
      }
    }
  }

  // Evaluate within active step
  const kfs = activeStep.keyframes
  const actorMap: Record<string, NarratedActorState> = {}
  const sortedKfs = [...kfs].sort((a, b) => a.u - b.u)

  for (const id of Object.keys(baseline)) {
    const actorKfs: Array<{ u: number; state: NarratedActorState }> = [{ u: 0, state: { ...baseline[id] } }]
    let rolling = { ...baseline[id] }
    for (const kf of sortedKfs) {
      const patch = kf.actors?.[id]
      if (patch) {
        rolling = { ...rolling, ...patch }
        if (kf.u === 0) {
          actorKfs[0] = { u: 0, state: { ...rolling } }
        } else {
          actorKfs.push({ u: kf.u, state: { ...rolling } })
        }
      }
    }

    // Find bracketing actor keyframes
    let prev = actorKfs[0]
    let next = actorKfs[actorKfs.length - 1]
    for (let k = 0; k < actorKfs.length - 1; k += 1) {
      if (u >= actorKfs[k].u && u <= actorKfs[k + 1].u) {
        prev = actorKfs[k]
        next = actorKfs[k + 1]
        break
      }
    }
    if (u >= next.u) prev = next

    const span = next.u - prev.u
    const localT = span > 0.0001 ? smoothstep((u - prev.u) / span) : 0

    actorMap[id] = {
      ...prev.state,
      x: lerp(prev.state.x, next.state.x, localT),
      y: lerp(prev.state.y, next.state.y, localT),
      scale: lerp(prev.state.scale ?? 1, next.state.scale ?? 1, localT),
      opacity: lerp(prev.state.opacity ?? 1, next.state.opacity ?? 1, localT),
      facingDeg: lerpAngleDeg(prev.state.facingDeg ?? 0, next.state.facingDeg ?? 0, localT),
      visible: localT >= 0.99 ? next.state.visible : prev.state.visible || next.state.visible,
      glowing: localT >= 0.15 && next.state.glowing ? next.state.glowing : prev.state.glowing,
      rooted: localT >= 0.85 ? next.state.rooted : prev.state.rooted,
    }
  }

  // Interpolate zones from active keyframe pair
  let zPrevIdx = 0
  for (let k = 0; k < sortedKfs.length; k += 1) {
    if (sortedKfs[k].u <= u && sortedKfs[k].zones !== undefined) {
      zPrevIdx = k
    }
  }
  const zPrev = sortedKfs[zPrevIdx]
  let zNext = zPrev
  for (let k = zPrevIdx + 1; k < sortedKfs.length; k += 1) {
    if (sortedKfs[k].zones !== undefined) {
      zNext = sortedKfs[k]
      break
    }
  }
  const zSpan = zNext.u - zPrev.u
  const zT = zSpan > 0.0001 ? smoothstep((u - zPrev.u) / zSpan) : 0
  const nextZoneById = new Map((zNext.zones || []).map((z) => [z.id, z]))
  const zones: NarratedZone[] = (zPrev.zones || []).map((z) => {
    const match = nextZoneById.get(z.id)
    if (!match) return z
    return {
      ...z,
      x: lerp(z.x, match.x, zT),
      y: lerp(z.y, match.y, zT),
      r: z.r !== undefined && match.r !== undefined ? lerp(z.r, match.r, zT) : z.r,
      length: z.length !== undefined && match.length !== undefined ? lerp(z.length, match.length, zT) : z.length,
      angleDeg: z.angleDeg !== undefined && match.angleDeg !== undefined ? lerpAngleDeg(z.angleDeg, match.angleDeg, zT) : z.angleDeg,
      opacity: lerp(z.opacity ?? 1, match.opacity ?? 1, zT),
    }
  })

  return {
    activeStep,
    u,
    fightTimeSec,
    actors: Object.values(actorMap),
    actorMap,
    zones,
  }
}

export function NarratedTacticsPlayer({ guide, rosterCount, rosterLabel }: NarratedTacticsPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timelineRef = useRef<HTMLDivElement | null>(null)

  const [hasStarted, setHasStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSec, setCurrentSec] = useState(0)
  const [playbackRate, setPlaybackRate] = useState<1 | 1.5 | 2>(1)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.85)
  const [showCaptions, setShowCaptions] = useState(true)
  const [showTranscript, setShowTranscript] = useState(false)
  const [audioFailed, setAudioFailed] = useState(false)

  // Keep refs updated for animation loop
  const isPlayingRef = useRef(isPlaying)
  const playbackRateRef = useRef(playbackRate)
  const isMutedRef = useRef(isMuted)
  const currentSecRef = useRef(currentSec)
  isPlayingRef.current = isPlaying
  playbackRateRef.current = playbackRate
  isMutedRef.current = isMuted
  currentSecRef.current = currentSec

  // Reset when boss guide changes
  useEffect(() => {
    setHasStarted(false)
    setIsPlaying(false)
    setCurrentSec(0)
    setAudioFailed(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [guide.bossId])

  // Sync volume/mute/rate to audio element
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = isMuted
    audio.volume = volume
    audio.playbackRate = playbackRate
  }, [isMuted, volume, playbackRate])

  // Frame loop (syncs to audio when playing unmuted, otherwise rAF fallback timer)
  useEffect(() => {
    if (!isPlaying) return
    let rafId = 0
    let lastTs = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000)
      lastTs = now

      const audio = audioRef.current
      const usingAudioClock =
        audio && !audioFailed && !isMutedRef.current && !audio.paused && !audio.ended && audio.readyState >= 2

      if (usingAudioClock) {
        const t = audio.currentTime
        setCurrentSec(t)
        if (t >= guide.totalDurationSec) {
          setIsPlaying(false)
          audio.pause()
          return
        }
      } else {
        const nextT = currentSecRef.current + dt * playbackRateRef.current
        if (nextT >= guide.totalDurationSec) {
          setCurrentSec(guide.totalDurationSec)
          setIsPlaying(false)
          if (audio && !audio.paused) audio.pause()
          return
        }
        setCurrentSec(nextT)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isPlaying, audioFailed, guide.totalDurationSec])

  const seekTo = useCallback(
    (targetSec: number, autoPlay?: boolean) => {
      const next = clamp(targetSec, 0, Math.max(0.1, guide.totalDurationSec - 0.05))
      setCurrentSec(next)
      currentSecRef.current = next
      setHasStarted(true)

      const audio = audioRef.current
      if (audio) {
        try {
          audio.currentTime = next
        } catch {
          // ignore if metadata not yet loaded
        }
        if (autoPlay && !isMutedRef.current && !audioFailed) {
          audio.playbackRate = playbackRateRef.current
          void audio.play().catch(() => {
            // Fallback timer takes over smoothly
          })
        }
      }
      if (autoPlay !== undefined) {
        setIsPlaying(autoPlay)
      }
    },
    [audioFailed, guide.totalDurationSec],
  )

  const togglePlay = useCallback(
    (forceMuted?: boolean) => {
      setHasStarted(true)
      const audio = audioRef.current

      if (forceMuted) {
        setIsMuted(true)
        if (audio) audio.pause()
        if (currentSecRef.current >= guide.totalDurationSec - 0.15) {
          setCurrentSec(0)
          currentSecRef.current = 0
        }
        setIsPlaying(true)
        return
      }

      if (isPlayingRef.current) {
        setIsPlaying(false)
        if (audio) audio.pause()
        return
      }

      if (currentSecRef.current >= guide.totalDurationSec - 0.15) {
        setCurrentSec(0)
        currentSecRef.current = 0
        if (audio) audio.currentTime = 0
      }

      if (audio && !isMutedRef.current && !audioFailed) {
        try {
          audio.currentTime = currentSecRef.current
          audio.playbackRate = playbackRateRef.current
          void audio.play().catch(() => {
            setAudioFailed(true)
          })
        } catch {
          setAudioFailed(true)
        }
      }
      setIsPlaying(true)
    },
    [audioFailed, guide.totalDurationSec],
  )

  const frame = useMemo(() => interpolateFrame(guide, currentSec), [guide, currentSec])
  const activeStepIdx = useMemo(
    () => guide.steps.findIndex((s) => s.id === frame.activeStep.id),
    [guide.steps, frame.activeStep.id],
  )

  const goStep = useCallback(
    (delta: -1 | 1) => {
      const targetIdx = clamp(activeStepIdx + delta, 0, guide.steps.length - 1)
      seekTo(guide.steps[targetIdx].startSec, isPlayingRef.current)
    },
    [activeStepIdx, guide.steps, seekTo],
  )

  // Keyboard shortcuts (Space = play/pause, Left/Right = step nav)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.code === 'Space' && hasStarted) {
        e.preventDefault()
        togglePlay()
      } else if (e.code === 'ArrowLeft' && hasStarted) {
        e.preventDefault()
        goStep(-1)
      } else if (e.code === 'ArrowRight' && hasStarted) {
        e.preventDefault()
        goStep(1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hasStarted, togglePlay, goStep])

  // Active caption line
  const activeCaption = useMemo(() => {
    return (
      frame.activeStep.captions.find((c) => currentSec >= c.startSec && currentSec <= c.endSec) ||
      null
    )
  }, [frame.activeStep, currentSec])

  // Active cast bar state
  const activeCast = useMemo(() => {
    const cb = frame.activeStep.castBar
    if (!cb || frame.u < cb.startU || frame.u > cb.endU) return null
    const progress = clamp((frame.u - cb.startU) / Math.max(0.05, cb.endU - cb.startU), 0, 1)
    const remaining = Math.max(0, cb.durationSec * (1 - progress))
    return { ...cb, progress, remaining }
  }, [frame.activeStep, frame.u])

  // Scrubber click seek
  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return
    const rect = timelineRef.current.getBoundingClientRect()
    const pct = clamp((e.clientX - rect.left) / rect.width, 0, 1)
    seekTo(pct * guide.totalDurationSec, isPlaying)
  }

  return (
    <div className="space-y-3">
      <audio
        ref={audioRef}
        src={guide.audioUrl}
        preload="metadata"
        onError={() => setAudioFailed(true)}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(310px,1fr)]">
        {/* LEFT COLUMN: ANIMATED 2D STAGE + BOTTOM TRANSPORT BAR */}
        <div className="overflow-hidden rounded-xl border border-gold/30 bg-[#050d17] shadow-[0_24px_70px_-28px_rgba(245,158,11,0.28)]">
          {/* Header Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-[#071422]/90 px-3.5 py-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-gold/45 bg-gold/15 text-[10px] font-bold text-gold">
                <Sparkles className="size-3" />
                2D Sesli Anlatım (DEMO)
              </Badge>
              <span className="text-xs font-semibold text-foreground">{guide.bossName}</span>
              <span className="text-[11px] text-muted-foreground">· {guide.biomeLabel}</span>
            </div>
            {rosterCount ? (
              <span className="text-[11px] text-neon/90">
                Aktif Kadro: {rosterLabel || 'Kadro'} ({rosterCount} kişi)
              </span>
            ) : null}
          </div>

          {/* 16:9 2D Arena Canvas */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#040a11] select-none">
            <img
              src={guide.arenaImage}
              alt={`${guide.bossName} 2D Taktik Arenası`}
              className="h-full w-full object-cover opacity-90"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03070d]/80 via-transparent to-[#03070d]/55" />

            {/* SVG 160x90 True-Circle Choreography Layer */}
            <svg viewBox="0 0 160 90" className="pointer-events-none absolute inset-0 h-full w-full">
              <defs>
                <filter id="narratedGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="1.1" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Dynamic Zones (Cones / Circles / Blast Rings) */}
              {frame.zones.map((z) => {
                const cx = z.x * 1.6
                const cy = z.y * 0.9
                const st = ZONE_STYLE[z.tone]
                const op = z.opacity ?? 1
                if (z.kind === 'cone') {
                  const len = z.length ?? 20
                  const d = buildConePath(cx, cy, len, z.angleDeg ?? 0, z.spreadDeg ?? 65)
                  return (
                    <g key={z.id} opacity={op}>
                      <path
                        d={d}
                        fill={st.fill}
                        stroke={st.stroke}
                        strokeWidth={0.42}
                        strokeDasharray={z.dashed ? '1.6 1.1' : undefined}
                      />
                      {z.label && (
                        <text
                          x={cx + Math.cos(((z.angleDeg ?? 0) * Math.PI) / 180) * (len * 0.62)}
                          y={cy + Math.sin(((z.angleDeg ?? 0) * Math.PI) / 180) * (len * 0.62)}
                          fill={st.text}
                          fontSize="2.2"
                          fontWeight="700"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          stroke="#040b14"
                          strokeWidth="0.38"
                          paintOrder="stroke"
                        >
                          {z.label}
                        </text>
                      )}
                    </g>
                  )
                }
                const r = z.r ?? 10
                return (
                  <g key={z.id} opacity={op}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={z.kind === 'ring' ? 'transparent' : st.fill}
                      stroke={st.stroke}
                      strokeWidth={z.kind === 'ring' ? 0.52 : 0.36}
                      strokeDasharray={z.dashed ? '1.8 1.2' : undefined}
                    />
                    {z.label && (
                      <text
                        x={cx}
                        y={cy - r - 1.3}
                        fill={st.text}
                        fontSize="2.1"
                        fontWeight="700"
                        textAnchor="middle"
                        stroke="#040b14"
                        strokeWidth="0.38"
                        paintOrder="stroke"
                      >
                        {z.label}
                      </text>
                    )}
                  </g>
                )
              })}

              {/* Dispel / Mechanic Beams */}
              {(frame.activeStep.dispelBeams || []).map((b, idx) => {
                if (frame.u < b.startU || frame.u > b.endU) return null
                const from = frame.actorMap[b.fromActorId]
                const to = frame.actorMap[b.toActorId]
                if (!from || !to) return null
                const x1 = from.x * 1.6
                const y1 = from.y * 0.9
                const x2 = to.x * 1.6
                const y2 = to.y * 0.9
                const stroke = b.tone === 'gold' ? '#fbbf24' : b.tone === 'blue' ? '#38bdf8' : '#34d399'
                return (
                  <g key={`beam-${idx}`}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={stroke}
                      strokeWidth={0.7}
                      strokeDasharray="1.8 0.9"
                      filter="url(#narratedGlow)"
                    />
                    {b.label && (
                      <text
                        x={(x1 + x2) / 2}
                        y={(y1 + y2) / 2 - 2}
                        fill={stroke}
                        fontSize="2.2"
                        fontWeight="800"
                        textAnchor="middle"
                        stroke="#040b14"
                        strokeWidth="0.45"
                        paintOrder="stroke"
                      >
                        {b.label}
                      </text>
                    )}
                  </g>
                )
              })}

              {/* Actors: Ranged/Healer/Melee/OT/MT/Adds/Boss */}
              {frame.actors.map((a) => {
                if (!a.visible || (a.opacity ?? 1) <= 0.02) return null
                const cx = a.x * 1.6
                const cy = a.y * 0.9
                const sc = a.scale ?? 1
                const op = a.opacity ?? 1

                if (a.role === 'boss') {
                  const dir = polarPoint(0, 0, 5.1, a.facingDeg ?? 0)
                  return (
                    <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                      {/* Outer facing indicator */}
                      <circle r={4.4} fill="rgba(16, 185, 129, 0.16)" stroke="#fbbf24" strokeWidth={0.45} />
                      <polygon
                        points={`${dir.x.toFixed(2)},${dir.y.toFixed(2)} ${(dir.x * 0.62 - dir.y * 0.25).toFixed(2)},${(dir.y * 0.62 + dir.x * 0.25).toFixed(2)} ${(dir.x * 0.62 + dir.y * 0.25).toFixed(2)},${(dir.y * 0.62 - dir.x * 0.25).toFixed(2)}`}
                        fill="#fbbf24"
                      />
                      <circle r={3.6} fill="#143326" stroke="#34d399" strokeWidth={0.55} />
                      <circle r={1.4} fill="#34d399" opacity={0.85} />
                      <text
                        y={6.4}
                        fill="#fde68a"
                        fontSize="2.2"
                        fontWeight="800"
                        textAnchor="middle"
                        stroke="#040b14"
                        strokeWidth="0.4"
                        paintOrder="stroke"
                      >
                        {a.label || 'Bandalar'}
                      </text>
                    </g>
                  )
                }

                if (a.role === 'add') {
                  return (
                    <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                      <circle r={1.9} fill="#1a2e1a" stroke="#a3e635" strokeWidth={0.42} />
                      <circle r={0.7} fill="#bef264" />
                    </g>
                  )
                }

                // Player role discs
                const roleColor =
                  a.role === 'mt'
                    ? { fill: '#1d4ed8', stroke: '#93c5fd' }
                    : a.role === 'ot'
                      ? { fill: '#0369a1', stroke: '#67e8f9' }
                      : a.role === 'melee'
                        ? { fill: '#b91c1c', stroke: '#fca5a5' }
                        : a.role === 'healer'
                          ? { fill: '#047857', stroke: '#6ee7b7' }
                          : { fill: '#6d28d9', stroke: '#c4b5fd' }

                const r = a.role === 'mt' || a.role === 'ot' ? 2.15 : 1.75

                return (
                  <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                    {/* Electric Blue Heaven's Wrath Glow */}
                    {a.glowing === 'blue' && (
                      <circle
                        r={r + 1.2}
                        fill="rgba(56, 189, 248, 0.28)"
                        stroke="#38bdf8"
                        strokeWidth={0.5}
                        filter="url(#narratedGlow)"
                      />
                    )}
                    {a.glowing === 'gold' && (
                      <circle r={r + 1.1} fill="rgba(251, 191, 36, 0.28)" stroke="#fbbf24" strokeWidth={0.45} />
                    )}

                    {/* Spiky Green Entangling Roots Ring */}
                    {a.rooted && (
                      <circle
                        r={r + 0.85}
                        fill="none"
                        stroke="#4ade80"
                        strokeWidth={0.55}
                        strokeDasharray="0.9 0.55"
                      />
                    )}

                    {/* Role Puck */}
                    <circle
                      r={r}
                      fill={a.glowing === 'blue' ? '#0284c7' : roleColor.fill}
                      stroke={a.glowing === 'blue' ? '#bae6fd' : roleColor.stroke}
                      strokeWidth={0.42}
                    />

                    {/* Iconic Glyph inside token */}
                    {(a.role === 'mt' || a.role === 'ot') && (
                      <text
                        y={0.75}
                        fill="#ffffff"
                        fontSize="2.3"
                        fontWeight="900"
                        textAnchor="middle"
                      >
                        {a.role === 'mt' ? '1' : '2'}
                      </text>
                    )}
                    {a.role === 'healer' && (
                      <path d="M -0.85 0 L 0.85 0 M 0 -0.85 L 0 0.85" stroke="#ecfdf5" strokeWidth={0.45} strokeLinecap="round" />
                    )}
                    {a.role === 'melee' && (
                      <path d="M -0.65 0.65 L 0.65 -0.65 M -0.25 0.25 L 0.25 0.7" stroke="#fef2f2" strokeWidth={0.4} strokeLinecap="round" />
                    )}
                    {a.role === 'ranged' && (
                      <polygon points="0,-0.8 0.7,0 0,0.8 -0.7,0" fill="#f5f3ff" />
                    )}
                  </g>
                )
              })}

              {/* Floating Combat Popups */}
              {(frame.activeStep.popups || []).map((p, idx) => {
                if (frame.u < p.startU || frame.u > p.endU) return null
                const pt = clamp((frame.u - p.startU) / Math.max(0.05, p.endU - p.startU), 0, 1)
                const px = p.x * 1.6
                const py = p.y * 0.9 - pt * 4.5
                const color =
                  p.tone === 'danger'
                    ? '#fb7185'
                    : p.tone === 'blue'
                      ? '#38bdf8'
                      : p.tone === 'gold'
                        ? '#fbbf24'
                        : '#34d399'
                return (
                  <text
                    key={`pop-${idx}`}
                    x={px}
                    y={py}
                    fill={color}
                    opacity={1 - pt * 0.45}
                    fontSize="2.7"
                    fontWeight="900"
                    textAnchor="middle"
                    stroke="#02060c"
                    strokeWidth="0.55"
                    paintOrder="stroke"
                  >
                    {p.text}
                  </text>
                )
              })}
            </svg>

            {/* TOP-LEFT HUD: Step Badge */}
            <div className="pointer-events-none absolute top-3 left-3 max-w-[55%] rounded-lg border border-border/75 bg-[#040c16]/85 px-3 py-1.5 backdrop-blur-sm">
              <div className="text-[10px] font-bold tracking-wider text-gold uppercase">
                Adım {frame.activeStep.index} / {guide.steps.length}
              </div>
              <div className="font-display text-sm font-bold text-foreground sm:text-base">{frame.activeStep.title}</div>
              <div className="text-[11px] text-silver/90">{frame.activeStep.shortSubtitle}</div>
            </div>

            {/* TOP-RIGHT HUD: Fight Time & Cast Bar */}
            <div className="pointer-events-none absolute top-3 right-3 flex flex-col items-end gap-2">
              <div className="rounded-lg border border-border/75 bg-[#040c16]/85 px-3 py-1 text-right backdrop-blur-sm">
                <div className="text-[9px] font-semibold tracking-wider text-muted-foreground uppercase">Savaş Süresi</div>
                <div className="font-mono text-base font-bold text-foreground sm:text-lg">
                  {formatClock(frame.fightTimeSec)}
                </div>
              </div>

              {activeCast && (
                <div className="w-44 overflow-hidden rounded-lg border border-border/80 bg-[#040c16]/90 p-1.5 backdrop-blur-sm sm:w-52">
                  <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-foreground">
                    <span>{activeCast.spellName}</span>
                    <span className="font-mono text-amber-300">{activeCast.remaining.toFixed(1)}s</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900">
                    <div
                      className={cn('h-full rounded-full bg-gradient-to-r transition-none', CAST_BAR_TONE[activeCast.tone])}
                      style={{
                        width: `${(activeCast.isChannel ? 1 - activeCast.progress : activeCast.progress) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* DARK-BANDED TURKISH CAPTIONS */}
            {showCaptions && activeCaption && (
              <div className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-center">
                <div className="max-w-xl rounded-lg border border-white/10 bg-[#02060c]/88 px-4 py-1.5 text-center text-xs leading-snug font-medium text-white shadow-lg sm:text-sm">
                  {activeCaption.text}
                </div>
              </div>
            )}

            {/* INITIAL PLAY OVERLAY */}
            {!hasStarted && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#040a13]/72 px-4 text-center backdrop-blur-[2px]">
                <div className="rounded-full border border-gold/45 bg-gold/10 px-3 py-1 text-[11px] font-bold tracking-wider text-gold uppercase">
                  WoWF Guides Tarzı · Türkçe Sesli 2D Demo
                </div>
                <h4 className="font-display text-lg font-bold text-foreground sm:text-2xl">{guide.bossName}</h4>
                <p className="max-w-md text-xs text-silver/90 sm:text-sm">
                  8 adımlı zaman çizelgesi, Türkçe seslendirme, alt yazılı anlatım ve otomatik rol hareketleriyle
                  karşılaşmayı baştan sona izleyin.
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => togglePlay(false)}
                    className="inline-flex items-center gap-2 rounded-xl border border-gold/60 bg-gold/20 px-4 py-2 text-xs font-bold text-gold shadow-lg transition hover:bg-gold/30 sm:text-sm"
                  >
                    <Play className="size-4 fill-current" />
                    Sesli Anlatımı Başlat
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePlay(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-[#0b1b2d] px-4 py-2 text-xs font-semibold text-silver transition hover:border-neon/40 hover:text-neon sm:text-sm"
                  >
                    <VolumeX className="size-4" />
                    Sessiz İzle
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* PLAYER CONTROLS BAR */}
          <div className="space-y-2 border-t border-border/80 bg-[#071422] px-3 py-2.5">
            {/* Segmented Chapter Scrubber */}
            <div
              ref={timelineRef}
              onClick={handleScrub}
              role="slider"
              aria-label="Anlatım zaman çizelgesi"
              aria-valuemin={0}
              aria-valuemax={Math.round(guide.totalDurationSec)}
              aria-valuenow={Math.round(currentSec)}
              tabIndex={0}
              className="relative h-2.5 w-full cursor-pointer overflow-hidden rounded-full bg-slate-800/90"
            >
              {/* Active progress fill */}
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-gold"
                style={{ width: `${(currentSec / Math.max(0.1, guide.totalDurationSec)) * 100}%` }}
              />
              {/* Step notches */}
              {guide.steps.slice(1).map((s) => (
                <div
                  key={s.id}
                  title={`${s.index}. ${s.title}`}
                  className="pointer-events-none absolute top-0 h-full w-0.5 bg-[#03070d]/90"
                  style={{ left: `${(s.startSec / Math.max(0.1, guide.totalDurationSec)) * 100}%` }}
                />
              ))}
            </div>

            {/* Transport Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goStep(-1)}
                  disabled={activeStepIdx <= 0}
                  title="Önceki Adım (←)"
                  className="rounded-lg border border-border bg-[#0b1b2d] p-1.5 text-silver transition hover:border-gold/50 hover:text-gold disabled:opacity-40"
                >
                  <SkipBack className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => togglePlay()}
                  title="Oynat / Duraklat (Space)"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gold/50 bg-gold/15 px-3 py-1.5 text-xs font-bold text-gold transition hover:bg-gold/25"
                >
                  {isPlaying ? <Pause className="size-3.5 fill-current" /> : <Play className="size-3.5 fill-current" />}
                  {isPlaying ? 'Duraklat' : 'Oynat'}
                </button>
                <button
                  type="button"
                  onClick={() => goStep(1)}
                  disabled={activeStepIdx >= guide.steps.length - 1}
                  title="Sonraki Adım (→)"
                  className="rounded-lg border border-border bg-[#0b1b2d] p-1.5 text-silver transition hover:border-gold/50 hover:text-gold disabled:opacity-40"
                >
                  <SkipForward className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => seekTo(0, false)}
                  title="Başa Sar"
                  className="rounded-lg border border-border bg-[#0b1b2d] p-1.5 text-muted-foreground transition hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" />
                </button>
                <span className="ml-1 font-mono text-[11px] text-silver">
                  {formatClock(currentSec)} / {formatClock(guide.totalDurationSec)}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowCaptions((v) => !v)}
                  title="Türkçe Altyazı (CC)"
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition',
                    showCaptions
                      ? 'border-neon/50 bg-neon/15 text-neon'
                      : 'border-border bg-[#0b1b2d] text-muted-foreground',
                  )}
                >
                  <Captions className="size-3.5" />
                  CC
                </button>
                <button
                  type="button"
                  onClick={() => setPlaybackRate((r) => (r === 1 ? 1.5 : r === 1.5 ? 2 : 1))}
                  title="Oynatma Hızı"
                  className="rounded-lg border border-border bg-[#0b1b2d] px-2 py-1 font-mono text-[11px] font-semibold text-silver transition hover:border-gold/40 hover:text-gold"
                >
                  {playbackRate}×
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  title={isMuted ? 'Sesi Aç' : 'Sessize Al'}
                  className="rounded-lg border border-border bg-[#0b1b2d] p-1.5 text-silver transition hover:text-foreground"
                >
                  {isMuted ? <VolumeX className="size-3.5 text-rose-400" /> : <Volume2 className="size-3.5 text-emerald-400" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    const v = Number(e.target.value)
                    setVolume(v)
                    setIsMuted(v === 0)
                  }}
                  aria-label="Ses Seviyesi"
                  className="hidden h-1.5 w-16 accent-amber-400 sm:block"
                />
              </div>
            </div>

            {/* Compact Role Legend */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/50 pt-1.5 text-[10px] text-silver/85">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block size-2.5 rounded-full bg-blue-600 ring-1 ring-blue-300" /> MT (1) / OT (2)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block size-2.5 rounded-full bg-red-600 ring-1 ring-red-300" /> Melee
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block size-2.5 rounded-full bg-emerald-600 ring-1 ring-emerald-300" /> Healer (+)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block size-2.5 rounded-full bg-violet-600 ring-1 ring-violet-300" /> Ranged
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block size-2.5 rounded-full bg-sky-500 ring-1 ring-sky-200" /> Heaven&apos;s Wrath
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block size-2.5 rounded-full border border-dashed border-green-400" /> Kök (Roots)
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: STEPS ACCORDION & FULL SCRIPT */}
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-[#071422] p-3.5">
          <div>
            <h5 className="font-display text-xs font-bold tracking-wider text-gold uppercase">Adımlar ({guide.steps.length})</h5>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Adıma tıklayarak atlayın · Ok tuşları ve Boşluk ile kontrol edin.
            </p>
          </div>

          <div className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
            {guide.steps.map((s) => {
              const active = s.id === frame.activeStep.id
              return (
                <div
                  key={s.id}
                  className={cn(
                    'rounded-xl border transition',
                    active
                      ? 'border-gold/55 bg-[#0d1f33]'
                      : 'border-border/70 bg-[#0b1b2d]/70 hover:border-border',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => seekTo(s.startSec, true)}
                    className="flex w-full items-start justify-between gap-2 px-3 py-2 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            'inline-flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                            active ? 'bg-gold/25 text-gold' : 'bg-slate-800 text-muted-foreground',
                          )}
                        >
                          {s.index}
                        </span>
                        <span className={cn('truncate text-xs font-bold', active ? 'text-gold' : 'text-foreground')}>
                          {s.title}
                        </span>
                      </div>
                      <p className="mt-0.5 pl-5.5 text-[11px] text-muted-foreground">{s.shortSubtitle}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-silver/80">{formatClock(s.startSec)}</span>
                  </button>

                  {active && (
                    <ul className="space-y-1 border-t border-border/60 px-3 py-2 pl-7 text-[11px] leading-relaxed text-silver">
                      {s.bullets.map((b, i) => (
                        <li key={i} className="list-disc marker:text-gold">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>

          {/* Collapsible Full Script */}
          <div className="rounded-xl border border-border/80 bg-[#091829]">
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-semibold text-silver hover:text-gold"
            >
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="size-3.5 text-neon" />
                Tam Metni Oku (Türkçe Anlatım)
              </span>
              {showTranscript ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
            </button>
            {showTranscript && (
              <div className="max-h-48 space-y-2 overflow-y-auto border-t border-border/60 px-3 py-2.5 text-[11px] leading-relaxed text-silver/90">
                {guide.steps.map((s) => (
                  <p key={s.id}>
                    <strong className="text-gold">
                      {s.index}. {s.title} ({formatClock(s.startSec)}):
                    </strong>{' '}
                    {s.transcript}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* WoWF Guides External Reference */}
          {guide.externalWowfUrl && (
            <a
              href={guide.externalWowfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between rounded-lg border border-border/70 bg-[#0b1b2d]/60 px-3 py-1.5 text-[11px] text-muted-foreground transition hover:border-neon/40 hover:text-neon"
            >
              <span>Orijinal 3D Referans · WoWF Guides (EN)</span>
              <ExternalLink className="size-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
