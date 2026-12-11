import type {
  GearItemStats,
  ParsedArmoryGearItem,
  ReadinessRoleGroup,
  SpellSchoolKey,
} from '@/lib/raid-readiness'

const RATING_CONVERSIONS = {
  hitRatingPerPercent: 10,
  critRatingPerPercent: 14,
  hasteRatingPerPercent: 10,
  expertiseRatingPerPercent: 10,
  defenseRatingPerSkill: 1,
} as const

export type SpecialEffectScope = 'physical' | 'caster' | 'healer' | 'tank' | 'hybrid' | 'utility' | 'none'

export type ForeverCachedItem = {
  id: number
  schemaVersion?: number
  name?: string
  itemLevel: number | null
  weaponDps: number | null
  hasRandomEnchant?: boolean
  /** Static item stats parsed strictly from the Forever tooltip panel (no enchants, no set bonuses) */
  stats: GearItemStats
  /** Non-static green Equip:/Use:/Chance on hit: lines from the Forever tooltip */
  effectLines: string[]
  /** Authentic Forever tooltip lines for rich hover display (resistances, classes, verbatim Equip/Use/Proc, flavor) */
  tooltipLines?: Array<{ kind: 'plain' | 'green' | 'flavor'; text: string }>
  /** Classified role scope for unparsed Use/Proc/Equip effects */
  effectScope: SpecialEffectScope
  /** True when the item has no real combat stats and only situational/farming/utility effects (e.g. Scourgestones) */
  isUtilityOnly?: boolean
  /** Short Turkish label for Detail Modal badge */
  effectSummary?: string
  found: boolean
  fetchedAt: string
}

const ITEM_CACHE_SCHEMA_VERSION = 2

const FOREVERCHANGES_ORIGIN = 'https://foreverchanges.pro'
const FETCH_TIMEOUT_MS = 7000
/** Re-verify cached items after 14 days (404s retried after 3 days) */
const FOUND_CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000
const MISSING_CACHE_TTL_MS = 3 * 24 * 60 * 60 * 1000

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#x27;|&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

function addStat(target: GearItemStats, key: keyof Omit<GearItemStats, 'schoolSp'>, delta: number) {
  if (!Number.isFinite(delta) || delta === 0) return
  target[key] = (target[key] || 0) + delta
}

function addSchoolSp(target: GearItemStats, school: SpellSchoolKey, delta: number) {
  if (!Number.isFinite(delta) || delta === 0) return
  if (!target.schoolSp) target.schoolSp = {}
  target.schoolSp[school] = (target.schoolSp[school] || 0) + delta
}

const SITUATIONAL_CONDITION_RE =
  /\b(?:against\s+(?:undead|demons|beasts|dragonkin|elementals|giants|humanoids|mechanicals)|while\s+in\s+|in\s+(?:cavernous|underground|marsh|swamp|outdoor|water))\b/i

const DYNAMIC_PROC_OR_USE_RE =
  /^(?:use:|chance\s+on\s+hit:|equip:\s*(?:has\s+a\s+chance|chance\s+on|when\s+struck|your\s+(?:attacks|melee|ranged|spells|direct|critical|healing)|after\s+entering\s+combat|causes\s+|gives\s+you\s+a|restores\s+\d+\s+to\s+\d+|deals\s+|inflicts\s+))/i

const UTILITY_ONLY_LINE_RE =
  /(?:scourgestones|mount\s+speed|swim\s+speed|underwater\s+breathing|breath\s+underwater|hearthstone|remove\s+\d+\s+disarm|unable\s+to\s+be\s+tracked|stealth\s+detection|fishing\s+skill|mining\s+skill|herbalism\s+skill|skinning\s+skill|lockpicking|pick\s*pocket|reduces\s+the\s+cooldown\s+of\s+your\s+(?:fade|hearthstone|sprint|blink)|against\s+(?:undead|beasts|demons|elementals|dragonkin)\.?$)/i

const TRIVIAL_FLAVOR_LINE_RE =
  /^(?:equip:\s*(?:allows\s+the\s+acquisition|unable\s+to\s+be\s+tracked|increases\s+(?:fishing|mining|herbalism|skinning|stealth\s+detection|mount\s+speed|swim\s+speed))|use:\s*(?:returns\s+you\s+to|allows\s+you\s+to\s+breathe))/i

/**
 * Parses a single static stat line (from permanent enchants, active set bonuses, or Forever tooltip lines).
 * Returns true if the line was purely a static combat stat line (not a Use:/Proc special effect).
 */
export function parseStaticCombatLine(
  rawText: string,
  target: GearItemStats,
  options?: { isEquipLine?: boolean },
): boolean {
  const clean = rawText.trim()
  if (!clean) return false
  const isEquipLine = Boolean(options?.isEquipLine)

  if (isEquipLine) {
    if (!/^equip:/i.test(clean)) return false
    // Dynamic procs or temporary buffs ("for 10 sec") are NOT static stats
    if (DYNAMIC_PROC_OR_USE_RE.test(clean) || /\bfor\s+\d+\s*(?:sec|min)\b/i.test(clean)) {
      return false
    }
    // Purely creature-restricted flat stats like "+78 Attack Power against Undead." are NOT universal static stats
    if (
      /\bagainst\s+(?:undead|demons|beasts|dragonkin|elementals|giants|humanoids)\b/i.test(clean) &&
      !/this\s+effect\s+is\s+doubled/i.test(clean)
    ) {
      return false
    }
    // Location-restricted stat like "Increases Spirit by 16 in Cavernous or Underground areas."
    if (
      /\bin\s+(?:cavernous|underground|marsh|swamp)\b/i.test(clean) &&
      !/this\s+effect\s+is\s+doubled/i.test(clean)
    ) {
      return false
    }
  }

  let matched = false

  // "+X All Stats" / "All Stats +X"
  const allStatsMatch =
    clean.match(/\+(\d+)\s+all\s+stats/i) || clean.match(/all\s+stats\s*\+(\d+)/i)
  if (allStatsMatch) {
    const v = Number(allStatsMatch[1])
    addStat(target, 'str', v)
    addStat(target, 'agi', v)
    addStat(target, 'int', v)
    addStat(target, 'stam', v)
    addStat(target, 'spirit', v)
    matched = true
  }

  // Resistances: "+8 All Resistances", "+15 Fire Resistance", "Fire Resistance +20"
  const allResMatch =
    clean.match(/\+(\d+)\s+all\s+resistances?/i) || clean.match(/all\s+resistances?\s*\+(\d+)/i)
  if (allResMatch) {
    const v = Number(allResMatch[1])
    addStat(target, 'fireRes', v)
    addStat(target, 'shadowRes', v)
    addStat(target, 'natureRes', v)
    addStat(target, 'frostRes', v)
    addStat(target, 'arcaneRes', v)
    matched = true
  }
  const singleResPatterns: Array<[keyof Omit<GearItemStats, 'schoolSp'>, RegExp, RegExp]> = [
    ['fireRes', /\+(\d+)\s+fire\s+resistance\b/i, /\bfire\s+resistance\s*\+(\d+)/i],
    ['shadowRes', /\+(\d+)\s+shadow\s+resistance\b/i, /\bshadow\s+resistance\s*\+(\d+)/i],
    ['natureRes', /\+(\d+)\s+nature\s+resistance\b/i, /\bnature\s+resistance\s*\+(\d+)/i],
    ['frostRes', /\+(\d+)\s+frost\s+resistance\b/i, /\bfrost\s+resistance\s*\+(\d+)/i],
    ['arcaneRes', /\+(\d+)\s+arcane\s+resistance\b/i, /\barcane\s+resistance\s*\+(\d+)/i],
  ]
  for (const [key, r1, r2] of singleResPatterns) {
    const rm = clean.match(r1) || clean.match(r2)
    if (rm) {
      addStat(target, key, Number(rm[1]))
      matched = true
    }
  }

  // Dual Forever Healer/Caster line:
  // "Increases healing done by up to 135 and damage done by up to 45 for all magical spells and effects."
  const dualHealDmg = clean.match(
    /increases\s+healing\s+done\s+by\s+up\s+to\s+(\d+)\s+and\s+damage\s+done\s+by\s+up\s+to\s+(\d+)/i,
  )
  if (dualHealDmg) {
    addStat(target, 'heal', Number(dualHealDmg[1]))
    addStat(target, 'sp', Number(dualHealDmg[2]))
    matched = true
  } else {
    // School-specific spell damage:
    // "Increases damage done by Shadow spells and effects by up to 24."
    // or enchant "+20 Shadow Power" / "Fire Power +20"
    const schoolProse = clean.match(
      /increases\s+damage\s+done\s+by\s+(fire|frost|shadow|arcane|nature|holy)\s+spells\s+and\s+effects\s+by\s+up\s+to\s+(\d+)/i,
    )
    const schoolShort =
      clean.match(/\+(\d+)\s+(fire|frost|shadow|arcane|nature|holy)\s+(?:spell\s+)?(?:damage|power)\b/i) ||
      clean.match(/\b(fire|frost|shadow|arcane|nature|holy)\s+(?:spell\s+)?(?:damage|power)\s*\+(\d+)/i)
    if (schoolProse) {
      addSchoolSp(target, schoolProse[1].toLowerCase() as SpellSchoolKey, Number(schoolProse[2]))
      matched = true
    } else if (schoolShort) {
      const isNumFirst = /^\d+$/.test(schoolShort[1])
      const school = (isNumFirst ? schoolShort[2] : schoolShort[1]).toLowerCase() as SpellSchoolKey
      const val = Number(isNumFirst ? schoolShort[1] : schoolShort[2])
      addSchoolSp(target, school, val)
      matched = true
    } else {
      // Generic "Increases damage and healing done by magical spells and effects by up to 69."
      const spProse = clean.match(
        /increases\s+damage\s+and\s+healing\s+done\s+by\s+magical\s+spells\s+and\s+effects\s+by\s+up\s+to\s+(\d+)/i,
      )
      if (spProse) {
        addStat(target, 'sp', Number(spProse[1]))
        matched = true
      }

      // Generic "Increases healing done by spells and effects by up to 24."
      const healProse = clean.match(
        /increases\s+healing\s+done\s+by\s+(?:magical\s+)?spells\s+and\s+effects\s+by\s+up\s+to\s+(\d+)/i,
      )
      if (healProse) {
        addStat(target, 'heal', Number(healProse[1]))
        matched = true
      }
    }
  }

  // Primary & flat stat patterns (supports "+15 Agility" and "Agility +15")
  const primaryPatterns: Array<[keyof Omit<GearItemStats, 'schoolSp'>, RegExp, RegExp]> = [
    ['str', /\+(\d+)\s+strength\b/i, /\bstrength\s*\+(\d+)/i],
    ['agi', /\+(\d+)\s+agility\b/i, /\bagility\s*\+(\d+)/i],
    ['int', /\+(\d+)\s+intellect\b/i, /\bintellect\s*\+(\d+)/i],
    ['stam', /\+(\d+)\s+stamina\b/i, /\bstamina\s*\+(\d+)/i],
    ['spirit', /\+(\d+)\s+spirit\b/i, /\bspirit\s*\+(\d+)/i],
    ['rangedAp', /\+(\d+)\s+ranged\s+attack\s+power\b/i, /\branged\s+attack\s+power\s*\+(\d+)/i],
    ['ap', /(?<!ranged\s)\+(\d+)\s+attack\s+power\b/i, /(?<!ranged\s)\battack\s+power\s*\+(\d+)/i],
    ['sp', /(?<!fire\s|frost\s|shadow\s|arcane\s|nature\s|holy\s)\+(\d+)\s+spell\s+(?:power|damage)\b/i, /(?<!fire\s|frost\s|shadow\s|arcane\s|nature\s|holy\s)\bspell\s+(?:power|damage)\s*\+(\d+)/i],
    ['heal', /\+(\d+)\s+(?:spell\s+)?healing\b/i, /\b(?:spell\s+)?healing\s*\+(\d+)/i],
    ['armor', /\+(\d+)\s+armor\b/i, /\barmor\s*\+(\d+)/i],
    ['defRating', /\+(\d+)\s+defense\s+rating\b/i, /\bdefense\s+rating\s*\+(\d+)/i],
    ['spellHitRating', /\+(\d+)\s+spell\s+hit\s+rating\b/i, /\bspell\s+hit\s+rating\s*\+(\d+)/i],
    ['hitRating', /(?<!spell\s)\+(\d+)\s+hit\s+rating\b/i, /(?<!spell\s)\bhit\s+rating\s*\+(\d+)/i],
    ['spellCritRating', /\+(\d+)\s+spell\s+critical\s+strike\s+rating\b/i, /\bspell\s+critical\s+strike\s+rating\s*\+(\d+)/i],
    ['critRating', /(?<!spell\s)\+(\d+)\s+critical\s+strike\s+rating\b/i, /(?<!spell\s)\bcritical\s+strike\s+rating\s*\+(\d+)/i],
    ['spellHasteRating', /\+(\d+)\s+spell\s+haste\s+rating\b/i, /\bspell\s+haste\s+rating\s*\+(\d+)/i],
    ['hasteRating', /(?<!spell\s)\+(\d+)\s+haste\s+rating\b/i, /(?<!spell\s)\bhaste\s+rating\s*\+(\d+)/i],
    ['expRating', /\+(\d+)\s+expertise\s+rating\b/i, /\bexpertise\s+rating\s*\+(\d+)/i],
    ['blockValue', /\+(\d+)\s+(?:shield\s+)?block\s+value\b/i, /\bblock\s+value\s*\+(\d+)/i],
  ]

  for (const [key, r1, r2] of primaryPatterns) {
    const m = clean.match(r1) || clean.match(r2)
    if (m) {
      addStat(target, key, Number(m[1]))
      matched = true
    }
  }

  // "Equip: Increases the Block Value of your shield by 17."
  const bvProse = clean.match(/block\s+value\s+of\s+your\s+shield\s+by\s+(\d+)/i)
  if (bvProse) {
    addStat(target, 'blockValue', Number(bvProse[1]))
    matched = true
  }

  // "Restores 8 mana per 5 sec." or "+4 Mana per 5 sec"
  const mp5Match =
    clean.match(/restores\s+(\d+)\s+mana\s+per\s+5\s*sec/i) ||
    clean.match(/\+(\d+)\s+mana\s+(?:regeneration\s+)?per\s+5/i) ||
    clean.match(/(\d+)\s+mp5/i)
  if (mp5Match) {
    addStat(target, 'mp5', Number(mp5Match[1]))
    matched = true
  }

  // "Restores 8 Health per 5 sec." (HP5 — static minor line, NOT a special combat proc!)
  if (/restores\s+\d+\s+health\s+per\s+5\s*sec/i.test(clean)) {
    matched = true
  }

  // "Equip: Your spells pierce 2 Magical Resistance."
  const spellPenMatch = clean.match(/spells\s+pierce\s+(\d+)\s+magical\s+resistance/i)
  if (spellPenMatch) {
    addStat(target, 'spellPen', Number(spellPenMatch[1]))
    matched = true
  }

  // Percentage Crit (Physical vs Spell vs Unified)
  const critPctMatch = clean.match(/critical\s+strike(?:\s+with\s+(spells|melee(?:\s+and\s+ranged)?|ranged))?.*?by\s+(\d+(?:\.\d+)?)%/i)
  if (critPctMatch) {
    const scope = (critPctMatch[1] || '').toLowerCase()
    const rating = Math.round(Number(critPctMatch[2]) * RATING_CONVERSIONS.critRatingPerPercent)
    if (scope === 'spells') addStat(target, 'spellCritRating', rating)
    else if (scope.includes('melee') || scope.includes('ranged')) addStat(target, 'meleeCritRating', rating)
    else addStat(target, 'critRating', rating)
    matched = true
  }

  // Percentage Hit (Physical vs Spell vs Unified)
  const hitPctMatch = clean.match(/chance\s+to\s+hit(?:\s+with\s+(spells|melee(?:\s+and\s+ranged)?|ranged))?.*?by\s+(\d+(?:\.\d+)?)%/i)
  if (hitPctMatch) {
    const scope = (hitPctMatch[1] || '').toLowerCase()
    const rating = Math.round(Number(hitPctMatch[2]) * RATING_CONVERSIONS.hitRatingPerPercent)
    if (scope === 'spells') addStat(target, 'spellHitRating', rating)
    else if (scope.includes('melee') || scope.includes('ranged')) addStat(target, 'meleeHitRating', rating)
    else addStat(target, 'hitRating', rating)
    matched = true
  }

  // Percentage Haste (Physical vs Spell vs Unified)
  const hastePctMatch = clean.match(/(?:(spell|melee|ranged)\s+)?haste.*?by\s+(\d+(?:\.\d+)?)%/i)
  if (hastePctMatch) {
    const scope = (hastePctMatch[1] || '').toLowerCase()
    const rating = Math.round(Number(hastePctMatch[2]) * RATING_CONVERSIONS.hasteRatingPerPercent)
    if (scope === 'spell') addStat(target, 'spellHasteRating', rating)
    else if (scope === 'melee' || scope === 'ranged') addStat(target, 'meleeHasteRating', rating)
    else addStat(target, 'hasteRating', rating)
    matched = true
  }

  // Expertise % or rating
  const expPctMatch = clean.match(/expertise.*?by\s+(\d+(?:\.\d+)?)%/i)
  if (expPctMatch) {
    addStat(
      target,
      'expRating',
      Math.round(Number(expPctMatch[1]) * RATING_CONVERSIONS.expertiseRatingPerPercent),
    )
    matched = true
  }

  // "Increased Defense +5" / "+3 Defense" (skill points)
  const defSkillMatch = clean.match(/(?:increased\s+)?defense\s*\+(\d+)/i)
  if (defSkillMatch && !/rating/i.test(clean)) {
    addStat(
      target,
      'defRating',
      Math.round(Number(defSkillMatch[1]) * RATING_CONVERSIONS.defenseRatingPerSkill),
    )
    matched = true
  }

  // Dodge / Parry / Block percentage -> avoidRating
  const avoidPctMatch = clean.match(/chance\s+to\s+(dodge|parry|block).*?by\s+(\d+(?:\.\d+)?)%/i)
  if (avoidPctMatch) {
    const kind = avoidPctMatch[1].toLowerCase()
    const pct = Number(avoidPctMatch[2])
    const mult = kind === 'block' ? 5 : 15
    addStat(target, 'avoidRating', Math.round(pct * mult))
    matched = true
  }

  return matched
}

const NON_PROC_STATIC_LINE_RE =
  /^equip:\s*(?:your\s+spells\s+pierce\s+\d+\s+magical\s+resistance|restores\s+\d+\s+health\s+per\s+5\s*sec|reduces\s+chance\s+to\s+be\s+dodged\s+or\s+parried\s+by\s+\d+(?:\.\d+)?%)/i

/**
 * Classifies unparsed Use:/Proc/Equip effect lines into a role scope, utility flag, and concise Turkish summary.
 */
export function classifySpecialEffects(
  effectLines: string[],
  hasStaticCombatStats: boolean,
): { effectScope: SpecialEffectScope; isUtilityOnly: boolean; effectSummary?: string } {
  const meaningful = effectLines
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !TRIVIAL_FLAVOR_LINE_RE.test(l) && !NON_PROC_STATIC_LINE_RE.test(l))

  if (meaningful.length === 0) {
    return { effectScope: 'none', isUtilityOnly: false }
  }

  // Separate real combat effects from situational/farming utility lines
  const combatLines: string[] = []
  const utilityLines: string[] = []

  for (const line of meaningful) {
    const isUniversalWithBonus = /\bis\s+doubled\b|\btimes\s+as\s+likely\b/i.test(line)
    if (!isUniversalWithBonus && (UTILITY_ONLY_LINE_RE.test(line) || SITUATIONAL_CONDITION_RE.test(line))) {
      utilityLines.push(line)
    } else {
      combatLines.push(line)
    }
  }

  if (combatLines.length === 0) {
    const isUtilityOnly = !hasStaticCombatStats && utilityLines.length > 0
    return {
      effectScope: isUtilityOnly ? 'utility' : 'none',
      isUtilityOnly,
      effectSummary: isUtilityOnly ? 'Utility / Durumsal' : undefined,
    }
  }

  const joined = combatLines.join(' ').toLowerCase()
  const isUse = combatLines.some((l) => /^use:/i.test(l))

  // Tank / Defensive procs (Argent Defender, Naglering, Stoneform Shoulders, Force Reactive Disk, etc.)
  if (
    /when\s+struck|chance\s+to\s+block|block\s+value|increases\s+your\s+armor|physical\s+damage\s+taken|damage\s+to\s+the\s+attacker|reduces\s+the\s+next\s+instance|shield\s+block|dodge\s+by|parry\s+by|taunt/.test(
      joined,
    )
  ) {
    return {
      effectScope: 'tank',
      isUtilityOnly: false,
      effectSummary: isUse ? 'Defansif Kullanım' : 'Defansif Proc',
    }
  }

  // Healer procs/uses (Blessed Prayer Beads, Libram of Divinity, Royal Seal Priest, etc.)
  if (
    /heal\s+your\s+target|heal\s+all\s+nearby|heals\s+all\s+party|healing\s+spell|healing\s+done|restores\s+\d+(?:\s+to\s+\d+)?\s+mana|rejuvenation|flash\s+of\s+light|healing\s+wave|chain\s+heal|renew\b|judgement\s+to\s+heal/.test(
      joined,
    )
  ) {
    return {
      effectScope: 'healer',
      isUtilityOnly: false,
      effectSummary: isUse ? 'Heal Kullanımı' : 'Heal Procu',
    }
  }

  // Caster procs/uses (Draconic Infused Emblem, Eye of the Beast Use, Briarwood, etc.)
  if (
    /harmful\s+spell|spellcast|spell\s+hit|spell\s+crit|spell\s+damage|spell\s+power|shadow\s+bolt|fireball|frostbolt|starfire|lightning\s+bolt|arcane\s+missiles|wrath\b|cast\s+time/.test(
      joined,
    )
  ) {
    return {
      effectScope: 'caster',
      isUtilityOnly: false,
      effectSummary: isUse ? 'Büyü Kullanımı' : 'Büyü Procu',
    }
  }

  // Physical procs/uses (Hand of Justice, Blackhand's Breadth, Manual Crowd Pummeler, Alcor's Sunrazor, Ironfoe, etc.)
  if (
    /melee\s+hit|extra\s+attack|attack\s+speed|attack\s+power|ranged\s+attack|chance\s+on\s+hit:|energy|rage|sinister\s+strike|bloodthirst|mortal\s+strike|auto\s*attack|critical\s+strike\s+chance\s+against/.test(
      joined,
    )
  ) {
    return {
      effectScope: 'physical',
      isUtilityOnly: false,
      effectSummary: isUse ? 'Saldırı Kullanımı' : 'Vuruş Procu',
    }
  }

  return {
    effectScope: 'hybrid',
    isUtilityOnly: false,
    effectSummary: isUse ? 'Özel Kullanım' : 'Özel Efekt',
  }
}

export function doesEffectScopeMatchRole(
  scope: SpecialEffectScope,
  roleGroup: ReadinessRoleGroup,
): 'full' | 'partial' | 'none' {
  if (scope === 'none' || scope === 'utility') return 'none'
  if (scope === 'hybrid') return 'full'
  if (scope === 'physical') {
    if (roleGroup === 'PHYSICAL_DPS') return 'full'
    if (roleGroup === 'TANK') return 'partial'
    return 'none'
  }
  if (scope === 'caster') {
    if (roleGroup === 'CASTER_DPS') return 'full'
    if (roleGroup === 'HEALER') return 'partial'
    return 'none'
  }
  if (scope === 'healer') {
    return roleGroup === 'HEALER' ? 'full' : 'none'
  }
  if (scope === 'tank') {
    if (roleGroup === 'TANK') return 'full'
    return 'none'
  }
  return 'none'
}

function hasAnyCombatStats(stats: GearItemStats): boolean {
  return Boolean(
    stats.str ||
      stats.agi ||
      stats.int ||
      stats.stam ||
      stats.spirit ||
      stats.ap ||
      stats.rangedAp ||
      stats.sp ||
      stats.heal ||
      stats.mp5 ||
      stats.hitRating ||
      stats.meleeHitRating ||
      stats.spellHitRating ||
      stats.critRating ||
      stats.meleeCritRating ||
      stats.spellCritRating ||
      stats.hasteRating ||
      stats.meleeHasteRating ||
      stats.spellHasteRating ||
      stats.expRating ||
      stats.defRating ||
      stats.avoidRating ||
      stats.blockValue ||
      (stats.schoolSp && Object.values(stats.schoolSp).some((v) => (v || 0) > 0)),
  )
}

/**
 * Parses the Forever-only tooltip panel from a foreverchanges.pro item page HTML.
 * Strictly ignores the Classic Era panel and any `it-del` lines so Classic data never leaks.
 */
export function parseForeverChangesHtml(itemId: number, html: string): ForeverCachedItem {
  const nowIso = new Date().toISOString()

  // Locate the Forever tooltip block (starts at `<div class="it-label">Forever ...`)
  const foreverLabelMatch = html.match(/<div class="it-label">Forever\b[\s\S]*$/i)
  if (!foreverLabelMatch) {
    return {
      id: itemId,
      itemLevel: null,
      weaponDps: null,
      stats: {},
      effectLines: [],
      effectScope: 'none',
      found: false,
      fetchedAt: nowIso,
    }
  }

  // Bound the Forever tooltip block before the next major section (`rv-chain` or `</section>` or `<section`)
  const rawAfter = foreverLabelMatch[0]
  const endMarkerIdx = rawAfter.search(/<div class="rv-chain|<section\b/i)
  const foreverBlock = endMarkerIdx > 0 ? rawAfter.slice(0, endMarkerIdx) : rawAfter.slice(0, 6000)

  const nameMatch = foreverBlock.match(/<div class="it-name[^"]*">([\s\S]*?)<\/div>/i)
  const name = nameMatch ? decodeHtmlEntities(nameMatch[1].replace(/<[^>]+>/g, '')) : undefined

  const ilvlMatch = foreverBlock.match(/<span class="it-ilvl">Item level\s+(\d+)<\/span>/i)
  const itemLevel = ilvlMatch ? Number(ilvlMatch[1]) : null

  // Extract all tooltip body lines (excluding `it-del`, `it-bonus` set bonuses, `it-set`, and `it-muted`)
  const stats: GearItemStats = {}
  const effectLines: string[] = []
  const tooltipLines: Array<{ kind: 'plain' | 'green' | 'flavor'; text: string }> = []
  let weaponDps: number | null = null
  let hasRandomEnchant = false

  const lineRegex = /<div class="([^"]*it-line[^"]*)">([\s\S]*?)<\/div>/gi
  let match: RegExpExecArray | null
  while ((match = lineRegex.exec(foreverBlock)) !== null) {
    const cls = match[1]
    if (/\bit-del\b|\bit-bonus\b|\bit-set\b|\bit-muted\b/i.test(cls)) continue

    const text = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, ' '))
    if (!text) continue

    if (/random\s+enchantment/i.test(text)) {
      hasRandomEnchant = true
      continue
    }

    const dpsMatch = text.match(/\((\d+(?:\.\d+)?)\s+damage\s+per\s+second\)/i)
    if (dpsMatch) {
      weaponDps = Math.round(Number(dpsMatch[1]) * 10) / 10
      continue
    }

    const isGreen = /\bit-green\b/i.test(cls)
    const isFlavor = /\bit-flavor\b/i.test(cls)
    if (isGreen) {
      tooltipLines.push({ kind: 'green', text })
      const wasStatic = parseStaticCombatLine(text, stats, { isEquipLine: true })
      if (!wasStatic) {
        effectLines.push(text)
      }
    } else if (isFlavor) {
      tooltipLines.push({ kind: 'flavor', text })
    } else {
      if (/^\+\d+\s+(?:strength|agility|intellect|stamina|spirit)\b/i.test(text)) {
        parseStaticCombatLine(text, stats, { isEquipLine: false })
      } else if (
        /^(?:\+\d+\s+(?:all\s+)?(?:fire|frost|shadow|arcane|nature|holy)?\s*resistance|classes:|unique|\d+\s+block\b|\d+\s+charges\b)/i.test(
          text,
        )
      ) {
        if (/^\+\d+\s+(?:all\s+)?(?:fire|frost|shadow|arcane|nature)?\s*resistance/i.test(text)) {
          parseStaticCombatLine(text, stats, { isEquipLine: false })
        }
        tooltipLines.push({ kind: 'plain', text })
      }
    }
  }

  const { effectScope, isUtilityOnly, effectSummary } = classifySpecialEffects(
    effectLines,
    hasAnyCombatStats(stats),
  )

  return {
    id: itemId,
    schemaVersion: ITEM_CACHE_SCHEMA_VERSION,
    name,
    itemLevel,
    weaponDps,
    hasRandomEnchant: hasRandomEnchant || undefined,
    stats,
    effectLines,
    tooltipLines: tooltipLines.length > 0 ? tooltipLines : undefined,
    effectScope,
    isUtilityOnly: isUtilityOnly || undefined,
    effectSummary,
    found: true,
    fetchedAt: nowIso,
  }
}

export async function fetchForeverItemDetails(itemId: number): Promise<ForeverCachedItem> {
  const nowIso = new Date().toISOString()
  if (!Number.isFinite(itemId) || itemId <= 0) {
    return {
      id: itemId,
      itemLevel: null,
      weaponDps: null,
      stats: {},
      effectLines: [],
      effectScope: 'none',
      found: false,
      fetchedAt: nowIso,
    }
  }

  try {
    const res = await fetch(`${FOREVERCHANGES_ORIGIN}/item/${itemId}`, {
      redirect: 'follow',
      cache: 'no-store',
      headers: {
        'User-Agent': 'TURX-Guild-Dashboard/1.0 (WoW Forever Item DB cache)',
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    })

    if (!res.ok) {
      return {
        id: itemId,
        itemLevel: null,
        weaponDps: null,
        stats: {},
        effectLines: [],
        effectScope: 'none',
        found: false,
        fetchedAt: nowIso,
      }
    }

    const html = await res.text()
    return parseForeverChangesHtml(itemId, html)
  } catch {
    return {
      id: itemId,
      itemLevel: null,
      weaponDps: null,
      stats: {},
      effectLines: [],
      effectScope: 'none',
      found: false,
      fetchedAt: nowIso,
    }
  }
}

export function isItemCacheEntryFresh(entry?: ForeverCachedItem | null): boolean {
  if (!entry || !entry.fetchedAt) return false
  if (entry.found && (entry.schemaVersion ?? 1) < ITEM_CACHE_SCHEMA_VERSION) return false
  const age = Date.now() - new Date(entry.fetchedAt).getTime()
  if (!Number.isFinite(age) || age < 0) return false
  const ttl = entry.found ? FOUND_CACHE_TTL_MS : MISSING_CACHE_TTL_MS
  return age < ttl
}

/**
 * Fetches only uncached/stale item IDs from foreverchanges.pro with bounded concurrency & total budget.
 * Already cached IDs cost 0 network calls!
 */
export async function fetchMissingForeverItemsBatch(
  itemIds: number[],
  existingCache: Record<string, ForeverCachedItem>,
  options?: { concurrency?: number; maxNewFetches?: number },
): Promise<Record<string, ForeverCachedItem>> {
  const concurrency = options?.concurrency ?? 6
  const maxNewFetches = options?.maxNewFetches ?? 120

  const uniqueMissing: number[] = []
  const seen = new Set<number>()
  for (const id of itemIds) {
    if (!Number.isFinite(id) || id <= 0 || seen.has(id)) continue
    seen.add(id)
    if (!isItemCacheEntryFresh(existingCache[String(id)])) {
      uniqueMissing.push(id)
    }
  }

  const batch = uniqueMissing.slice(0, maxNewFetches)
  const fetched: Record<string, ForeverCachedItem> = {}
  if (batch.length === 0) return fetched

  let cursor = 0
  async function worker() {
    while (cursor < batch.length) {
      const id = batch[cursor++]
      const entry = await fetchForeverItemDetails(id)
      fetched[String(id)] = entry
    }
  }

  const workerCount = Math.min(concurrency, batch.length)
  await Promise.all(Array.from({ length: workerCount }, () => worker()))
  return fetched
}

/**
 * Computes pure enchant stat contributions from an item's permanent enchant labels
 * so we never lose enchant stats when supplementing missing base item stats from foreverchanges.pro.
 */
function parseEnchantBonusStats(permanentEnchants?: string[]): GearItemStats {
  const bonus: GearItemStats = {}
  for (const enc of permanentEnchants || []) {
    parseStaticCombatLine(enc, bonus, { isEquipLine: false })
  }
  return bonus
}

/**
 * Non-destructively enriches a Blizzard Armory item with persistent foreverchanges.pro data:
 * - Never overwrites random-enchantment rolled stats from Armory
 * - Never loses permanent enchant stats when filling missing Armory weapon SP/Heal
 * - Fills missing real Item Level & classifies Use/Proc special effects accurately
 */
export function enrichArmoryItemWithForeverDb(
  item: ParsedArmoryGearItem,
  cached?: ForeverCachedItem | null,
): {
  item: ParsedArmoryGearItem
  effectScope: SpecialEffectScope
  isUtilityOnly: boolean
  effectSummary?: string
} {
  // Fallback effect classification from Armory's own spell lines if item wasn't in foreverchanges.pro
  const fallbackClassify = () => {
    const rawLines = item.specialEffectLines || []
    const cls = classifySpecialEffects(rawLines, hasAnyCombatStats(item.stats || {}))
    return {
      item,
      effectScope: cls.effectScope,
      isUtilityOnly: cls.isUtilityOnly,
      effectSummary: cls.effectSummary,
    }
  }

  if (!cached || !cached.found) {
    return fallbackClassify()
  }

  const nextItemLevel = item.itemLevel && item.itemLevel > 0 ? item.itemLevel : cached.itemLevel
  const nextWeaponDps = item.weaponDps && item.weaponDps > 0 ? item.weaponDps : cached.weaponDps

  // Random-suffix green items: keep Armory's rolled stats untouched, only adopt real itemLevel & effects
  if (cached.hasRandomEnchant) {
    const mergedItem: ParsedArmoryGearItem = {
      ...item,
      itemLevel: nextItemLevel,
      weaponDps: nextWeaponDps,
      tooltipLines: cached.tooltipLines,
    }
    return {
      item: mergedItem,
      effectScope: cached.effectScope,
      isUtilityOnly: Boolean(cached.isUtilityOnly),
      effectSummary: cached.effectSummary,
    }
  }

  // Supplement missing base stats while preserving permanent enchant bonuses (zero double-counting!)
  const enchantBonus = parseEnchantBonusStats(item.permanentEnchants)
  const mergedStats: GearItemStats = { ...(item.stats || {}) }
  if (item.stats?.schoolSp) {
    mergedStats.schoolSp = { ...item.stats.schoolSp }
  }

  const numericKeys: Array<keyof Omit<GearItemStats, 'schoolSp'>> = [
    'str',
    'agi',
    'int',
    'stam',
    'spirit',
    'ap',
    'rangedAp',
    'sp',
    'heal',
    'mp5',
    'spellPen',
    'hitRating',
    'meleeHitRating',
    'spellHitRating',
    'critRating',
    'meleeCritRating',
    'spellCritRating',
    'hasteRating',
    'meleeHasteRating',
    'spellHasteRating',
    'expRating',
    'defRating',
    'avoidRating',
    'blockValue',
    'armor',
    'fireRes',
    'shadowRes',
    'natureRes',
    'frostRes',
    'arcaneRes',
  ]

  for (const key of numericKeys) {
    const fcVal = cached.stats[key] || 0
    if (fcVal <= 0) continue
    const armoryTotal = mergedStats[key] || 0
    const encVal = enchantBonus[key] || 0
    const armoryBase = Math.max(0, armoryTotal - encVal)
    if (fcVal > armoryBase) {
      mergedStats[key] = fcVal + encVal
    }
  }

  // Merge missing school-specific SP (Shadow/Fire/Frost/Arcane/Nature/Holy)
  if (cached.stats.schoolSp) {
    for (const [sc, fcVal] of Object.entries(cached.stats.schoolSp) as Array<[SpellSchoolKey, number]>) {
      if (!fcVal || fcVal <= 0) continue
      const armoryTotal = mergedStats.schoolSp?.[sc] || 0
      const encVal = enchantBonus.schoolSp?.[sc] || 0
      const armoryBase = Math.max(0, armoryTotal - encVal)
      if (fcVal > armoryBase) {
        if (!mergedStats.schoolSp) mergedStats.schoolSp = {}
        mergedStats.schoolSp[sc] = fcVal + encVal
      }
    }
  }

  // Combine effect classification: re-classify cached lines too so updated static filters take effect immediately
  const effectiveLines =
    cached.effectLines.length > 0 ? cached.effectLines : item.specialEffectLines || []
  const rechecked = classifySpecialEffects(effectiveLines, hasAnyCombatStats(mergedStats))
  const effectScope = rechecked.effectScope
  const isUtilityOnly = rechecked.isUtilityOnly
  const effectSummary = rechecked.effectSummary

  return {
    item: {
      ...item,
      itemLevel: nextItemLevel,
      weaponDps: nextWeaponDps,
      hasSpecialEffect: effectScope !== 'none' && effectScope !== 'utility',
      specialEffectLines: cached.effectLines.length > 0 ? cached.effectLines : item.specialEffectLines,
      tooltipLines: cached.tooltipLines,
      stats: mergedStats,
    },
    effectScope,
    isUtilityOnly,
    effectSummary,
  }
}
