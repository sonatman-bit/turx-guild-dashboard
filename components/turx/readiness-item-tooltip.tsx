'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import {
  FOREVER_RATING_CONVERSIONS,
  type EvaluatedSlotDetail,
  type GearQualityType,
  type SpellSchoolKey,
} from '@/lib/raid-readiness'

const QUALITY_META: Record<GearQualityType, { text: string; border: string; label: string }> = {
  LEGENDARY: { text: '#ff8000', border: '#ff800099', label: 'Legendary' },
  EPIC: { text: '#c084fc', border: '#a335ee99', label: 'Epic' },
  RARE: { text: '#60a5fa', border: '#0070dd99', label: 'Rare' },
  UNCOMMON: { text: '#4ade80', border: '#1eff0080', label: 'Uncommon' },
  COMMON: { text: '#e2e8f0', border: '#94a3b877', label: 'Common' },
  POOR: { text: '#94a3b8', border: '#64748b77', label: 'Poor' },
}

const INVENTORY_TYPE_LABELS: Record<string, string> = {
  TWOHWEAPON: 'Two-Hand',
  TWO_HAND: 'Two-Hand',
  '2HWEAPON': 'Two-Hand',
  WEAPONMAINHAND: 'Main Hand',
  WEAPONOFFHAND: 'Off Hand',
  WEAPON: 'One-Hand',
  ONEHAND: 'One-Hand',
  SHIELD: 'Off Hand · Shield',
  HOLDABLE: 'Held In Off-Hand',
  RANGED: 'Ranged',
  RANGEDRIGHT: 'Wand / Ranged',
  WAND: 'Wand',
  THROWN: 'Thrown',
  RELIC: 'Relic',
  TRINKET: 'Trinket',
  FINGER: 'Finger',
  NECK: 'Neck',
  CLOAK: 'Back',
}

const SCHOOL_LABELS: Record<SpellSchoolKey, string> = {
  fire: 'Fire',
  frost: 'Frost',
  shadow: 'Shadow',
  arcane: 'Arcane',
  nature: 'Nature',
  holy: 'Holy',
}

function fmtPct(rating: number, perPct: number): string {
  const pct = Math.round((rating / perPct) * 10) / 10
  return `${pct.toFixed(1)}%`
}

export function ReadinessItemTooltipTrigger({
  slot,
  children,
}: {
  slot: EvaluatedSlotDetail
  children: ReactNode
}) {
  const triggerRef = useRef<HTMLDivElement | null>(null)
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null)

  const item = slot.item

  const updatePosition = () => {
    const el = triggerRef.current
    if (!el || typeof window === 'undefined') return
    const rect = el.getBoundingClientRect()
    const tooltipW = 310
    const estH = 290
    const margin = 12

    // Prefer right of trigger; flip left if not enough room
    let left = rect.right + 10
    if (left + tooltipW + margin > window.innerWidth) {
      left = Math.max(margin, rect.left - tooltipW - 10)
    }

    // Align vertically with trigger; clamp inside viewport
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

  if (!item) return <>{children}</>

  const q = QUALITY_META[item.quality] || QUALITY_META.COMMON
  const st = item.stats || {}

  // Build authentic WoW tooltip lines
  const primaryLines: string[] = []
  if (st.str) primaryLines.push(`+${st.str} Strength`)
  if (st.agi) primaryLines.push(`+${st.agi} Agility`)
  if (st.stam) primaryLines.push(`+${st.stam} Stamina`)
  if (st.int) primaryLines.push(`+${st.int} Intellect`)
  if (st.spirit) primaryLines.push(`+${st.spirit} Spirit`)

  const equipLines: string[] = []
  if (st.heal && st.sp && st.heal > st.sp) {
    equipLines.push(`Equip: +${st.heal} Healing, +${st.sp} Spell Damage.`)
  } else {
    if (st.heal) equipLines.push(`Equip: +${st.heal} Healing Spells.`)
    if (st.sp) equipLines.push(`Equip: +${st.sp} Spell Power.`)
  }
  if (st.schoolSp) {
    for (const [sc, val] of Object.entries(st.schoolSp) as Array<[SpellSchoolKey, number]>) {
      if (val > 0) equipLines.push(`Equip: +${val} ${SCHOOL_LABELS[sc]} Spell Damage.`)
    }
  }
  if (st.ap) equipLines.push(`Equip: +${st.ap} Attack Power.`)
  if (st.rangedAp) equipLines.push(`Equip: +${st.rangedAp} Ranged Attack Power.`)
  if (st.mp5) equipLines.push(`Equip: Restores ${st.mp5} Mana per 5 sec.`)
  if (st.hitRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.hitRating, FOREVER_RATING_CONVERSIONS.hitRatingPerPercent)} Hit (${st.hitRating} rating).`,
    )
  }
  if (st.meleeHitRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.meleeHitRating, FOREVER_RATING_CONVERSIONS.hitRatingPerPercent)} Melee/Ranged Hit.`,
    )
  }
  if (st.spellHitRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.spellHitRating, FOREVER_RATING_CONVERSIONS.hitRatingPerPercent)} Spell Hit.`,
    )
  }
  if (st.critRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.critRating, FOREVER_RATING_CONVERSIONS.critRatingPerPercent)} Critical Strike (${st.critRating} rating).`,
    )
  }
  if (st.meleeCritRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.meleeCritRating, FOREVER_RATING_CONVERSIONS.critRatingPerPercent)} Melee/Ranged Crit.`,
    )
  }
  if (st.spellCritRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.spellCritRating, FOREVER_RATING_CONVERSIONS.critRatingPerPercent)} Spell Critical Strike.`,
    )
  }
  if (st.hasteRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.hasteRating, FOREVER_RATING_CONVERSIONS.hasteRatingPerPercent)} Haste (${st.hasteRating} rating).`,
    )
  }
  if (st.meleeHasteRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.meleeHasteRating, FOREVER_RATING_CONVERSIONS.hasteRatingPerPercent)} Melee/Ranged Haste.`,
    )
  }
  if (st.spellHasteRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.spellHasteRating, FOREVER_RATING_CONVERSIONS.hasteRatingPerPercent)} Spell Haste.`,
    )
  }
  if (st.expRating) {
    equipLines.push(
      `Equip: +${fmtPct(st.expRating, FOREVER_RATING_CONVERSIONS.expertiseRatingPerPercent)} Expertise (${st.expRating} rating).`,
    )
  }
  if (st.defRating) equipLines.push(`Equip: Increased Defense +${st.defRating}.`)
  if (st.avoidRating) equipLines.push(`Equip: +${st.avoidRating} Dodge / Parry / Block Rating.`)
  if (st.blockValue) equipLines.push(`Equip: +${st.blockValue} Shield Block Value.`)
  if (st.spellPen) equipLines.push(`Equip: Spells pierce ${st.spellPen} Magical Resistance.`)

  const totalArmor = (item.armor || 0) + (st.armor || 0)
  const invLabel = item.inventoryType
    ? INVENTORY_TYPE_LABELS[item.inventoryType.toUpperCase()] || slot.slotLabel
    : slot.slotLabel

  return (
    <div
      ref={triggerRef}
      className="inline-flex min-w-0 items-center gap-2.5"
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
            className="pointer-events-none fixed z-[9999] w-[310px] rounded-xl border bg-[#060d18]/98 p-3 text-[11px] leading-snug text-slate-100 shadow-[0_16px_42px_rgba(0,0,0,0.88)] backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-start gap-2.5">
              {item.iconUrl && (
                <img
                  src={item.iconUrl}
                  alt=""
                  style={{ borderColor: q.border }}
                  className="size-8 shrink-0 rounded-md border object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-tight" style={{ color: q.text }}>
                  {item.name}
                </p>
                <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                  <span className="font-semibold text-[#ffd100]">
                    {item.itemLevel
                      ? `Item Level ${item.itemLevel}`
                      : item.reqLevel
                        ? `Req. Level ${item.reqLevel}`
                        : q.label}
                  </span>
                  <span className="text-slate-400">{invLabel}</span>
                </div>
              </div>
            </div>

            {/* Armor / Weapon DPS */}
            {(totalArmor > 0 || (item.weaponDps && item.weaponDps > 0)) && (
              <div className="mt-2 space-y-0.5 border-t border-white/10 pt-1.5 text-slate-100">
                {totalArmor > 0 && <p>{totalArmor} Armor</p>}
                {item.weaponDps && item.weaponDps > 0 && (
                  <p className="text-slate-200">({item.weaponDps.toFixed(1)} damage per second)</p>
                )}
              </div>
            )}

            {/* Primary Stats */}
            {primaryLines.length > 0 && (
              <div className="mt-1.5 space-y-0.5 text-white">
                {primaryLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}

            {/* Verbatim Forever Plain Lines (Resistances, Classes, Unique, Block, Charges) */}
            {item.tooltipLines && item.tooltipLines.some((l) => l.kind === 'plain') && (
              <div className="mt-1 space-y-0.5 text-slate-200">
                {item.tooltipLines
                  .filter((l) => l.kind === 'plain')
                  .map((l, idx) => (
                    <p key={`tpl-plain-${idx}`}>{l.text}</p>
                  ))}
              </div>
            )}

            {/* Permanent & Temporary Enchants */}
            {item.permanentEnchants && item.permanentEnchants.length > 0 && (
              <div className="mt-1.5 space-y-0.5 text-[#1eff00]">
                {item.permanentEnchants.map((enc, idx) => (
                  <p key={`perm-${idx}`}>{enc}</p>
                ))}
              </div>
            )}
            {item.temporaryEnchants && item.temporaryEnchants.length > 0 && (
              <div className="mt-1 space-y-0.5 text-cyan-300/90">
                {item.temporaryEnchants.map((enc, idx) => (
                  <p key={`temp-${idx}`}>(Geçici) {enc}</p>
                ))}
              </div>
            )}

            {/* Verbatim Forever Green Lines (ALL Equip / Use / Chance on hit lines!) OR fallback */}
            {item.tooltipLines && item.tooltipLines.some((l) => l.kind === 'green') ? (
              <div className="mt-1.5 space-y-1 text-[#1eff00]">
                {item.tooltipLines
                  .filter((l) => l.kind === 'green')
                  .map((l, idx) => (
                    <p key={`tpl-green-${idx}`} className="leading-snug">
                      {l.text}
                    </p>
                  ))}
              </div>
            ) : (
              <>
                {equipLines.length > 0 && (
                  <div className="mt-1.5 space-y-0.5 text-[#1eff00]">
                    {equipLines.map((line, idx) => (
                      <p key={`eq-${idx}`}>{line}</p>
                    ))}
                  </div>
                )}
                {item.specialEffectLines && item.specialEffectLines.length > 0 && (
                  <div className="mt-1.5 space-y-1 text-[#1eff00]">
                    {item.specialEffectLines.map((line, idx) => (
                      <p key={`sp-${idx}`} className="leading-snug">
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Flavor Quote (WoW Gold Italic) */}
            {item.tooltipLines && item.tooltipLines.some((l) => l.kind === 'flavor') && (
              <div className="mt-1.5 space-y-0.5 italic text-[#ffd100]/90">
                {item.tooltipLines
                  .filter((l) => l.kind === 'flavor')
                  .map((l, idx) => (
                    <p key={`tpl-flv-${idx}`}>{l.text}</p>
                  ))}
              </div>
            )}

            {/* Required Level */}
            {item.reqLevel && (
              <p className="mt-1.5 text-[10px] text-slate-400">Requires Level {item.reqLevel}</p>
            )}

            {/* TURX EP Breakdown Footer */}
            <div className="mt-2 border-t border-gold/25 pt-1.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-gold">
                  TURX Katkısı: +{slot.epContribution} EP
                </span>
                {slot.effectBonusEp ? (
                  <span className="font-semibold text-cyan-300">+{slot.effectBonusEp} efekt</span>
                ) : null}
              </div>
              {slot.isUtilityWarning && (
                <p className="mt-0.5 text-[10px] text-amber-300">
                  ⚠️ Durumsal / tarım eşyası — combat proc puanı verilmedi
                </p>
              )}
              {slot.enchantRequired && !slot.hasPermanentEnchant && (
                <p className="mt-0.5 text-[10px] text-amber-300">
                  ● Zorunlu enchant eksik (turuncu çerçeve nedeni)
                </p>
              )}
              {item.id > 0 && (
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
