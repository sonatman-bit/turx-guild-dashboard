'use client'

import { Check, Copy, Search, Terminal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'
import { MACRO_CATEGORIES, RAID_MACROS, type MacroCategory } from '@/lib/raid-macros'
import { cn } from '@/lib/utils'
import { useToast } from './toast'
import { Badge, inputClass } from './ui'

export function MacroLibraryPanel() {
  const toast = useToast()
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | MacroCategory>('ALL')
  const [query, setQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const filteredMacros = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR')
    return RAID_MACROS.filter((m) => {
      if (selectedCategory !== 'ALL' && m.category !== selectedCategory) return false
      if (!q) return true
      return (
        m.title.toLocaleLowerCase('tr-TR').includes(q) ||
        m.description.toLocaleLowerCase('tr-TR').includes(q) ||
        m.roleBadge.toLocaleLowerCase('tr-TR').includes(q) ||
        m.code.toLowerCase().includes(q)
      )
    })
  }, [selectedCategory, query])

  const handleCopy = async (id: string, title: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedId(id)
      toast({
        title: 'Macro Kopyalandı!',
        description: `"${title}" panoya kopyalandı — oyun içi /m penceresine Ctrl+V yapabilirsiniz.`,
      })
      setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 2000)
    } catch {
      toast({ title: 'Kopyalanamadı', description: 'Tarayıcı panoya erişimi engelledi.', variant: 'error' })
    }
  }

  return (
    <div className="space-y-5">
      {/* Header + Search + Class Filter */}
      <div className="rounded-xl border border-gold/25 bg-gradient-to-br from-[#0b1f35] via-[#081626] to-[#071422] p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Badge className="border-gold/50 bg-gold/15 text-gold">Oyun İçi /macro</Badge>
              <Badge className="border-neon/40 bg-neon/10 text-neon">{RAID_MACROS.length} Hazır Macro</Badge>
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-foreground">
              Sınıf & Raid Macro Kütüphanesi (WoW: Forever)
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Barrow Deeps, Hyjal Summit ve Onyxia’da hız kazandıran mouseover heal, focus kick, threat sıfırlama ve burst macroları.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Macro ara (kick, mouseover, fear...)"
              className={cn(inputClass, 'w-full pl-9 text-xs')}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
              selectedCategory === 'ALL'
                ? 'border-gold bg-gold/15 text-gold'
                : 'border-border bg-[#071422] text-silver hover:border-neon/40',
            )}
          >
            Tümü ({RAID_MACROS.length})
          </button>
          {MACRO_CATEGORIES.map((cat) => {
            const count = RAID_MACROS.filter((m) => m.category === cat.id).length
            const clsColor = cat.id === 'Genel' ? '#00f2fe' : CLASS_COLORS[cat.id as WowClass]
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={isActive ? { borderColor: clsColor, color: clsColor } : undefined}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                  isActive
                    ? 'bg-white/10 shadow-[0_0_12px_rgb(0_0_0/0.35)]'
                    : 'border-border bg-[#071422] text-silver hover:border-white/30',
                )}
              >
                {cat.label} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {/* Macro Grid */}
      {filteredMacros.length === 0 ? (
        <div className="rounded-xl border border-border bg-[#071422] p-8 text-center text-sm text-muted-foreground">
          Aramanızla eşleşen macro bulunamadı.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredMacros.map((macro) => {
            const clsColor = macro.category === 'Genel' ? '#00f2fe' : CLASS_COLORS[macro.category as WowClass]
            const isCopied = copiedId === macro.id
            return (
              <article
                key={macro.id}
                className="flex flex-col rounded-xl border border-border bg-[#071422] p-4 transition hover:border-gold/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        style={{ borderColor: `${clsColor}66`, color: clsColor, backgroundColor: `${clsColor}18` }}
                        className="rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase"
                      >
                        {macro.category}
                      </span>
                      <Badge className="border-border bg-[#0b1b2d] text-[10px] text-silver">
                        {macro.roleBadge}
                      </Badge>
                    </div>
                    <h4 className="mt-2 font-display text-sm font-bold text-foreground">{macro.title}</h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleCopy(macro.id, macro.title, macro.code)}
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                      isCopied
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-gold/40 bg-gold/10 text-gold hover:bg-gold/20',
                    )}
                  >
                    {isCopied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                    {isCopied ? 'Kopyalandı' : 'Kopyala'}
                  </button>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{macro.description}</p>

                <pre className="mt-3 overflow-x-auto rounded-lg border border-border/80 bg-[#050d17] p-3 font-mono text-[11px] leading-relaxed text-neon/95">
                  <code>{macro.code}</code>
                </pre>

                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <Terminal className="size-3 text-gold" />
                  <span>Oyun içi: /m yaz → New → İkon seç → Kodu yapıştır</span>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
