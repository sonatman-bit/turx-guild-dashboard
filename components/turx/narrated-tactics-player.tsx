'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  Captions,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Maximize2,
  Minimize2,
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
  NarratedCamera,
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
  purple: { fill: 'rgba(168, 85, 247, 0.24)', stroke: 'rgba(192, 132, 252, 0.9)', text: '#e9d5ff' },
}

const CAST_BAR_TONE: Record<NarratedTone, string> = {
  danger: 'from-rose-600 to-amber-500 border-rose-400/60',
  blue: 'from-sky-500 to-cyan-400 border-sky-400/60',
  emerald: 'from-emerald-600 to-teal-400 border-emerald-400/60',
  gold: 'from-amber-600 to-yellow-400 border-amber-400/60',
  purple: 'from-purple-600 to-fuchsia-400 border-purple-400/60',
}

const HEALTH_BAR_FILL: Record<NarratedTone, string> = {
  danger: 'bg-gradient-to-r from-rose-600 to-rose-400',
  blue: 'bg-gradient-to-r from-sky-600 to-cyan-400',
  emerald: 'bg-gradient-to-r from-emerald-600 to-teal-400',
  gold: 'bg-gradient-to-r from-amber-600 to-yellow-400',
  purple: 'bg-gradient-to-r from-purple-600 to-fuchsia-400',
}

const ARROW_TONE: Record<'gold' | 'blue' | 'emerald' | 'danger' | 'white', string> = {
  gold: '#fbbf24',
  blue: '#38bdf8',
  emerald: '#34d399',
  danger: '#fb7185',
  white: '#f8fafc',
}

interface InterpolatedFrame {
  activeStep: NarratedStep
  u: number
  fightTimeSec: number
  camera: NarratedCamera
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
  let baselineCamera: NarratedCamera = { x: 50, y: 50, zoom: 1 }
  for (let i = 0; i < stepIdx; i += 1) {
    const kfs = guide.steps[i].keyframes
    for (const kf of kfs) {
      if (kf.camera) {
        baselineCamera = kf.camera
      }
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

  // Interpolate camera across keyframes carrying baseline forward
  const camKfs: Array<{ u: number; cam: NarratedCamera }> = [{ u: 0, cam: baselineCamera }]
  for (const kf of sortedKfs) {
    if (kf.camera) {
      if (kf.u === 0) {
        camKfs[0] = { u: 0, cam: kf.camera }
      } else {
        camKfs.push({ u: kf.u, cam: kf.camera })
      }
    }
  }
  let camPrev = camKfs[0]
  let camNext = camKfs[camKfs.length - 1]
  for (let k = 0; k < camKfs.length - 1; k += 1) {
    if (u >= camKfs[k].u && u <= camKfs[k + 1].u) {
      camPrev = camKfs[k]
      camNext = camKfs[k + 1]
      break
    }
  }
  if (u >= camNext.u) camPrev = camNext
  const camSpan = camNext.u - camPrev.u
  const camT = camSpan > 0.0001 ? smoothstep((u - camPrev.u) / camSpan) : 0
  const camera: NarratedCamera = {
    x: lerp(camPrev.cam.x, camNext.cam.x, camT),
    y: lerp(camPrev.cam.y, camNext.cam.y, camT),
    zoom: clamp(lerp(camPrev.cam.zoom, camNext.cam.zoom, camT), 1, 2.2),
  }

  for (const id of Object.keys(baseline)) {
    const actorKfs: Array<{ u: number; state: NarratedActorState }> = [{ u: 0, state: { ...baseline[id], stunned: false } }]
    let rolling = { ...baseline[id], stunned: false }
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
      glowing:
        localT >= 0.85 && next.state.glowing !== undefined
          ? next.state.glowing
          : localT >= 0.15 && next.state.glowing
            ? next.state.glowing
            : prev.state.glowing,
      rooted: localT >= 0.85 ? next.state.rooted : prev.state.rooted,
      stunned: localT >= 0.5 ? next.state.stunned : prev.state.stunned,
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
    camera,
    actors: Object.values(actorMap),
    actorMap,
    zones,
  }
}

export function NarratedTacticsPlayer({ guide, rosterCount, rosterLabel }: NarratedTacticsPlayerProps) {
  const playerRootRef = useRef<HTMLDivElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timelineRef = useRef<HTMLDivElement | null>(null)

  const initialSec = guide.steps[guide.initialStepIndex ?? 0]?.startSec ?? 0
  const [hasStarted, setHasStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSec, setCurrentSec] = useState(initialSec)
  const [playbackRate, setPlaybackRate] = useState<1 | 1.5 | 2>(1)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.85)
  const [showCaptions, setShowCaptions] = useState(true)
  const [showTranscript, setShowTranscript] = useState(false)
  const [audioFailed, setAudioFailed] = useState(false)
  const [nativeFullscreen, setNativeFullscreen] = useState(false)
  const [fallbackFullscreen, setFallbackFullscreen] = useState(false)
  const isFullscreen = nativeFullscreen || fallbackFullscreen

  // Keep refs updated for animation loop
  const isPlayingRef = useRef(isPlaying)
  const playbackRateRef = useRef(playbackRate)
  const isMutedRef = useRef(isMuted)
  const currentSecRef = useRef(currentSec)
  isPlayingRef.current = isPlaying
  playbackRateRef.current = playbackRate
  isMutedRef.current = isMuted
  currentSecRef.current = currentSec

  // Reset when boss guide or initial phase changes
  useEffect(() => {
    const startAt = guide.steps[guide.initialStepIndex ?? 0]?.startSec ?? 0
    setHasStarted(false)
    setIsPlaying(false)
    setCurrentSec(startAt)
    currentSecRef.current = startAt
    setAudioFailed(false)
    if (audioRef.current) {
      audioRef.current.pause()
      try {
        audioRef.current.currentTime = startAt
      } catch {
        // ignore if metadata not yet loaded
      }
    }
  }, [guide.bossId, guide.initialStepIndex, guide.steps])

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

    let lastUiCommit = 0

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000)
      lastTs = now

      if (typeof document !== 'undefined' && document.hidden) {
        rafId = requestAnimationFrame(tick)
        return
      }

      const audio = audioRef.current
      const usingAudioClock =
        audio && !audioFailed && !isMutedRef.current && !audio.paused && !audio.ended && audio.readyState >= 2

      if (usingAudioClock) {
        const t = audio.currentTime
        if (t >= guide.totalDurationSec) {
          currentSecRef.current = t
          setCurrentSec(t)
          setIsPlaying(false)
          audio.pause()
          return
        }
        currentSecRef.current = t
        if (now - lastUiCommit >= 33) {
          lastUiCommit = now
          setCurrentSec(t)
        }
      } else {
        const nextT = currentSecRef.current + dt * playbackRateRef.current
        if (nextT >= guide.totalDurationSec) {
          currentSecRef.current = guide.totalDurationSec
          setCurrentSec(guide.totalDurationSec)
          setIsPlaying(false)
          if (audio && !audio.paused) audio.pause()
          return
        }
        currentSecRef.current = nextT
        if (now - lastUiCommit >= 33) {
          lastUiCommit = now
          setCurrentSec(nextT)
        }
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

  // Sync native fullscreen state & Escape fallback
  useEffect(() => {
    const onFsChange = () => {
      setNativeFullscreen(Boolean(playerRootRef.current && document.fullscreenElement === playerRootRef.current))
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fallbackFullscreen) {
        setFallbackFullscreen(false)
      }
    }
    document.addEventListener('fullscreenchange', onFsChange)
    window.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange)
      window.removeEventListener('keydown', onEsc)
    }
  }, [fallbackFullscreen])

  const toggleFullscreen = useCallback(async () => {
    if (nativeFullscreen) {
      try {
        await document.exitFullscreen()
      } catch {
        setNativeFullscreen(false)
      }
      return
    }
    if (fallbackFullscreen) {
      setFallbackFullscreen(false)
      return
    }
    const el = playerRootRef.current
    if (el && typeof el.requestFullscreen === 'function') {
      try {
        await el.requestFullscreen()
        return
      } catch {
        // Fallback CSS fullscreen if blocked by browser policy
      }
    }
    setFallbackFullscreen(true)
  }, [fallbackFullscreen, nativeFullscreen])

  // Keyboard shortcuts (Space = play/pause, Left/Right = step nav, F = fullscreen)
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
      } else if (e.code === 'KeyF' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault()
        void toggleFullscreen()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [hasStarted, togglePlay, goStep, toggleFullscreen])

  // Active caption line
  const activeCaption = useMemo(() => {
    return (
      frame.activeStep.captions.find((c) => currentSec >= c.startSec && currentSec <= c.endSec) ||
      null
    )
  }, [frame.activeStep, currentSec])

  // Active cast bar state (single or multiple sequential castBars)
  const activeCast = useMemo(() => {
    const list = frame.activeStep.castBars?.length
      ? frame.activeStep.castBars
      : frame.activeStep.castBar
        ? [frame.activeStep.castBar]
        : []
    const cb = list.find((item) => frame.u >= item.startU && frame.u <= item.endU)
    if (!cb) return null
    const progress = clamp((frame.u - cb.startU) / Math.max(0.05, cb.endU - cb.startU), 0, 1)
    const remaining = Math.max(0, cb.durationSec * (1 - progress))
    return { ...cb, progress, remaining }
  }, [frame.activeStep, frame.u])

  // Active contextual boss/ghost health bar (appears only during threshold steps)
  const activeHealthBar = useMemo(() => {
    const hb = frame.activeStep.healthBars?.find((item) => frame.u >= item.startU && frame.u <= item.endU)
    if (!hb) return null
    const t = clamp((frame.u - hb.startU) / Math.max(0.05, hb.endU - hb.startU), 0, 1)
    const pct = clamp(Math.round(lerp(hb.startPct, hb.endPct, smoothstep(t))), 0, 100)
    return { ...hb, pct }
  }, [frame.activeStep, frame.u])

  // Step title banner (fades cleanly at start of step before motion)
  const activeBannerOpacity = useMemo(() => {
    if (!frame.activeStep.stepBannerTitle || frame.u > 0.14) return 0
    if (frame.u < 0.025) return clamp(frame.u / 0.025, 0, 1)
    if (frame.u > 0.1) return clamp((0.14 - frame.u) / 0.04, 0, 1)
    return 1
  }, [frame.activeStep.stepBannerTitle, frame.u])

  const vbW = 160 / frame.camera.zoom
  const vbH = 90 / frame.camera.zoom
  const vbX = clamp(frame.camera.x * 1.6 - vbW / 2, 0, Math.max(0, 160 - vbW))
  const vbY = clamp(frame.camera.y * 0.9 - vbH / 2, 0, Math.max(0, 90 - vbH))
  const dynamicViewBox = `${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`
  const tokenScale = guide.tokenScale ?? 0.88

  // Scrubber click seek
  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return
    const rect = timelineRef.current.getBoundingClientRect()
    const pct = clamp((e.clientX - rect.left) / rect.width, 0, 1)
    seekTo(pct * guide.totalDurationSec, isPlaying)
  }

  return (
    <div
      ref={playerRootRef}
      className={cn(
        isFullscreen
          ? 'flex h-screen w-screen flex-col overflow-hidden bg-[#040a12] p-3 sm:p-4'
          : 'space-y-3',
        fallbackFullscreen && 'fixed inset-0 z-[100]',
      )}
    >
      <audio
        ref={audioRef}
        src={guide.audioUrl}
        preload="metadata"
        onError={() => setAudioFailed(true)}
        onEnded={() => setIsPlaying(false)}
      />

      <div
        className={cn(
          'grid grid-cols-1 gap-4 lg:items-stretch',
          isFullscreen
            ? 'min-h-0 w-full flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(340px,min(26vw,540px))]'
            : 'lg:grid-cols-[minmax(0,1.65fr)_minmax(310px,1fr)]',
        )}
      >
        {/* LEFT COLUMN: HEADER + 2D STAGE + DEDICATED SUBTITLE STRIP + TRANSPORT BAR */}
        <div
          className={cn(
            'flex flex-col overflow-hidden rounded-xl border border-gold/30 bg-[#050d17] shadow-[0_24px_70px_-28px_rgba(245,158,11,0.28)]',
            isFullscreen && 'h-full min-h-0',
          )}
        >
          {/* Header Metadata + Active Step Bar (outside fight arena) */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-[#071422]/95 px-3 py-1.5">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <Badge className="border-gold/45 bg-gold/15 px-1.5 py-0.5 text-[10px] font-bold text-gold">
                <Sparkles className="size-2.5" />
                2D Sesli Demo
              </Badge>
              <span className="text-[11px] font-bold text-gold">
                Adım {frame.activeStep.index}/{guide.steps.length}
              </span>
              <span className="truncate text-xs font-semibold text-foreground">{frame.activeStep.title}</span>
              <span className="hidden truncate text-[11px] text-silver/80 sm:inline">
                · {frame.activeStep.shortSubtitle}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {rosterCount ? (
                <span className="text-[10px] text-neon/90">
                  {rosterLabel || 'Kadro'} ({rosterCount})
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                title={isFullscreen ? 'Tam Ekrandan Çık (Esc)' : 'Tam Ekran İzle (F)'}
                className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-[#0b1b2d] px-2 py-0.5 text-[10px] font-semibold text-silver transition hover:border-gold/50 hover:text-gold"
              >
                {isFullscreen ? <Minimize2 className="size-3" /> : <Maximize2 className="size-3" />}
                {isFullscreen ? 'Küçült' : 'Tam Ekran'}
              </button>
            </div>
          </div>

          {/* 16:9 2D Arena Canvas (fills available viewport seamlessly in 4K/Fullscreen) */}
          <div
            className={cn(
              isFullscreen ? 'flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#040a11]' : 'w-full',
            )}
            style={isFullscreen ? { containerType: 'size' } : undefined}
          >
            <div
              className={cn(
                'relative overflow-hidden bg-[#040a11] select-none',
                !isFullscreen && 'aspect-[16/9] w-full',
              )}
              style={
                isFullscreen
                  ? {
                      width: 'min(100cqw, calc(100cqh * 16 / 9))',
                      height: 'min(100cqh, calc(100cqw * 9 / 16))',
                    }
                  : undefined
              }
            >
            {/* SVG 160x90 Zoomable Unified Choreography Stage */}
            <svg viewBox={dynamicViewBox} className="pointer-events-none block h-full w-full">
              <defs>
                <filter id="narratedGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="1.1" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                {(['gold', 'blue', 'emerald', 'danger', 'white'] as const).map((toneKey) => (
                  <marker
                    key={toneKey}
                    id={`narrated-arrow-${toneKey}`}
                    viewBox="0 0 10 10"
                    refX="7.5"
                    refY="5"
                    markerWidth="4.2"
                    markerHeight="4.2"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.4 L 9.2 5 L 0 8.6 L 2.2 5 Z" fill={ARROW_TONE[toneKey]} />
                  </marker>
                ))}
              </defs>

              <image
                href={guide.arenaImage}
                x="0"
                y="0"
                width="160"
                height="90"
                preserveAspectRatio="xMidYMid slice"
              />

              {/* Dynamic Zones (Isolated temporally via startU / endU when present) */}
              {frame.zones.map((z) => {
                if (z.startU !== undefined && frame.u < z.startU) return null
                if (z.endU !== undefined && frame.u > z.endU) return null
                const cx = z.x * 1.6
                const cy = z.y * 0.9
                const st = ZONE_STYLE[z.tone]
                let fade = 1
                if (z.startU !== undefined && z.endU !== undefined) {
                  fade =
                    clamp((frame.u - z.startU) / 0.04, 0, 1) *
                    clamp((z.endU - frame.u) / 0.04, 0, 1)
                }
                const op = (z.opacity ?? 1) * fade
                if (op <= 0.01) return null
                if (z.kind === 'cone') {
                  const len = z.length ?? 20
                  const d = buildConePath(cx, cy, len, z.angleDeg ?? 0, z.spreadDeg ?? 65)
                  return (
                    <g key={z.id} opacity={op}>
                      <path
                        d={d}
                        fill={st.fill}
                        stroke={st.stroke}
                        strokeWidth={z.strokeWidth ?? 0.42}
                        strokeDasharray={z.dashed ? '1.6 1.1' : undefined}
                      />
                      {z.label && (
                        <text
                          x={cx + Math.cos(((z.angleDeg ?? 0) * Math.PI) / 180) * (len * 0.62)}
                          y={cy + Math.sin(((z.angleDeg ?? 0) * Math.PI) / 180) * (len * 0.62)}
                          fill={st.text}
                          fontSize="2.1"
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
                      fillOpacity={z.fillOpacity ?? 1}
                      stroke={st.stroke}
                      strokeWidth={z.strokeWidth ?? (z.kind === 'ring' ? 0.52 : 0.36)}
                      strokeDasharray={z.dashed ? '1.8 1.2' : undefined}
                    />
                    {z.label && (
                      <text
                        x={cx}
                        y={cy - r - 1.2}
                        fill={st.text}
                        fontSize="2.0"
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

              {/* Transient Directional Callout Arrows */}
              {(frame.activeStep.arrows || []).map((arr, idx) => {
                if (frame.u < arr.startU || frame.u > arr.endU) return null
                const fade =
                  clamp((frame.u - arr.startU) / 0.035, 0, 1) *
                  clamp((arr.endU - frame.u) / 0.035, 0, 1)
                if (fade <= 0.02) return null
                const x1 = arr.fromX * 1.6
                const y1 = arr.fromY * 0.9
                const x2 = arr.toX * 1.6
                const y2 = arr.toY * 0.9
                const stroke = ARROW_TONE[arr.tone]
                return (
                  <g key={`arrow-${idx}`} opacity={fade}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={stroke}
                      strokeWidth={arr.strokeWidth ?? 0.58}
                      strokeDasharray={arr.dashed !== false ? '1.7 0.95' : undefined}
                      markerEnd={`url(#narrated-arrow-${arr.tone})`}
                    />
                    {arr.label && (
                      <text
                        x={(x1 + x2) / 2}
                        y={(y1 + y2) / 2 - 1.7}
                        fill={stroke}
                        fontSize="2.05"
                        fontWeight="800"
                        textAnchor="middle"
                        stroke="#040b14"
                        strokeWidth="0.46"
                        paintOrder="stroke"
                      >
                        {arr.label}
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
                  const angle = a.facingDeg ?? 0
                  const dir = polarPoint(0, 0, 5.2, angle)
                  return (
                    <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                      {/* Subtle facing aura + directional chevron */}
                      <circle r={4.3} fill="rgba(16, 185, 129, 0.1)" stroke="#fbbf24" strokeWidth={0.4} strokeDasharray="1.4 0.8" />
                      <polygon
                        points={`${dir.x.toFixed(2)},${dir.y.toFixed(2)} ${(dir.x * 0.68 - dir.y * 0.22).toFixed(2)},${(dir.y * 0.68 + dir.x * 0.22).toFixed(2)} ${(dir.x * 0.68 + dir.y * 0.22).toFixed(2)},${(dir.y * 0.68 - dir.x * 0.22).toFixed(2)}`}
                        fill="#fbbf24"
                      />
                      <g transform={`rotate(${angle.toFixed(1)})`}>
                        {a.bossVariant === 'keeper-stag' ? (
                          <>
                            <ellipse cx={-0.95} cy={0} rx={2.55} ry={1.65} fill="#7c4620" stroke="#c07d4b" strokeWidth={0.34} />
                            <ellipse cx={-1.25} cy={0} rx={1.3} ry={0.75} fill="#9c5d30" opacity={0.75} />
                            <path d="M -3.4 0 L -4.15 -0.35 L -4.15 0.35 Z" fill="#a87042" />
                            <ellipse cx={0.95} cy={0} rx={1.55} ry={2.15} fill="#14532d" stroke="#34d399" strokeWidth={0.36} />
                            <path d="M 0.2 -1.85 Q 1.4 -1.4 1.65 0 Q 1.4 1.4 0.2 1.85 Z" fill="#15803d" />
                            <line x1={-0.8} y1={2.15} x2={3.75} y2={-2.2} stroke="#b47b38" strokeWidth={0.42} strokeLinecap="round" />
                            <circle cx={3.85} cy={-2.3} r={0.62} fill="#4ade80" stroke="#dcfce7" strokeWidth={0.22} />
                            <path
                              d="M 1.4 -0.75 C 1.85 -1.6 1.2 -2.45 1.85 -2.95 M 1.55 -1.9 L 2.45 -2.25 M 1.4 0.75 C 1.85 1.6 1.2 2.45 1.85 2.95 M 1.55 1.9 L 2.45 2.25"
                              fill="none"
                              stroke="#fde68a"
                              strokeWidth={0.38}
                              strokeLinecap="round"
                            />
                            <circle cx={1.65} cy={0} r={0.98} fill="#d6b88d" stroke="#451a03" strokeWidth={0.28} />
                            <circle cx={1.85} cy={0} r={0.42} fill="#86efac" opacity={0.85} />
                          </>
                        ) : a.bossVariant === 'ancient-treant' ? (
                          <>
                            <ellipse cx={0} cy={0} rx={2.45} ry={3.25} fill="#4a3b2a" stroke="#84cc16" strokeWidth={0.36} />
                            <rect x={-1.8} y={-3.5} width={1.8} height={1.4} rx={0.4} fill="#5c6b3c" stroke="#a3e635" strokeWidth={0.28} />
                            <rect x={-1.8} y={2.1} width={1.8} height={1.4} rx={0.4} fill="#5c6b3c" stroke="#a3e635" strokeWidth={0.28} />
                            <ellipse cx={1.7} cy={-2.55} rx={1.3} ry={0.75} fill="#6b563c" stroke="#d9f99d" strokeWidth={0.24} />
                            <ellipse cx={1.7} cy={2.55} rx={1.3} ry={0.75} fill="#6b563c" stroke="#d9f99d" strokeWidth={0.24} />
                            <circle cx={0.8} cy={0} r={1.25} fill="#365314" stroke="#a3e635" strokeWidth={0.3} />
                            <circle cx={1.55} cy={-0.45} r={0.28} fill="#bef264" />
                            <circle cx={1.55} cy={0.45} r={0.28} fill="#bef264" />
                          </>
                        ) : a.bossVariant === 'bog-giant' ? (
                          <>
                            <ellipse cx={0} cy={0} rx={2.5} ry={3.1} fill="#1f3a29" stroke="#4ade80" strokeWidth={0.36} />
                            <path d="M -1.5 -2.2 L 0.6 -0.8 L -0.9 1.6 L 1.2 2.1" fill="none" stroke="#4ade80" strokeWidth={0.36} />
                            <circle cx={-0.8} cy={-2.4} r={0.95} fill="#2f523a" stroke="#86efac" strokeWidth={0.25} />
                            <circle cx={-0.8} cy={2.4} r={0.95} fill="#2f523a" stroke="#86efac" strokeWidth={0.25} />
                            <circle cx={1.1} cy={0} r={1.15} fill="#14532d" stroke="#86efac" strokeWidth={0.28} />
                            <circle cx={1.75} cy={0} r={0.36} fill="#bbf7d0" />
                          </>
                        ) : a.bossVariant === 'sea-serpent' ? (
                          <>
                            <path d="M -3.8 -0.6 Q -2.2 1.6 -0.8 -0.8 Q 0.6 -2.2 1.9 0.2" fill="none" stroke="#1e5f58" strokeWidth={2.0} strokeLinecap="round" />
                            <path d="M -3.6 -0.5 Q -2.0 1.4 -0.7 -0.7 Q 0.6 -1.9 1.8 0.2" fill="none" stroke="#5eead4" strokeWidth={0.35} strokeLinecap="round" />
                            <path d="M -2.5 0.2 L -1.2 -0.6 L 0.2 -0.8 L 1.2 -0.2" fill="none" stroke="#b91c1c" strokeWidth={0.55} strokeLinecap="round" />
                            <polygon points="1.4,-1.25 3.6,0 1.4,1.25" fill="#134e4a" stroke="#5eead4" strokeWidth={0.34} />
                            <circle cx={2.45} cy={-0.45} r={0.26} fill="#38bdf8" />
                            <circle cx={2.45} cy={0.45} r={0.26} fill="#38bdf8" />
                          </>
                        ) : a.bossVariant === 'banshee' ? (
                          <>
                            <path d="M -3.4 -1.6 Q -0.6 -2.5 1.8 -1.4 L 2.2 1.4 Q -0.6 2.5 -3.4 1.6 Q -2.1 0 -3.4 -1.6 Z" fill="#164e63" stroke="#67e8f9" strokeWidth={0.36} />
                            <line x1={0.8} y1={-1.5} x2={2.7} y2={-2.3} stroke="#a5f3fc" strokeWidth={0.42} strokeLinecap="round" />
                            <line x1={0.8} y1={1.5} x2={2.7} y2={2.3} stroke="#a5f3fc" strokeWidth={0.42} strokeLinecap="round" />
                            <circle cx={1.1} cy={0} r={1.05} fill="#cffafe" stroke="#22d3ee" strokeWidth={0.32} />
                            <circle cx={1.55} cy={-0.35} r={0.24} fill="#06b6d4" />
                            <circle cx={1.55} cy={0.35} r={0.24} fill="#06b6d4" />
                          </>
                        ) : a.bossVariant === 'demon-elf' ? (
                          <>
                            <ellipse cx={0} cy={0} rx={1.6} ry={2.4} fill="#3b0764" stroke="#c084fc" strokeWidth={0.36} />
                            <path d="M 1.2 -2.6 Q 3.1 -1.5 2.4 0.3" fill="none" stroke="#a3e635" strokeWidth={0.46} strokeLinecap="round" />
                            <path d="M 1.2 2.6 Q 3.1 1.5 2.4 -0.3" fill="none" stroke="#a3e635" strokeWidth={0.46} strokeLinecap="round" />
                            <circle cx={0.65} cy={0} r={1.0} fill="#581c87" stroke="#e9d5ff" strokeWidth={0.3} />
                            <circle cx={1.1} cy={-0.35} r={0.24} fill="#bef264" />
                            <circle cx={1.1} cy={0.35} r={0.24} fill="#bef264" />
                          </>
                        ) : a.bossVariant === 'archer-elf' ? (
                          <>
                            <ellipse cx={0} cy={0} rx={1.45} ry={2.15} fill="#1e1b4b" stroke="#818cf8" strokeWidth={0.34} />
                            <path d="M 1.35 -2.4 Q 2.9 0 1.35 2.4" fill="none" stroke="#fbbf24" strokeWidth={0.42} strokeLinecap="round" />
                            <line x1={0.9} y1={0} x2={3.2} y2={0} stroke="#e0e7ff" strokeWidth={0.34} />
                            <circle cx={0.45} cy={0} r={0.95} fill="#312e81" stroke="#c7d2fe" strokeWidth={0.3} />
                          </>
                        ) : a.bossVariant === 'hippogryph' ? (
                          <>
                            <path d="M -0.5 -0.8 Q -2.2 -3.7 1.4 -3.2 Q 1.6 -1.5 0.9 -0.5 Z" fill="#4338ca" stroke="#a5b4fc" strokeWidth={0.32} />
                            <path d="M -0.5 0.8 Q -2.2 3.7 1.4 3.2 Q 1.6 1.5 0.9 0.5 Z" fill="#4338ca" stroke="#a5b4fc" strokeWidth={0.32} />
                            <ellipse cx={-0.5} cy={0} rx={2.5} ry={1.15} fill="#312e81" stroke="#818cf8" strokeWidth={0.34} />
                            <polygon points="1.8,-0.65 3.4,0 1.8,0.65" fill="#fde047" />
                          </>
                        ) : a.bossVariant === 'moon-priestess' ? (
                          <>
                            <ellipse cx={0} cy={0} rx={1.55} ry={2.2} fill="#1e3a8a" stroke="#93c5fd" strokeWidth={0.36} />
                            <circle cx={0} cy={0} r={2.85} fill="none" stroke="#c084fc" strokeWidth={0.28} strokeDasharray="1.1 0.9" />
                            <line x1={-0.5} y1={2.0} x2={3.4} y2={-2.0} stroke="#e2e8f0" strokeWidth={0.38} strokeLinecap="round" />
                            <circle cx={3.5} cy={-2.1} r={0.55} fill="#60a5fa" stroke="#eff6ff" strokeWidth={0.2} />
                            <circle cx={0.6} cy={0} r={0.98} fill="#e2e8f0" stroke="#38bdf8" strokeWidth={0.3} />
                          </>
                        ) : a.bossVariant === 'elder-druid' ? (
                          <>
                            <ellipse cx={0} cy={0} rx={1.6} ry={2.2} fill="#3b0764" stroke="#34d399" strokeWidth={0.36} />
                            <line x1={-0.4} y1={2.1} x2={3.3} y2={-1.9} stroke="#92400e" strokeWidth={0.4} strokeLinecap="round" />
                            <circle cx={3.4} cy={-2.0} r={0.55} fill="#38bdf8" stroke="#bae6fd" strokeWidth={0.2} />
                            <path d="M 1.0 -0.8 C 1.5 -1.6 1.0 -2.4 1.6 -2.6 M 1.0 0.8 C 1.5 1.6 1.0 2.4 1.6 2.6" fill="none" stroke="#e2e8f0" strokeWidth={0.32} />
                            <circle cx={0.7} cy={0} r={0.98} fill="#7e22ce" stroke="#d8b4fe" strokeWidth={0.3} />
                          </>
                        ) : a.bossVariant === 'dragon' ? (
                          <>
                            <path d="M -0.4 -1.0 L -2.9 -4.5 L 1.4 -2.9 L 1.6 -0.8 Z" fill="#065f46" stroke="#34d399" strokeWidth={0.34} />
                            <path d="M -0.4 1.0 L -2.9 4.5 L 1.4 2.9 L 1.6 0.8 Z" fill="#065f46" stroke="#34d399" strokeWidth={0.34} />
                            <path d="M -4.2 0 L -1.5 0" stroke="#047857" strokeWidth={1.1} strokeLinecap="round" />
                            <ellipse cx={0.3} cy={0} rx={2.4} ry={1.25} fill="#064e3b" stroke="#6ee7b7" strokeWidth={0.34} />
                            <polygon points="2.2,-1.0 4.3,0 2.2,1.0" fill="#10b981" stroke="#d1fae5" strokeWidth={0.28} />
                          </>
                        ) : a.bossVariant === 'wild-king' ? (
                          <>
                            <ellipse cx={0} cy={0} rx={2.15} ry={2.75} fill="#14532d" stroke="#a855f7" strokeWidth={0.4} />
                            <polygon points="1.3,-2.1 2.7,-2.9 2.0,-1.1" fill="#c084fc" />
                            <polygon points="1.3,2.1 2.7,2.9 2.0,1.1" fill="#c084fc" />
                            <circle cx={0.85} cy={0} r={1.18} fill="#e2e8f0" stroke="#4ade80" strokeWidth={0.32} />
                            <circle cx={1.35} cy={-0.35} r={0.25} fill="#34d399" />
                            <circle cx={1.35} cy={0.35} r={0.25} fill="#34d399" />
                          </>
                        ) : a.bossVariant === 'yeti' ? (
                          <>
                            <ellipse cx={-0.2} cy={0} rx={2.35} ry={2.95} fill="#cbd5e1" stroke="#38bdf8" strokeWidth={0.36} />
                            <ellipse cx={-0.6} cy={-2.6} rx={1.1} ry={0.8} fill="#94a3b8" stroke="#bae6fd" strokeWidth={0.24} />
                            <ellipse cx={-0.6} cy={2.6} rx={1.1} ry={0.8} fill="#94a3b8" stroke="#bae6fd" strokeWidth={0.24} />
                            <circle cx={1.25} cy={0} r={1.15} fill="#e2e8f0" stroke="#0284c7" strokeWidth={0.3} />
                            <path d="M 1.4 -0.85 L 2.7 -1.75 M 1.4 0.85 L 2.7 1.75" stroke="#475569" strokeWidth={0.38} strokeLinecap="round" />
                            <circle cx={1.75} cy={-0.35} r={0.24} fill="#0ea5e9" />
                            <circle cx={1.75} cy={0.35} r={0.24} fill="#0ea5e9" />
                          </>
                        ) : a.bossVariant === 'spider' ? (
                          <>
                            <g stroke="#d8b4fe" strokeWidth={0.32} fill="none" strokeLinecap="round">
                              <path d="M 0 -0.9 L -1.8 -3.0 L -3.1 -2.6 M 0 -0.7 L -0.4 -3.2 L 1.2 -3.3 M 0.4 -0.6 L 1.9 -2.5 L 3.1 -1.8 M 0.6 -0.4 L 2.3 -1.2 L 3.4 -0.5" />
                              <path d="M 0 0.9 L -1.8 3.0 L -3.1 2.6 M 0 0.7 L -0.4 3.2 L 1.2 3.3 M 0.4 0.6 L 1.9 2.5 L 3.1 1.8 M 0.6 0.4 L 2.3 1.2 L 3.4 0.5" />
                            </g>
                            <ellipse cx={-1.35} cy={0} rx={1.9} ry={1.55} fill="#2e1065" stroke="#a855f7" strokeWidth={0.32} />
                            <circle cx={0.95} cy={0} r={1.05} fill="#3b0764" stroke="#c084fc" strokeWidth={0.3} />
                            <circle cx={1.55} cy={-0.32} r={0.22} fill="#84cc16" />
                            <circle cx={1.55} cy={0.32} r={0.22} fill="#84cc16" />
                          </>
                        ) : a.bossVariant === 'crystal-golem' ? (
                          <>
                            <polygon points="-2.4,-2.1 0.5,-3.2 2.4,-1.2 2.4,1.2 0.5,3.2 -2.4,2.1 -3.0,0" fill="#4c1d95" stroke="#e879f9" strokeWidth={0.36} />
                            <polygon points="-0.8,-1.6 1.2,-0.8 1.2,0.8 -0.8,1.6 -1.4,0" fill="#c084fc" opacity={0.85} />
                            <circle cx={1.3} cy={-0.45} r={0.26} fill="#f0abfc" />
                            <circle cx={1.3} cy={0.45} r={0.26} fill="#f0abfc" />
                          </>
                        ) : a.bossVariant === 'water-well' ? (
                          <>
                            <circle r={3.5} fill="#0c4a6e" stroke="#67e8f9" strokeWidth={0.42} />
                            <circle r={2.3} fill="#0284c7" stroke="#bae6fd" strokeWidth={0.3} opacity={0.9} />
                            <circle r={1.0} fill="#e0f2fe" opacity={0.92} />
                          </>
                        ) : (
                          <>
                            <circle r={3.5} fill="#143326" stroke="#34d399" strokeWidth={0.55} />
                            <circle r={1.35} fill="#34d399" opacity={0.85} />
                          </>
                        )}
                      </g>
                      <text
                        y={6.25}
                        fill="#fde68a"
                        fontSize="2.1"
                        fontWeight="800"
                        textAnchor="middle"
                        stroke="#040b14"
                        strokeWidth="0.4"
                        paintOrder="stroke"
                      >
                        {a.label || 'Boss'}
                      </text>
                    </g>
                  )
                }

                if (a.role === 'add') {
                  if (a.bossVariant === 'banshee') {
                    return (
                      <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                        <circle r={3.1} fill="rgba(56, 189, 248, 0.14)" stroke="#67e8f9" strokeWidth={0.34} strokeDasharray="1.2 0.7" />
                        <path
                          d="M -2.5 -1.1 Q -0.4 -1.9 1.3 -1.0 L 1.6 1.0 Q -0.4 1.9 -2.5 1.1 Q -1.5 0 -2.5 -1.1 Z"
                          fill="#164e63"
                          stroke="#67e8f9"
                          strokeWidth={0.32}
                        />
                        <circle cx={0.85} cy={0} r={0.85} fill="#cffafe" stroke="#22d3ee" strokeWidth={0.28} />
                        {a.label && (
                          <text
                            y={4.7}
                            fill="#bae6fd"
                            fontSize="1.85"
                            fontWeight="800"
                            textAnchor="middle"
                            stroke="#040b14"
                            strokeWidth="0.38"
                            paintOrder="stroke"
                          >
                            {a.label}
                          </text>
                        )}
                      </g>
                    )
                  }
                  if (a.bossVariant === 'spider') {
                    return (
                      <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                        <circle r={2.8} fill="rgba(168, 85, 247, 0.16)" stroke="#c084fc" strokeWidth={0.3} strokeDasharray="1.0 0.7" />
                        <g stroke="#d8b4fe" strokeWidth={0.28} fill="none" strokeLinecap="round">
                          <path d="M 0 -0.6 L -1.4 -2.2 M 0.3 -0.5 L 1.6 -1.9 M -0.2 -0.6 L -2.1 -1.2 M 0 0.6 L -1.4 2.2 M 0.3 0.5 L 1.6 1.9 M -0.2 0.6 L -2.1 1.2" />
                        </g>
                        <ellipse cx={-0.8} cy={0} rx={1.25} ry={1.0} fill="#3b0764" stroke="#c084fc" strokeWidth={0.26} />
                        <circle cx={0.65} cy={0} r={0.72} fill="#581c87" stroke="#e9d5ff" strokeWidth={0.24} />
                        {a.label && (
                          <text y={4.2} fill="#e9d5ff" fontSize="1.75" fontWeight="800" textAnchor="middle" stroke="#040b14" strokeWidth="0.36" paintOrder="stroke">
                            {a.label}
                          </text>
                        )}
                      </g>
                    )
                  }
                  if (a.bossVariant === 'demon-elf') {
                    return (
                      <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                        <circle r={3.0} fill="rgba(192, 132, 252, 0.15)" stroke="#c084fc" strokeWidth={0.32} strokeDasharray="1.2 0.7" />
                        <ellipse cx={0} cy={0} rx={1.25} ry={1.9} fill="#3b0764" stroke="#e879f9" strokeWidth={0.3} />
                        <circle cx={0.5} cy={0} r={0.8} fill="#581c87" stroke="#f5d0fe" strokeWidth={0.26} />
                        {a.label && (
                          <text y={4.4} fill="#f5d0fe" fontSize="1.75" fontWeight="800" textAnchor="middle" stroke="#040b14" strokeWidth="0.36" paintOrder="stroke">
                            {a.label}
                          </text>
                        )}
                      </g>
                    )
                  }
                  if (a.bossVariant === 'elder-druid') {
                    return (
                      <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                        <circle r={2.9} fill="rgba(52, 211, 153, 0.14)" stroke="#34d399" strokeWidth={0.32} strokeDasharray="1.2 0.7" />
                        <ellipse cx={0} cy={0} rx={1.25} ry={1.85} fill="#065f46" stroke="#6ee7b7" strokeWidth={0.3} />
                        <circle cx={0.55} cy={0} r={0.78} fill="#047857" stroke="#a7f3d0" strokeWidth={0.26} />
                        {a.label && (
                          <text y={4.3} fill="#a7f3d0" fontSize="1.75" fontWeight="800" textAnchor="middle" stroke="#040b14" strokeWidth="0.36" paintOrder="stroke">
                            {a.label}
                          </text>
                        )}
                      </g>
                    )
                  }
                  return (
                    <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                      <circle r={1.85} fill="#1a2e1a" stroke="#a3e635" strokeWidth={0.4} />
                      <circle r={0.68} fill="#bef264" />
                      {a.label && (
                        <text
                          y={3.7}
                          fill="#d9f99d"
                          fontSize="1.75"
                          fontWeight="700"
                          textAnchor="middle"
                          stroke="#040b14"
                          strokeWidth="0.35"
                          paintOrder="stroke"
                        >
                          {a.label}
                        </text>
                      )}
                    </g>
                  )
                }

                const isTank = a.role === 'mt' || a.role === 'ot'
                // Player role colors (tanks rendered as brown shield icons without numbers)
                const roleColor = isTank
                  ? { fill: '#8b4e1e', stroke: '#e7b980' }
                  : a.role === 'melee'
                    ? { fill: '#b91c1c', stroke: '#fca5a5' }
                    : a.role === 'healer'
                      ? { fill: '#047857', stroke: '#6ee7b7' }
                      : { fill: '#6d28d9', stroke: '#c4b5fd' }

                const r = (isTank ? 1.85 : 1.48) * tokenScale

                return (
                  <g key={a.id} transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(3)})`} opacity={op}>
                    {/* Status & Mechanic Glow Halos */}
                    {a.glowing === 'blue' && (
                      <circle
                        r={r + 1.05}
                        fill="rgba(56, 189, 248, 0.28)"
                        stroke="#38bdf8"
                        strokeWidth={0.44}
                        filter="url(#narratedGlow)"
                      />
                    )}
                    {a.glowing === 'gold' && (
                      <circle r={r + 0.95} fill="rgba(251, 191, 36, 0.28)" stroke="#fbbf24" strokeWidth={0.42} />
                    )}
                    {a.glowing === 'crimson' && (
                      <circle r={r + 1.0} fill="rgba(244, 63, 94, 0.3)" stroke="#fb7185" strokeWidth={0.46} />
                    )}
                    {a.glowing === 'emerald' && (
                      <circle r={r + 0.95} fill="rgba(16, 185, 129, 0.28)" stroke="#34d399" strokeWidth={0.44} />
                    )}

                    {/* Stun Halo */}
                    {a.stunned && (
                      <>
                        <circle
                          r={r + 0.85}
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth={0.42}
                          strokeDasharray="0.75 0.5"
                        />
                        <text
                          y={r + 2.1}
                          fill="#fde68a"
                          fontSize="1.35"
                          fontWeight="800"
                          textAnchor="middle"
                          stroke="#040b14"
                          strokeWidth="0.32"
                          paintOrder="stroke"
                        >
                          Stun
                        </text>
                      </>
                    )}

                    {/* Spiky Green Entangling Roots Ring */}
                    {a.rooted && (
                      <circle
                        r={r + 0.85}
                        fill="none"
                        stroke="#4ade80"
                        strokeWidth={0.5}
                        strokeDasharray="0.9 0.55"
                      />
                    )}

                    {/* Role Token */}
                    {isTank ? (
                      <g transform={`scale(${tokenScale.toFixed(3)})`}>
                        <path
                          d="M 0 -2.15 L 1.75 -1.35 L 1.6 0.35 C 1.45 1.38 0.65 1.98 0 2.28 C -0.65 1.98 -1.45 1.38 -1.6 0.35 L -1.75 -1.35 Z"
                          fill={a.glowing === 'blue' ? '#0284c7' : roleColor.fill}
                          stroke={a.glowing === 'blue' ? '#bae6fd' : roleColor.stroke}
                          strokeWidth={0.44}
                        />
                        <path
                          d="M 0 -1.55 L 0 1.62 M -0.95 -0.45 L 0.95 -0.45"
                          stroke={a.glowing === 'blue' ? '#e0f2fe' : '#f5d0a9'}
                          strokeWidth={0.32}
                          strokeLinecap="round"
                        />
                      </g>
                    ) : (
                      <>
                        <circle
                          r={r}
                          fill={a.glowing === 'blue' ? '#0284c7' : roleColor.fill}
                          stroke={a.glowing === 'blue' ? '#bae6fd' : roleColor.stroke}
                          strokeWidth={0.38}
                        />
                        {a.role === 'healer' && (
                          <path
                            d={`M ${(-0.75 * tokenScale).toFixed(2)} 0 L ${(0.75 * tokenScale).toFixed(2)} 0 M 0 ${(-0.75 * tokenScale).toFixed(2)} L 0 ${(0.75 * tokenScale).toFixed(2)}`}
                            stroke="#ecfdf5"
                            strokeWidth={0.42 * tokenScale}
                            strokeLinecap="round"
                          />
                        )}
                        {a.role === 'melee' && (
                          <path
                            d={`M ${(-0.6 * tokenScale).toFixed(2)} ${(0.6 * tokenScale).toFixed(2)} L ${(0.6 * tokenScale).toFixed(2)} ${(-0.6 * tokenScale).toFixed(2)} M ${(-0.22 * tokenScale).toFixed(2)} ${(0.22 * tokenScale).toFixed(2)} L ${(0.22 * tokenScale).toFixed(2)} ${(0.65 * tokenScale).toFixed(2)}`}
                            stroke="#fef2f2"
                            strokeWidth={0.38 * tokenScale}
                            strokeLinecap="round"
                          />
                        )}
                        {a.role === 'ranged' && (
                          <polygon
                            points={`0,${(-0.72 * tokenScale).toFixed(2)} ${(0.64 * tokenScale).toFixed(2)},0 0,${(0.72 * tokenScale).toFixed(2)} ${(-0.64 * tokenScale).toFixed(2)},0`}
                            fill="#f5f3ff"
                          />
                        )}
                      </>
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
                        : p.tone === 'purple'
                          ? '#d8b4fe'
                          : '#34d399'
                return (
                  <text
                    key={`pop-${idx}`}
                    x={px}
                    y={py}
                    fill={color}
                    opacity={1 - pt * 0.45}
                    fontSize="2.55"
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

            {/* CONTEXTUAL TOP-LEFT BOSS/GHOST HEALTH BAR */}
            {hasStarted && activeHealthBar && (
              <div className="pointer-events-none absolute top-1.5 left-1.5 z-10 w-44 rounded-md border border-border/80 bg-[#040c16]/94 p-1.5 sm:w-52">
                <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-foreground">
                  <span className="truncate">{activeHealthBar.title}</span>
                  <span className="ml-2 font-mono text-amber-300">%{activeHealthBar.pct}</span>
                </div>
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-900">
                  <div
                    className={cn('h-full rounded-full transition-none', HEALTH_BAR_FILL[activeHealthBar.tone])}
                    style={{ width: `${activeHealthBar.pct}%` }}
                  />
                  {activeHealthBar.thresholdPct !== undefined && (
                    <div
                      className="absolute inset-y-0 w-0.5 bg-amber-300 shadow-[0_0_6px_rgba(251,191,36,0.9)]"
                      style={{ left: `${activeHealthBar.thresholdPct}%` }}
                    />
                  )}
                </div>
                {activeHealthBar.thresholdLabel && (
                  <div className="mt-0.5 flex justify-between text-[9px] font-semibold text-amber-300/90">
                    <span>0%</span>
                    <span>{activeHealthBar.thresholdLabel}</span>
                    <span>100%</span>
                  </div>
                )}
              </div>
            )}

            {/* BRIEF STEP BANNER TITLE (fades out cleanly before animation starts) */}
            {hasStarted && activeBannerOpacity > 0.02 && frame.activeStep.stepBannerTitle && (
              <div
                className="pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-center"
                style={{ opacity: activeBannerOpacity }}
              >
                <div className="rounded-lg border border-gold/40 bg-[#040b15]/92 px-4 py-1 text-center shadow-lg">
                  <span className="font-display text-sm font-bold tracking-wide text-gold sm:text-base">
                    {frame.activeStep.stepBannerTitle}
                  </span>
                </div>
              </div>
            )}

            {/* FIGHT SUMMARY OVERLAY CHECKLIST */}
            {hasStarted && frame.activeStep.summaryItems && frame.activeStep.summaryItems.length > 0 && (
              <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center bg-[#040911]/96 px-5 py-4 sm:px-8">
                <div className="mb-2.5 flex items-center justify-between border-b border-border/70 pb-1.5">
                  <span className="font-display text-sm font-bold text-gold sm:text-base">
                    Savaş Özeti — {guide.bossName}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-300">Kazanma Kuralları</span>
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  {frame.activeStep.summaryItems.map((item, idx) => {
                    const revealed = frame.u >= item.revealU
                    return (
                      <div
                        key={idx}
                        className={cn(
                          'flex items-center gap-2.5 rounded-lg border px-2.5 py-1.5 transition-all duration-300',
                          revealed
                            ? 'translate-x-0 border-emerald-500/35 bg-emerald-950/35 opacity-100'
                            : 'translate-x-2 border-transparent bg-transparent opacity-15',
                        )}
                      >
                        <span
                          className={cn(
                            'flex size-5 shrink-0 items-center justify-center rounded border text-white',
                            revealed
                              ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                              : 'border-slate-700 bg-slate-900',
                          )}
                        >
                          <Check className="size-3.5 stroke-[3]" />
                        </span>
                        <span className="text-xs font-semibold text-foreground sm:text-sm">{item.text}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* COMPACT CORNER HUD: Fight Time & Slim Cast Bar */}
            <div className="pointer-events-none absolute top-1.5 right-1.5 flex flex-col items-end gap-1">
              <div className="rounded-md border border-border/70 bg-[#040c16]/90 px-2 py-0.5">
                <span className="mr-1 text-[9px] font-semibold text-muted-foreground uppercase">Süre</span>
                <span className="font-mono text-xs font-bold text-foreground">
                  {formatClock(frame.fightTimeSec)}
                </span>
              </div>

              {activeCast && (
                <div className="w-36 overflow-hidden rounded-md border border-border/75 bg-[#040c16]/94 p-1 sm:w-44">
                  <div className="mb-0.5 flex items-center justify-between text-[9px] font-bold text-foreground">
                    <span className="truncate">{activeCast.spellName}</span>
                    <span className="ml-1 font-mono text-amber-300">{activeCast.remaining.toFixed(1)}s</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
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

            {/* INITIAL PLAY OVERLAY */}
            {!hasStarted && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#040a13]/88 px-4 text-center">
                <div className="rounded-full border border-gold/45 bg-gold/10 px-3 py-1 text-[11px] font-bold tracking-wider text-gold uppercase">
                  WoWF Guides Tarzı · Türkçe Sesli 2D Demo
                </div>
                <h4 className="font-display text-lg font-bold text-foreground sm:text-2xl">{guide.bossName}</h4>
                <p className="max-w-md text-xs text-silver/90 sm:text-sm">
                  {guide.steps.length} adımlı zaman çizelgesi, Türkçe seslendirme, alt yazılı anlatım ve otomatik rol hareketleriyle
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
          </div>

          {/* DEDICATED SUBTITLE STRIP BELOW ARENA (Never obscures fight area) */}
          {showCaptions && (
            <div className="flex min-h-[46px] shrink-0 items-center justify-center border-t border-border/70 bg-[#030811] px-4 py-2 text-center">
              {activeCaption ? (
                <p
                  className={cn(
                    'leading-snug font-medium text-white',
                    isFullscreen ? 'max-w-4xl text-sm sm:text-base lg:text-lg' : 'max-w-2xl text-xs sm:text-sm',
                  )}
                >
                  {activeCaption.text}
                </p>
              ) : (
                <p className="text-[11px] text-muted-foreground/75">
                  {hasStarted ? '—' : 'Oynatıldığında Türkçe altyazı arena altında burada görünür'}
                </p>
              )}
            </div>
          )}

          {/* PLAYER CONTROLS BAR */}
          <div className="shrink-0 space-y-2 border-t border-border/80 bg-[#071422] px-3 py-2.5">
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
                <button
                  type="button"
                  onClick={() => void toggleFullscreen()}
                  title={isFullscreen ? 'Tam Ekrandan Çık (Esc)' : 'Tam Ekran (F)'}
                  className="rounded-lg border border-border bg-[#0b1b2d] p-1.5 text-silver transition hover:border-gold/40 hover:text-gold"
                >
                  {isFullscreen ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
                </button>
              </div>
            </div>

            {/* Compact Role Legend */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/50 pt-1.5 text-[10px] text-silver/85">
              <span className="inline-flex items-center gap-1">
                <svg viewBox="-2 -2.4 4 5" className="size-3 shrink-0">
                  <path
                    d="M 0 -2.1 L 1.7 -1.3 L 1.55 0.35 C 1.4 1.35 0.65 1.95 0 2.25 C -0.65 1.95 -1.4 1.35 -1.55 0.35 L -1.7 -1.3 Z"
                    fill="#8b4e1e"
                    stroke="#e7b980"
                    strokeWidth="0.45"
                  />
                </svg>
                Tank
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

        {/* RIGHT COLUMN: STEPS ACCORDION & FULL SCRIPT (Always matches left player height) */}
        <div className={cn('relative', isFullscreen ? 'h-full min-h-0' : 'min-h-[460px] lg:min-h-0')}>
          <div
            className={cn(
              'flex flex-col gap-3 rounded-xl border border-border bg-[#071422] p-3.5',
              isFullscreen ? 'h-full min-h-0' : 'h-full lg:absolute lg:inset-0',
            )}
          >
            <div className="shrink-0">
              <h5 className="font-display text-xs font-bold tracking-wider text-gold uppercase">
                Adımlar ({guide.steps.length})
              </h5>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Adıma tıklayarak atlayın · Ok tuşları ve Boşluk ile kontrol edin.
              </p>
            </div>

            <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1">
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
          <div className="shrink-0 rounded-xl border border-border/80 bg-[#091829]">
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
              className="inline-flex shrink-0 items-center justify-between rounded-lg border border-border/70 bg-[#0b1b2d]/60 px-3 py-1.5 text-[11px] text-muted-foreground transition hover:border-neon/40 hover:text-neon"
            >
              <span>Orijinal 3D Referans · WoWF Guides (EN)</span>
              <ExternalLink className="size-3" />
            </a>
          )}
          </div>
        </div>
      </div>
    </div>
  )
}
