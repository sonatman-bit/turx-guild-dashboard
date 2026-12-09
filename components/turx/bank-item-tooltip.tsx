'use client'

import { Package } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { BankItemTooltipMeta } from '@/app/api/wow-item/route'
import type { StoredBankItem } from '@/lib/bank-sync'
import { cn } from '@/lib/utils'

export const BANK_QUALITY_META: Record<number, { text: string; border: string; glow: string; label: string }> = {
  0: { text: '#9d9d9d', border: '#64748b88', glow: 'rgba(148,163,184,0.12)', label: 'Poor' },
  1: { text: '#f1f5f9', border: '#94a3b888', glow: 'rgba(226,232,240,0.14)', label: 'Common' },
  2: { text: '#4ade80', border: '#1eff0099', glow: 'rgba(30,255,0,0.18)', label: 'Uncommon' },
  3: { text: '#60a5fa', border: '#0070ddaa', glow: 'rgba(0,112,221,0.24)', label: 'Rare' },
  4: { text: '#c084fc', border: '#a335eeb3', glow: 'rgba(163,53,238,0.28)', label: 'Epic' },
  5: { text: '#ff8000', border: '#ff8000b3', glow: 'rgba(255,128,0,0.30)', label: 'Legendary' },
  6: { text: '#e6cc80', border: '#e6cc8099', glow: 'rgba(230,204,128,0.22)', label: 'Artifact' },
}

export function getBankQualityMeta(quality?: number) {
  return BANK_QUALITY_META[quality ?? 1] || BANK_QUALITY_META[1]
}

export function BankItemIcon({
  slug,
  quality = 1,
  name,
  size = 36,
  qty,
  itemId,
  clickable = false,
  className,
}: {
  slug?: string
  quality?: number
  name: string
  size?: number
  qty?: number
  itemId?: number
  clickable?: boolean
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const q = getBankQualityMeta(quality)

  useEffect(() => {
    setFailed(false)
  }, [slug])

  const content = (
    <span
      style={{
        width: size,
        height: size,
        borderColor: q.border,
        boxShadow: `inset 0 0 0 1px rgba(0,0,0,0.8), 0 0 10px ${q.glow}`,
      }}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 bg-[#07101c]',
        clickable && itemId && itemId > 0 && 'transition hover:scale-105 hover:brightness-110',
        className,
      )}
    >
      {slug && !failed ? (
        <img
          src={`/api/wow-icon/${encodeURIComponent(slug)}`}
          alt={name}
          width={size}
          height={size}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <Package className="size-4" style={{ color: q.text }} />
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[5px] bg-gradient-to-b from-white/15 via-transparent to-black/35"
      />
      {typeof qty === 'number' && qty > 1 && (
        <span className="pointer-events-none absolute bottom-0 right-0.5 font-mono text-[10px] font-extrabold leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
          {qty}
        </span>
      )}
    </span>
  )

  if (clickable && itemId && itemId > 0) {
    return (
      <a
        href={`https://foreverchanges.pro/item/${itemId}`}
        target="_blank"
        rel="noopener noreferrer"
        title={`${name} — foreverchanges.pro`}
        className="inline-flex shrink-0"
      >
        {content}
      </a>
    )
  }

  return content
}

export function BankItemTooltipTrigger({
  item,
  meta,
  displayQty,
  children,
}: {
  item: Pick<StoredBankItem, 'itemId' | 'name' | 'qty' | 'quality' | 'category' | 'icon' | 'tabs' | 'itemSubType'>
  meta?: BankItemTooltipMeta
  displayQty?: number
  children: ReactNode
}) {
  const triggerRef = useRef<HTMLDivElement | null>(null)
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null)

  const effectiveQuality = item.quality ?? meta?.quality ?? 1
  const effectiveIcon = item.icon || meta?.icon
  const q = getBankQualityMeta(effectiveQuality)

  const updatePosition = () => {
    const el = triggerRef.current
    if (!el || typeof window === 'undefined') return
    const rect = el.getBoundingClientRect()
    const tooltipW = 315
    const estH = 260
    const margin = 12

    let left = rect.right + 10
    if (left + tooltipW + margin > window.innerWidth) {
      left = Math.max(margin, rect.left - tooltipW - 10)
    }

    let top = rect.top - 8
    if (top + estH + margin > window.innerHeight) {
      top = Math.max(margin, window.innerHeight - estH - margin)
    }
    if (top < margin) top = margin

    setCoords({ top, left })
  }

  useEffect(() => {
    if (!open) return
    const onScrollOrResize = () => setOpen(false)
    window.addEventListener('scroll', onScrollOrResize, true)
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      window.removeEventListener('scroll', onScrollOrResize, true)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [open])

  const categoryLabel =
    item.category === 'Potions'
      ? 'Potion / Consumable'
      : item.category === 'Gems'
        ? 'Gem & Malzeme'
        : item.category === 'Enchants'
          ? 'Enchant'
          : item.itemSubType || 'Diğer'

  const qtyToShow = displayQty ?? item.qty

  return (
    <div
      ref={triggerRef}
      className="inline-flex min-w-0 flex-1 items-center gap-2.5 cursor-help"
      onMouseEnter={() => {
        updatePosition()
        setOpen(true)
      }}
      onMouseMove={() => {
        if (!open) {
          updatePosition()
          setOpen(true)
        }
      }}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
      {open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="tooltip"
            style={{
              top: coords.top,
              left: coords.left,
              borderColor: q.border,
            }}
            className="pointer-events-none fixed z-[9999] w-[315px] max-w-[92vw] rounded-xl border bg-[#060d18]/98 p-3 text-[11px] leading-snug text-slate-100 shadow-[0_16px_42px_rgba(0,0,0,0.9)] backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-start gap-2.5">
              <BankItemIcon slug={effectiveIcon} quality={effectiveQuality} name={item.name} size={38} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold leading-tight" style={{ color: q.text }}>
                  {item.name}
                </p>
                <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                  <span className="font-semibold text-[#ffd100]">
                    {meta?.itemLevel ? `Item Level ${meta.itemLevel}` : q.label}
                  </span>
                  <span className="text-slate-400">
                    {meta?.slotRight || meta?.slotLeft || categoryLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Bind / Slot */}
            {(meta?.bindType || (meta?.slotLeft && meta?.slotRight)) && (
              <div className="mt-2 space-y-0.5 border-t border-white/10 pt-1.5 text-slate-200">
                {meta?.bindType && <p>{meta.bindType}</p>}
                {meta?.slotLeft && meta?.slotRight && (
                  <div className="flex items-center justify-between">
                    <span>{meta.slotLeft}</span>
                    <span>{meta.slotRight}</span>
                  </div>
                )}
              </div>
            )}

            {/* Armor / Weapon DPS */}
            {(meta?.armorText || meta?.dpsText) && (
              <div className="mt-1.5 space-y-0.5 text-slate-100">
                {meta.armorText && <p>{meta.armorText}</p>}
                {meta.dpsText && <p className="text-slate-200">{meta.dpsText}</p>}
              </div>
            )}

            {/* White Stat / Plain Lines */}
            {meta && meta.plainLines.length > 0 && (
              <div className="mt-1.5 space-y-0.5 text-white">
                {meta.plainLines.map((line, idx) => (
                  <p key={`pl-${idx}`}>{line}</p>
                ))}
              </div>
            )}

            {/* Green Use / Equip / Proc Lines */}
            {meta && meta.greenLines.length > 0 && (
              <div className="mt-1.5 space-y-1 text-[#1eff00]">
                {meta.greenLines.map((line, idx) => (
                  <p key={`gr-${idx}`} className="leading-snug">
                    {line}
                  </p>
                ))}
              </div>
            )}

            {/* Flavor Text */}
            {meta && meta.flavorLines.length > 0 && (
              <div className="mt-1.5 space-y-0.5 italic text-[#ffd100]/90">
                {meta.flavorLines.map((line, idx) => (
                  <p key={`fl-${idx}`}>{line}</p>
                ))}
              </div>
            )}

            {/* Required Level */}
            {meta?.reqLevel ? (
              <p className="mt-1.5 text-[10px] text-slate-400">Requires Level {meta.reqLevel}</p>
            ) : null}

            {/* TURX Guild Bank Stock Footer */}
            <div className="mt-2 border-t border-gold/25 pt-1.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-gold">
                  Guild Bank Stoğu: {qtyToShow.toLocaleString('tr-TR')} adet
                </span>
                {meta?.source === 'forever' && (
                  <span className="font-semibold text-cyan-300">WoW: Forever</span>
                )}
              </div>
              {item.tabs.length > 0 && (
                <p className="mt-0.5 text-[10px] text-slate-300">
                  Konum: {item.tabs.map((t) => `${t.tabName} (${t.qty})`).join(' · ')}
                </p>
              )}
              {item.itemId > 0 && (
                <p className="mt-1 text-[9px] text-slate-400">
                  İkona tıklayarak foreverchanges.pro sayfasını açabilirsin ↗
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
