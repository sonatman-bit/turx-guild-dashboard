import { NextResponse } from 'next/server'
import {
  discordLabel,
  emptyStatus,
  fetchDiscordWidgetData,
  isWowActivity,
  matchesGmIdentity,
  type GmStatusPayload,
  type PresenceState,
} from '@/lib/guild-presence'

export const dynamic = 'force-dynamic'

type WidgetMember = {
  username?: string
  status?: string
  activity?: { name?: string } | null
  game?: { name?: string } | null
}

function json(data: GmStatusPayload, status = 200, cacheControl = 'no-store') {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': cacheControl },
  })
}

function asPresence(value: string | undefined): PresenceState | null {
  if (value === 'online' || value === 'idle' || value === 'dnd' || value === 'offline') return value
  return null
}

function fromWidget(members: WidgetMember[]): GmStatusPayload {
  const found = members.find((member) => matchesGmIdentity(member.username))
  if (!found) {
    return {
      discord: 'offline',
      discordLabel: discordLabel('offline'),
      game: false,
      gameName: null,
      source: 'widget',
    }
  }
  const discord = asPresence(found.status) || 'online'
  const gameName = found.game?.name || found.activity?.name || null
  return {
    discord,
    discordLabel: discordLabel(discord),
    game: isWowActivity(gameName),
    gameName,
    source: 'widget',
  }
}

export async function GET() {
  try {
    const widget = await fetchDiscordWidgetData()
    if (Array.isArray(widget.members) && (widget.members.length > 0 || widget.presenceCount > 0)) {
      return json(
        fromWidget(widget.members),
        200,
        'public, max-age=120, s-maxage=300, stale-while-revalidate=600',
      )
    }

    return json(emptyStatus('none'), 200, 'no-store')
  } catch (err) {
    console.error('gm-status', err)
    return json(emptyStatus('none'), 200, 'no-store')
  }
}
