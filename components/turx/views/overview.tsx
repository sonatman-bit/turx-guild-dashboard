'use client'

import { CalendarClock, CheckCircle2, Radio, Swords } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PHASES, RAID_DATE, RAIDS } from '@/lib/guild-data'
import type { StreamPlatform, StreamRadarCard } from '@/lib/account-links'
import { cn } from '@/lib/utils'
import type { TabId } from '../navigation'
import { useSiteCopy } from '../site-copy-provider'
import { Badge, GhostButton, Panel, PanelTitle } from '../ui'
import { HeroLanding } from '../hero-landing'
import { ProgressTracker } from '../progress-tracker-panel'

function useCountdown(target: string) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => {
      if (!document.hidden) setNow(Date.now())
    }, 1000)
    const onVis = () => {
      if (!document.hidden) setNow(Date.now())
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  if (now === null) return null
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    mins: Math.floor((diff / 60_000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  }
}

const pad = (n: number | undefined) => (n === undefined ? '--' : String(n).padStart(2, '0'))

function Roadmap() {
  const { copy } = useSiteCopy()
  const [selected, setSelected] = useState(0)
  const p = PHASES[selected]
  return (
    <Panel aria-labelledby="roadmap-title" className="flex h-full flex-col justify-between">
      <div>
        <PanelTitle icon={CalendarClock}>
          <span id="roadmap-title">{copy('overview.roadmap.title')}</span>
        </PanelTitle>
        <div className="overflow-x-auto pb-2">
          <ol className="relative flex min-w-[560px] justify-between">
            <span className="absolute top-4 right-6 left-6 h-px bg-gradient-to-r from-neon via-gold/60 to-border" aria-hidden />
            {PHASES.map((ph, i) => (
              <li key={ph.phase} className="relative flex flex-1 flex-col items-center">
                <button
                  onClick={() => setSelected(i)}
                  aria-pressed={selected === i}
                  className="flex cursor-pointer flex-col items-center gap-2 rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-neon"
                >
                  <span
                    className={cn(
                      'flex size-8 items-center justify-center rounded-full border-2 text-xs font-bold transition',
                      ph.status === 'next' ? 'border-neon bg-neon/20 text-neon shadow-[0_0_16px_#00f2fe]' : 'border-border bg-card text-muted-foreground',
                      selected === i && 'scale-110 border-gold text-gold',
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className={cn('text-xs font-semibold', selected === i ? 'text-gold' : 'text-silver')}>{ph.phase}</span>
                  <span className="text-[11px] text-muted-foreground">{ph.date}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-border bg-[#071422] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display font-bold text-gold">
            {p.phase}: {p.title}
          </p>
          <Badge className={p.status === 'next' ? 'border-neon/50 text-neon' : 'border-border text-muted-foreground'}>
            {p.status === 'next' ? 'Sıradaki' : 'Planlanan'}
          </Badge>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.items.map((it) => (
            <li key={it} className="rounded-md border border-border bg-card px-2.5 py-1 text-xs text-silver">
              {it}
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )
}

function NextRaid({
  onNavigate,
  canOpenRaidSignup,
}: {
  onNavigate: (t: TabId) => void
  canOpenRaidSignup?: boolean
}) {
  const { copy } = useSiteCopy()
  const c = useCountdown(RAID_DATE)
  return (
    <Panel className="flex h-full flex-col justify-between">
      <div>
        <PanelTitle icon={Swords}>{copy('overview.nextRaid.title')}</PanelTitle>
        <p className="font-display text-xl font-bold text-gold">{copy('overview.nextRaid.heading')}</p>
        <p className="text-sm text-muted-foreground">{copy('overview.nextRaid.dateLabel')}</p>
        <p className="mt-4 font-display text-3xl font-black text-neon tabular-nums text-glow-cyan">
          {c ? `${c.days}g ${pad(c.hours)}:${pad(c.mins)}:${pad(c.secs)}` : '--g --:--:--'}
        </p>
        <ul className="mt-4 flex flex-col gap-1.5 text-sm">
          {RAIDS.map((r) => (
            <li key={r.id} className="flex justify-between text-silver">
              <span>{r.name}</span>
              <span className="text-muted-foreground">{r.size}-Man</span>
            </li>
          ))}
        </ul>
      </div>
      {canOpenRaidSignup && (
        <GhostButton className="mt-6 w-full cursor-pointer" onClick={() => onNavigate('raid-signup')}>
          Raid Kaydına Git
        </GhostButton>
      )}
    </Panel>
  )
}

const PLATFORM_BADGE: Record<StreamPlatform, { label: string; className: string }> = {
  twitch: { label: 'Twitch', className: 'border-[#9146ff]/50 bg-[#9146ff]/15 text-[#c4a5ff]' },
  kick: { label: 'Kick', className: 'border-[#53fc18]/40 bg-[#53fc18]/10 text-[#9dff8a]' },
  youtube: { label: 'YouTube', className: 'border-red-500/40 bg-red-500/10 text-red-300' },
}

function StreamRadar() {
  const { copy } = useSiteCopy()
  const [channels, setChannels] = useState<StreamRadarCard[]>([])

  useEffect(() => {
    let cancelled = false
    const load = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      fetch('/api/streams')
        .then(async (response) => {
          const data = (await response.json().catch(() => ({}))) as { channels?: StreamRadarCard[]; live?: StreamRadarCard[] }
          if (cancelled) return
          if (Array.isArray(data.channels)) setChannels(data.channels)
          else if (Array.isArray(data.live)) setChannels(data.live)
        })
        .catch(() => {
          if (!cancelled) setChannels([])
        })
    }
    load()
    const timer = window.setInterval(load, 15 * 60_000)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [])

  return (
    <Panel className="flex h-full flex-col">
      <PanelTitle
        icon={Radio}
        action={
          <span className="flex gap-1">
            <Badge className={PLATFORM_BADGE.twitch.className}>Twitch</Badge>
            <Badge className={PLATFORM_BADGE.kick.className}>Kick</Badge>
            <Badge className={PLATFORM_BADGE.youtube.className}>YouTube</Badge>
          </span>
        }
      >
        {copy('overview.stream.title')}
      </PanelTitle>
      <ul className="flex flex-1 flex-col gap-2">
        {channels.length === 0 && (
          <li className="rounded-lg border border-border bg-[#071422] p-3 text-sm text-muted-foreground">
            {copy('overview.stream.empty')}
          </li>
        )}
        {channels.map((stream) =>
          stream.live ? (
            <li key={`${stream.platform}-${stream.username}-${stream.login}`} className="overflow-hidden rounded-lg border border-border bg-[#071422]">
              <a href={stream.url} target="_blank" rel="noopener noreferrer" className="block">
                {stream.thumbnailUrl ? (
                  <img
                    src={stream.thumbnailUrl}
                    alt={`${stream.streamer} yayın önizlemesi`}
                    className="h-36 w-full object-cover"
                  />
                ) : null}
              </a>
              <div className="flex items-center gap-3 p-3">
                <span className="relative flex size-2.5 shrink-0">
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    <span className="text-foreground">{stream.username}</span>
                    <span className="text-muted-foreground"> · </span>
                    <a href={stream.url} target="_blank" rel="noopener noreferrer" className="text-[#c4a5ff] hover:underline">
                      {stream.streamer}
                    </a>
                    <Badge className="ml-2 border-success/40 bg-success/15 text-success">Online</Badge>
                    <Badge className={cn('ml-1', PLATFORM_BADGE[stream.platform].className)}>{PLATFORM_BADGE[stream.platform].label}</Badge>
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{stream.title}</p>
                </div>
                <span className="text-xs text-silver tabular-nums">{stream.viewers.toLocaleString('tr-TR')} izleyici</span>
              </div>
            </li>
          ) : (
            <li
              key={`${stream.platform}-${stream.username}-${stream.login}`}
              className="flex items-center gap-2 rounded-md border border-border/60 bg-[#071422]/80 px-3 py-1.5 text-sm"
            >
              <span className="size-2 shrink-0 rounded-full bg-muted-foreground/50" />
              <span className="min-w-0 truncate">
                <span className="font-medium text-silver">{stream.username}</span>
                <span className="text-muted-foreground"> · </span>
                <a href={stream.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:underline">
                  {stream.platform === 'youtube' && !stream.login.startsWith('UC') ? `@${stream.login}` : stream.login}
                </a>
              </span>
              <Badge className="ml-auto shrink-0 border-border bg-transparent text-muted-foreground">Offline</Badge>
            </li>
          ),
        )}
      </ul>
    </Panel>
  )
}

export function OverviewView({
  onNavigate,
  canOpenRaidSignup = false,
}: {
  onNavigate: (t: TabId) => void
  canOpenRaidSignup?: boolean
}) {
  const { copy } = useSiteCopy()
  return (
    <div className="flex flex-col gap-6">
      <HeroLanding onNavigate={onNavigate} />
      <div className="grid items-stretch gap-6 xl:grid-cols-3">
        <div className="flex xl:col-span-2">
          <div className="w-full">
            <Roadmap />
          </div>
        </div>
        <div className="flex">
          <div className="w-full">
            <NextRaid onNavigate={onNavigate} canOpenRaidSignup={canOpenRaidSignup} />
          </div>
        </div>
      </div>
      <div className="grid items-stretch gap-6 xl:grid-cols-3">
        <div className="flex xl:col-span-2">
          <div className="w-full">
            <ProgressTracker />
          </div>
        </div>
        <div className="flex">
          <div className="w-full">
            <StreamRadar />
          </div>
        </div>
      </div>
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <CheckCircle2 className="size-3.5 text-success" /> {copy('overview.timezoneNote')}
      </p>
    </div>
  )
}
