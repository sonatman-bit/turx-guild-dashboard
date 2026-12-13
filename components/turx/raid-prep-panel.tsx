'use client'

import { AlertTriangle, CheckCircle2, Flame, FlaskConical, ShieldAlert, Sparkles } from 'lucide-react'
import { AttunementTrackerPanel } from './attunement-tracker-panel'
import { Badge } from './ui'

const PREP_SECTIONS = [
  {
    title: '1. World Buff & Raid Giriş Kuralları',
    icon: AlertTriangle,
    tone: 'border-rose-500/35 bg-rose-950/15 text-rose-300',
    items: [
      'Barrow Deeps (10) ve Hyjal Summit (20) içinde World Buff’lar ÇALIŞMAZ — girişte otomatik silinir.',
      'Onyxia’s Lair (40) için çantanızda Drakefire Amulet (+15 Fire Resistance) bulunması ZORUNLUDUR.',
      '20:45’te tüm raid üyeleri Discord ses kanalında ve zindan kapısı önünde %100 Repair ile hazır olmalıdır.',
      'RCLootCouncil, Attune ve Deadly Boss Mods (DBM Core) eklentileri CurseForge’dan güncel tutulmalıdır.',
    ],
  },
  {
    title: '2. Tank & Healer Zorunlu Tüketim Paketi',
    icon: FlaskConical,
    tone: 'border-sky-500/35 bg-[#071422] text-sky-300',
    items: [
      'Tanklar: Flask of the Titans, Greater Stoneshield Potion (x10), Rumsey Rum Black Label, Elixir of Superior Defense.',
      'Healerlar: Flask of Distilled Wisdom, Major Mana Potion (x15+), Dark / Demonic Rune (x10), Nightfin Soup + Brilliant Mana Oil.',
      'Cleanse / Decurse / Abolish Poison / Fear Ward atamaları pull öncesi Raid Lideri tarafından sabitlenir.',
    ],
  },
  {
    title: '3. Protection Potion & Direnç Seti',
    icon: Flame,
    tone: 'border-amber-500/35 bg-[#071422] text-amber-300',
    items: [
      'Barrow Deeps: Greater Frost Protection (Chillhowl), Nature/Poison (Tangleclaw & Arrax), Shadow/Arcane (Well of Sorrow & Amethrax).',
      'Hyjal Summit: Greater Nature Protection (The Wild King Dreamfall + Bandalar), Shadow/Arcane Protection (Kathris & Anara).',
      'Onyxia’s Lair: Greater Fire Protection Potion (x4–5 kişi başı) + Fire Resistance Aura/Totem.',
    ],
  },
  {
    title: '4. DPS Standart İksir & Fayda Listesi',
    icon: Sparkles,
    tone: 'border-emerald-500/35 bg-[#071422] text-emerald-300',
    items: [
      'Melee / Hunter: Elixir of the Mongoose, Juju Power / Might, Winterfall Firewater, Elemental Sharpening Stone / Dense Weightstone.',
      'Caster DPS: Flask of Supreme Power, Greater Arcane Elixir, Elixir of Shadow/Frost/Fire Power, Wizard Oil.',
      'Herkes: Heavy Runecloth Bandage (x20), Major Healing Potion (x10), Free Action Potion & Healthstone.',
    ],
  },
]

export function RaidPrepPanel() {
  return (
    <div className="space-y-6">
      {/* Zorunlu Raid Hazırlık Rehberi */}
      <div className="rounded-xl border border-gold/25 bg-gradient-to-br from-[#0b1f35] via-[#081626] to-[#071422] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-gold/50 bg-gold/15 text-gold">Phase 1 Zorunlu Hazırlık</Badge>
              <Badge className="border-rose-500/45 bg-rose-500/15 text-rose-300">
                Barrow & Hyjal: World Buff Yok
              </Badge>
              <Badge className="border-emerald-500/45 bg-emerald-500/10 text-emerald-300">
                Onyxia: Drakefire Amulet Şart
              </Badge>
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-foreground">
              Zorunlu Raid Hazırlığı, İksir & Kapı Kontrol Listesi
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Raid’e eksiksiz çıkmak için aşağıda rolüne uygun iksirleri ve altta lonca Attune eklentisiyle canlı takip edilen kapı anahtarlarını kontrol et.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
            <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
            <span>İhtiyaçlarını Guild Bankası sekmesinden talep edebilirsin</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {PREP_SECTIONS.map((sec) => {
            const Icon = sec.icon
            const headerColor = sec.tone.split(' ').find((c) => c.startsWith('text-')) || 'text-gold'
            const cardFrame = sec.tone.split(' ').filter((c) => !c.startsWith('text-')).join(' ')
            return (
              <div key={sec.title} className={`rounded-xl border p-4 ${cardFrame}`}>
                <h4 className={`flex items-center gap-2 font-display text-sm font-bold uppercase ${headerColor}`}>
                  <Icon className="size-4" />
                  {sec.title}
                </h4>
                <ul className="mt-3 space-y-2">
                  {sec.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-silver/90">
                      <ShieldAlert className={`mt-0.5 size-3.5 shrink-0 ${headerColor}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {/* Live Guild Attunement Tracker */}
      <AttunementTrackerPanel />
    </div>
  )
}
