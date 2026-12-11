import type { WowClass } from './guild-data'
import type { RaidRoleType } from './raid-loot-system'

export type TacticalZone =
  | {
      kind: 'circle'
      x: number
      y: number
      r: number
      tone: 'danger' | 'frost' | 'poison' | 'arcane' | 'safe' | 'gold'
      label?: string
      dashed?: boolean
    }
  | {
      kind: 'cone'
      x: number
      y: number
      angleDeg: number
      spreadDeg: number
      length: number
      tone: 'danger' | 'frost' | 'arcane'
      label?: string
    }

export type TacticalArrow = {
  fromX: number
  fromY: number
  toX: number
  toY: number
  curveX?: number
  curveY?: number
  tone: 'gold' | 'neon' | 'danger' | 'emerald'
  label?: string
}

export type TacticalBossMarker = {
  label: string
  sublabel?: string
  x: number
  y: number
  tone: 'boss' | 'add' | 'totem' | 'object'
}

export type TacticalPlayerSlot = {
  slotId: string
  preferredRole: RaidRoleType
  shortLabel: string
  duty: string
  x: number
  y: number
}

export type BossAbility = {
  name: string
  school: 'Physical' | 'Frost' | 'Nature' | 'Poison' | 'Shadow' | 'Arcane' | 'Multi'
  severity: 'critical' | 'high' | 'medium'
  description: string
  counter: string
}

export type TotemPriorityCard = {
  priority: number
  element: 'Water' | 'Fire' | 'Air' | 'Earth'
  name: string
  badge: string
  marker: string
  effect: string
  howToKill: string
}

export type BarrowBossGuide = {
  id: string
  order: number
  /** Pilot rollout flag: true = active for review, false = upcoming/locked until reviewed */
  published?: boolean
  name: string
  subtitle: string
  wing: 'week1' | 'vordanaar'
  wingLabel: string
  shardDrop?: string
  locationLabel: string
  difficulty: 'Giriş' | 'Orta' | 'Zor' | 'Çok Zor' | 'Final'
  damageSchools: string[]
  recommendedPotions: string[]
  summary: string
  ptrNote?: string
  mapPin: { x: number; y: number }
  arenaImage: string
  arenaLegend: string
  abilities: BossAbility[]
  totemBreakdown?: {
    title: string
    ruleNote: string
    resurgenceNote: string
    totems: TotemPriorityCard[]
  }
  roleDirectives: {
    tank: string[]
    healer: string[]
    melee: string[]
    ranged: string[]
  }
  bossMarkers: TacticalBossMarker[]
  zones: TacticalZone[]
  arrows: TacticalArrow[]
  slots: TacticalPlayerSlot[]
}

export const BARROW_DEEPS_OVERVIEW = {
  title: 'The Barrow Deeps — 10-Man Raid Rehberi',
  subtitle:
    'Mount Hyjal altındaki kadim Gece Elfi hapishanesi (Illidan’ın 10.000 yıl tutulduğu zindan). 2 kanat, 8 boss ve Vord’anaar Kapısı ilerlemesi.',
  roadmapImage: '/images/raids/barrow-deeps/roadmap.jpg',
  facts: [
    { label: 'Oyuncu Sayısı', value: '10 Kişi (Sabit)' },
    { label: 'Giriş Şartı', value: 'Level 60 · Attunement Yok' },
    { label: 'World Bufflar', value: 'ÇALIŞMAZ (İçeride Silinir)' },
    { label: 'İlk Hafta Açık', value: '5 Boss (5 Corrupted Shard)' },
    { label: 'Kapı Arkası', value: '3 Boss (Brooch of the Wardens)' },
    { label: 'Önerilen Kadro', value: '2 Tank · 2–3 Healer · 5–6 DPS' },
  ],
  entrances: [
    { name: 'Mount Hyjal (Ana Giriş)', coords: '~(70, 62)', mapPin: { x: 30, y: 17 }, note: 'Kuzey geçidi — Moon Well / Well of Sorrow rotasına en yakın giriş.' },
    { name: 'Winterspring Girişi', coords: 'Güneybatı geçit', mapPin: { x: 28, y: 85 }, note: 'Güneybatı geçidi — The Watchers Quartermaster (Nelanna Keeneye) Winterspring’dedir.' },
    { name: 'Blackmaw Hold (Azshara)', coords: 'Güney tüneli', mapPin: { x: 50, y: 86 }, note: 'Azshara üzerinden alternatif güney merdiven girişi.' },
  ],
  watchersGate: {
    title: "Vord'anaar Prison Kapısı & Brooch of the Wardens",
    summary:
      "İlk kanattaki 5 boss'tan düşen 5 farklı Corrupted Shard birleştirilerek ve The Watchers (Winterspring — Nelanna Keeneye) itibar gereksinimi tamamlanarak Brooch of the Wardens dövülür. Kapı açıldığında son 3 boss'a (Del'lynar Songwood, Ravus & Darlissa, Sonya Darkhallow) erişilir.",
    shards: [
      { boss: 'Chillhowl', shard: 'Corrupted Chillhowl Shard' },
      { boss: 'Elder Tangleclaw', shard: 'Corrupted Tangleclaw Shard' },
      { boss: 'Khalith & Arrax', shard: 'Corrupted Dreadspinner Shard' },
      { boss: 'Well of Sorrow', shard: 'Corrupted Sorrowful Shard' },
      { boss: 'Amethrax', shard: 'Corrupted Amethrax Shard' },
    ],
  },
  trashWarnings: [
    'Trash mobları çok sert vurur: Tek paket çekin, yanlışlıkla çift paket pull anında wipe getirir — Sheep / Trap / Sap / Fear CC kullanın.',
    '%100 Healing Reduction (iyileştirme sıfırlayan) auralı moblara ve kendini iyileştiren casterlara anında interrupt + focus uygulayın.',
    'Kuzey örümcek bölgesindeki zıplatan mantarlar (bouncy mushrooms) yüksek düşme hasarı verir — kenarlardan kontrollü geçin.',
    'Stealth kıran auralar bulunduğu için Rogue/Druid keşiflerinde mesafeyi koruyun.',
  ],
  prepChecklist: [
    {
      title: 'Flask (Ölümde Silinmez)',
      items: [
        'Tanklar: Flask of the Titans / Stamina Flask',
        'Caster & Healer: Supreme Power / Distilled Wisdom / WoW: Forever Natural Flask',
        'World Buff çalışmadığı için Flask progresyon boyunca en kritik yatırımdır.',
      ],
    },
    {
      title: 'Koruma İksirleri (Greater Protection)',
      items: [
        'Chillhowl → Greater Frost Protection Potion',
        'Elder Tangleclaw & Khalith/Arrax → Greater Nature Protection + Anti-Venom / Elixir of Poison Resistance',
        'Well of Sorrow & Amethrax → Greater Shadow / Arcane Protection Potion',
      ],
    },
    {
      title: 'Elixir, Food & Weapon Oil',
      items: [
        'Rol uyumlu Battle + Guardian Elixir (ölünce silinir — yedekli getirin)',
        'Major Healing / Mana Potion x10+, Dark/Demonic Rune (Healer)',
        'Wizard / Brilliant Mana Oil, Elemental Sharpening Stone, Buff Food & %100 Repair',
      ],
    },
  ],
}

export const BARROW_BOSS_GUIDES: BarrowBossGuide[] = [
  {
    id: 'chillhowl',
    order: 1,
    published: true,
    name: 'Chillhowl',
    subtitle: 'Buz Mağarası Yeti Bossu · 1. Kanat Açılış',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Chillhowl Shard',
    locationLabel: 'Batı Buz Mağarası',
    difficulty: 'Giriş',
    damageSchools: ['Physical', 'Frost'],
    recommendedPotions: ['Greater Frost Protection Potion', 'Major Healing Potion', 'Free Action Potion (Opsiyonel)'],
    summary:
      'Barrow Deeps’in ilk hafta açılış bossu. Yüksek Frost alan hasarı (Blizzard), ani spike vuran Stalagmite Upheaval ve kaçılması gereken Snowball fırlatmalarıyla hareket disiplini ister. En optimum yöntem bossu oda çevresinde saat yönünde (clockwise) çekerek tanklamaktır.',
    mapPin: { x: 14, y: 58 },
    arenaImage: '/images/raids/barrow-deeps/boss-chillhowl.jpg',
    arenaLegend: 'Saat yönünde kiting rotası · Blizzard alanından çık · Snowball için yan adım',
    abilities: [
      {
        name: 'Stalagmite Upheaval',
        school: 'Frost',
        severity: 'critical',
        description: 'Yerden fırlayan buz sarkıtlarıyla ani ve çok yüksek tekli/grup spike hasarı vurur (çıkış gününde hotfix alan en tehlikeli yetenek).',
        counter: 'Cloth/düşük HP oyuncular Stamina buff + Frost Protection ile tamponda durmalı; healerlar herkesi %85+ HP tutmalı.',
      },
      {
        name: 'Blizzard',
        school: 'Frost',
        severity: 'critical',
        description: 'Belirli bir alana sürekli ağır Frost AoE yağdırır; içeride kalanları saniyeler içinde eritir.',
        counter: 'MT bossu saat yönünde bir sonraki temiz noktaya çeker. Healerlar Blizzard öncesinde gruba ön-HoT (Renew/Rejuvenation) dağıtır.',
      },
      {
        name: 'Snowball / Targeted Projectile',
        school: 'Frost',
        severity: 'high',
        description: 'Rastgele oyuncuya doğru yönelen buz kütlesi/kartopu fırlatır.',
        counter: 'Boss’un yüzünü döndüğü yöne dikkat edin; hedef olduğunuzda anında sola/sağa yan adım (sidestep) atın.',
      },
      {
        name: 'Frontal Cleave',
        school: 'Physical',
        severity: 'high',
        description: 'Boss’un önündeki dar konide yüksek fiziksel darbe.',
        counter: 'Melee DPS her zaman arka açıda kalır; MT boss’un yüzünü dış duvara bakar şekilde tutar.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT bossu dış halkanın kenarında, yüzü duvara dönük tutar ve Blizzard çıktıkça saat yönünde bir sonraki temiz alana taşır.',
        'OT ikinci threat pozisyonunda bekler; ani Stalagmite/Blizzard spike’ında taunt veya defensive CD ile destek verir.',
      ],
      healer: [
        'Merkez-iç halkada 30 yard menzil içinde kalın; boss saat yönünde dönerken sizin açınız hep temiz kalır.',
        'Blizzard öncesi gruba ön-HoT (Rejuvenation / Renew) açın; Frost Resistance Aura/Totem kesintisiz aktif olsun.',
      ],
      melee: [
        'Sadece boss’un arka bacağında durun; MT bossu saat yönünde çekerken onunla birlikte akın.',
        'Blizzard’ın kenarında bile beklemeyin; gerekirse 2 saniye DPS bırakıp temiz alana çıkın.',
      ],
      ranged: [
        'İç-orta halkada birbirinizden 6–8 yard ayrık durun (Stalagmite + Snowball için kolay yan adım).',
        'Boss size döndüğünde Snowball fırlatmasını anında yan adımla boşa çıkarın.',
      ],
    },
    bossMarkers: [{ label: 'Chillhowl', sublabel: 'MT Yüzü Duvara', x: 50, y: 24, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 24, angleDeg: -90, spreadDeg: 75, length: 14, tone: 'danger', label: 'Cleave' },
      { kind: 'circle', x: 35, y: 36, r: 8.5, tone: 'frost', label: 'Blizzard', dashed: true },
      { kind: 'circle', x: 50, y: 54, r: 17, tone: 'safe', label: 'Merkez Heal / Ranged Halkası', dashed: true },
    ],
    arrows: [
      { fromX: 55, fromY: 24, toX: 73, toY: 44, curveX: 69, curveY: 26, tone: 'neon', label: 'Saat Yönü Kite' },
      { fromX: 73, fromY: 50, toX: 58, toY: 75, curveX: 73, curveY: 68, tone: 'neon' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Saat yönü kite)', x: 50, y: 12 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Off-Tank (Yedek / Cleave dışı)', x: 40, y: 26 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka ayak DPS', x: 45, y: 39 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka ayak DPS', x: 55, y: 39 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Heal + Ön-HoT', x: 42, y: 55 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid Heal / Frost Aura', x: 58, y: 55 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Destek Heal / Dispel', x: 50, y: 65 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Ranged Spread (Sol)', x: 28, y: 57 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Ranged Spread (Alt)', x: 50, y: 81 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Ranged Spread (Sağ)', x: 70, y: 63 },
    ],
  },
  {
    id: 'elder-tangleclaw',
    order: 2,
    published: true,
    name: 'Elder Tangleclaw',
    subtitle: 'Furbolg Shaman · Elementel Totem & Chain Lightning',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Tangleclaw Shard',
    locationLabel: 'Güneydoğu Korusu',
    difficulty: 'Zor',
    damageSchools: ['Nature', 'Fire', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Major Mana / Healing Potion'],
    summary:
      'İlk kanadın en yüksek hasar baskısı kuran karşılaşmalarından biri (~715.000 HP). Elder Tangleclaw 4 elementten (Su, Ateş, Hava, Toprak) periyodik olarak rastgele 2 Totem indirir, %30 HP’de ise Totemic Resurgence ile 4 totemi AYNI ANDA çıkarır. Chain Lightning için spread durun, asla iki toteme hasar bölmeyin ve direkt hasarla öncelik sırasına göre tek tek eritin.',
    mapPin: { x: 68, y: 78 },
    arenaImage: '/images/raids/barrow-deeps/boss-tangleclaw.jpg',
    arenaLegend: 'Chain Lightning için 10 yard spread · Çıkan 2 Totemde hasar BÖLME, öncelik sırasıyla tek tek kes · %30 HP 4 Totem!',
    abilities: [
      {
        name: 'Elemental Totems (Rastgele 2 Totem)',
        school: 'Multi',
        severity: 'critical',
        description: 'Savaş boyunca periyodik olarak 4 elementten (Su, Ateş, Hava, Toprak) rastgele 2 totem çıkarır. Totemler yüksek HP’lidir ve DoT / Bleed etkilerine karşı dirençli/etkisiz davranabilir.',
        counter: 'Hasarı ASLA iki toteme bölmeyin! Aşağıdaki öncelik tablosuna göre 1. totemi (💀) tüm direkt hasarla 3–4 saniyede indirip 2. toteme (❌) geçin.',
      },
      {
        name: 'Totemic Resurgence (%30 HP Fazı)',
        school: 'Multi',
        severity: 'critical',
        description: 'Boss yaklaşık %30 cana indiğinde 4 elementel totemin TAMAMINI aynı anda sahaya indirir — karşılaşmanın en tehlikeli kırılma anıdır.',
        counter: '%35’ten itibaren tüm DPS burst CD’lerini ve Healer CD’lerini saklayın. 4 totem indiğinde Ateş → Hava → Su → Toprak sırasıyla focus fire yapın.',
      },
      {
        name: 'Chain Lightning',
        school: 'Nature',
        severity: 'critical',
        description: 'Yakın duran oyuncular arasında sıçrayarak artan/katlanan Nature hasarı verir.',
        counter: 'Ranged ve Healerlar oda çevresinde en az 10 yard aralıkla (yarım ay/spread) konumlanır. Melee 2’şer farklı açıda durur.',
      },
      {
        name: 'Frontal Nature Sweep',
        school: 'Nature',
        severity: 'high',
        description: 'Boss’un önündeki konide yüksek Nature + fiziksel darbe.',
        counter: 'Tank bossu her zaman boş duvara çevirir; totem yakına düşerse bossu 10 yard yana çeker.',
      },
    ],
    totemBreakdown: {
      title: '4 Elementel Totem: Özellikler & Kesim Önceliği',
      ruleNote:
        'Altın Kural: Rastgele 2 totem çıktığında hasarı ASLA ikiye bölmeyin — Raid Lideri en öncelikli toteme 💀 işaretler, tüm ekip direkt hasarla (DoT/Bleed etkisiz olabilir!) tek tek eritir.',
      resurgenceNote:
        '%30 HP — Totemic Resurgence: 4 totem AYNI ANDA iner! Burst CD’leri + Healer CD’leri bu an için saklanır ve 1 → 2 → 3 → 4 sırasıyla temizlenir.',
      totems: [
        {
          priority: 1,
          element: 'Fire',
          name: 'Ateş Totemi (Fire Totem)',
          badge: '1. Öncelik · Raid AoE',
          marker: '💀',
          effect: 'Tüm raide sürekli ve artan Fire alan hasarı (pulse AoE) vurur; uzun süre kalırsa healer manasını eritip Chain Lightning ile birleşerek öldürür.',
          howToKill: 'Çıktığı saniye 💀 1. hedef! Hunter, Melee ve direkt büyü atan casterlar (Frostbolt / Shadow Bolt / Direct nuke) anında eritir.',
        },
        {
          priority: 2,
          element: 'Air',
          name: 'Hava / Rüzgar Totemi (Air Totem)',
          badge: '2. Öncelik · Baskı',
          marker: '❌',
          effect: 'Rüzgar/elektrik baskısıyla oyuncu hareket ve büyü atma düzenini bozar, Chain Lightning tehlikesini artırır.',
          howToKill: 'Ateş Totemi yoksa 1. hedef, varsa Ateş biter bitmez anında ❌ 2. hedef olarak 10 yard spread düzenini bozmadan focus fire ile kesilir.',
        },
        {
          priority: 3,
          element: 'Water',
          name: 'Su Totemi (Water Totem)',
          badge: '3. Öncelik · Kontrol',
          marker: '🔺',
          effect: 'Oyuncuları kilitleyen/yavaşlatan kontrol ve savaş temposunu kıran su/iyileştirme baskısı uygular; ayakta kaldıkça ekibi kilitler.',
          howToKill: 'Ateş ve Hava temizlendikten sonra Ranged + fiziksel burst ile hızlıca eritilir; kontrol altındaki oyuncular için dispel/CC kırıcı hazır tutun.',
        },
        {
          priority: 4,
          element: 'Earth',
          name: 'Toprak Totemi (Earth Totem)',
          badge: '4. Öncelik · Tank Baskısı',
          marker: '🟦',
          effect: 'Aktif tank üzerinde ağır fiziksel/sarsıntı baskısı ve yakın alanda hareket kısıtlama (incapacitate/root) oluşturur.',
          howToKill: 'MT bossu Toprak Totemi’nin yakınından 8–10 yard uzağa çeker; diğer üç totem temizlendikten sonra en son kesilir.',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT bossu merkez-kuzeyde gruptan uzağa çevirir; tehlikeli bir totem boss’un dibine düşerse bossu temiz tarafa kaydırır.',
        'OT çıkan totemlere hızlıca vurur (fiziksel hasar büyü bağışıklığını deler!) ve tank baskısı arttığında CD/taunt desteği sağlar.',
      ],
      healer: [
        'Birbirinizden ve Ranged’den 10+ yard ayrık durun ki Chain Lightning healer grubunu vurmasın.',
        'Totemler aktifken oluşan ani raid hasarına karşı healing CD’lerini (Tranquility / Lay on Hands / Innervate) sırayla kullanın.',
      ],
      melee: [
        'Boss’un arkasında biraz açılı durun (Chain Lightning sıçramasını azaltmak için).',
        'Yakına düşen ve büyü bağışıklığı olabilen totemleri 2 saniye içinde kesmek sizin 1 numaralı göreviniz!',
      ],
      ranged: [
        'Odada geniş daire şeklinde 10+ yard spread alın.',
        'Totem spawn anonsuyla birlikte Hunter/Ranged anında uzak toteme switch atar (büyü direnci varsa wand/pet/fiziksel destek).',
      ],
    },
    bossMarkers: [
      { label: 'Elder Tangleclaw', sublabel: 'Merkez-Kuzey', x: 50, y: 34, tone: 'boss' },
      { label: 'Totem #1', sublabel: 'Anında Kes!', x: 31, y: 49, tone: 'totem' },
      { label: 'Totem #2', sublabel: 'Anında Kes!', x: 69, y: 49, tone: 'totem' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 34, angleDeg: -90, spreadDeg: 70, length: 14, tone: 'danger', label: 'Nature Sweep' },
      { kind: 'circle', x: 31, y: 49, r: 7.5, tone: 'gold', dashed: true },
      { kind: 'circle', x: 69, y: 49, r: 7.5, tone: 'gold', dashed: true },
    ],
    arrows: [
      { fromX: 36, fromY: 66, toX: 32, toY: 56, tone: 'gold', label: 'Hard Switch' },
      { fromX: 64, fromY: 66, toX: 68, toY: 56, tone: 'gold', label: 'Hard Switch' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Yüzü Kuzeye)', x: 50, y: 19 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Off-Tank + Yakın Totem', x: 41, y: 34 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Sol Arka + Totem #1', x: 45, y: 48 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Sağ Arka + Totem #2', x: 55, y: 48 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Sol Spread Heal', x: 37, y: 63 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Sağ Spread Heal', x: 63, y: 63 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Orta Spread Heal', x: 50, y: 68 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Uzak + Totem #1', x: 29, y: 74 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Uzak Spread', x: 50, y: 83 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Uzak + Totem #2', x: 71, y: 74 },
    ],
  },
  {
    id: 'khalith-arrax',
    order: 3,
    published: true,
    name: 'Khalith & Broodweaver Arrax',
    subtitle: 'Çift Örümcek · Bağımsız HP, Eşzamanlı Ölüm & Berserker Enrage',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Dreadspinner Shard',
    locationLabel: 'Kuzey Örümcek Tünelleri (Silken Hollow)',
    difficulty: 'Zor',
    damageSchools: ['Poison', 'Physical', 'Nature'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Elixir of Poison Resistance', 'Anti-Venom'],
    summary:
      'İki örümceğin BAĞIMSIZ can havuzuyla (ortak HP YOK!) savaştığı ve AYNI ANDA ölmesi gereken çift boss: Büyük örümcek Broodweaver Arrax sabit tanklanır (ağır zehir + Ruinous Blight), küçük örümcek Khalith the Dreadspinner rastgele oyuncuya Fixate atıp kovalar. Biri erken öldürülürse hayatta kalan boss anında Berserker Rage (+%150 Attack Speed) açıp raidi wipe eder!',
    ptrNote:
      'Canlı Raid Doğrulaması (10 Ara 2026): Can havuzları kesinlikle ortak DEĞİLDİR. Khalith erken ölürse Broodweaver Arrax anında "goes into a berserker rage!" (+%150 Attack Speed, dev kırmızı halka) açar. Optimum kill: İkisini dengeli indirip ilkini %4–5 HP’de durdurun, diğerini de %4–5’e çekip 3–5 saniye içinde aynı anda bitirin.',
    mapPin: { x: 63, y: 22 },
    arenaImage: '/images/raids/barrow-deeps/boss-khalith.jpg',
    arenaLegend: 'BAĞIMSIZ HP — İkisini %4–5’e dengeli indirip AYNI ANDA öldür (Erken kill = +%150 Berserker Enrage!) · Khalith Fixate dış halkada kite',
    abilities: [
      {
        name: 'Berserker Rage / Enrage (Eşzamanlı Ölüm Zorunluluğu)',
        school: 'Physical',
        severity: 'critical',
        description:
          'İki örümceğin can havuzu bağımsızdır. Biri (özellikle küçük örümcek Khalith) diğerinden önce öldürülürse hayatta kalan Broodweaver Arrax "goes into a berserker rage!" uyarısıyla büyür, dev kırmızı halka açar ve +%150 Attack Speed Enrage kazanarak saniyeler içinde raidi wipe eder.',
        counter:
          'DPS iki boss arasında dengeli yönetilir. Biri ~%5 HP’ye gelince üzerindeki DPS KESİLİR (DoT yenilenmez); diğer boss da ~%4–5 HP’ye indirilince iki örümcek 3–5 saniye içinde aynı anda bitirilir.',
      },
      {
        name: 'Broodweaver Arrax — Dreadful Pierce & Ruinous Blight',
        school: 'Poison',
        severity: 'critical',
        description:
          'Büyük örümcek tanka ağır fiziksel + zehir (Dreadful Pierce) vurur, altında geniş tehlikeli kırmızı halka oluşturur ve raid geneline Ruinous Blight DoT baskısı uygular.',
        counter:
          'MT Arrax’ı sabit ve gruptan ayrı tutar; Paladin (Cleanse), Druid (Abolish Poison) ve Shaman (Poison Cleansing Totem) tank ve raid üzerindeki zehirleri anında temizler.',
      },
      {
        name: 'Khalith — Threat Ignore & Fixate',
        school: 'Physical',
        severity: 'critical',
        description: 'Küçük örümcek Khalith tank agro’sunu yok sayar; rastgele bir raid üyesine Fixate ile kilitlenip kovalar.',
        counter: 'Fixate yiyen oyuncu kesinlikle grubun içinden koşmaz — boş dış halkada dairesel kite yapar (yavaşlatma/root + Blessing of Freedom ile destekleyin).',
      },
      {
        name: 'Ceiling Cocoon & Web Patches (Koza / Ağ)',
        school: 'Nature',
        severity: 'high',
        description: 'Zemine yavaşlatan ağlar bırakır; Khalith yakaladığı oyuncuyu koza içine alıp yüksek hasar uygular.',
        counter: 'Ağları dış kenarlara bırakın, orta kiting şeridini temiz tutun. Koza oluşursa Ranged/DPS anında kırar; Healer shield/HoT ile hedefi ayakta tutar.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT büyük örümcek Broodweaver Arrax’ı üst-ortada sabit tutar; zehir/Dreadful Pierce için defensive CD rotasyonu yapar.',
        'OT Arrax’ın yanında yedek threat/add kontrolünde durur; son %5 aşamasında her iki bossun HP farkını Raid Lideri ile takip eder.',
      ],
      healer: [
        'Tank üzerindeki Poison debuff’ı ve raid geneli Ruinous Blight hasarı 1 numaralı öncelik (Abolish Poison / Cleanse / Poison Cleansing Totem).',
        'Khalith’in Fixate hedefini ve olası koza hedefini sürekli HoT/Shield ile ayakta tutun; Arrax’ın kırmızı zemin halkasına girmeyin.',
      ],
      melee: [
        'DPS’i Raid Lideri çağrısına göre Arrax ve Khalith arasında dengeli dağıtın — ilkini %5 HP’de bırakıp (DoT/bleed kesip) diğerini aynı seviyeye çekin!',
        'Khalith size Fixate atarsa dış halkaya kaçıp kite yapın; Arrax’ın kırmızı halkasında gereksiz hasar almayın.',
      ],
      ranged: [
        'Her iki bossun HP yüzdesini Focus Frame ile izleyin: Khalith’i asla Arrax yüksek HP’deyken öldürmeyin (+%150 Berserker Enrage wipe getirir!).',
        'İkisi de %3–5 HP bandına gelince çağrıyla birlikte aynı anda bitirin; koza çıkarsa anında kırın.',
      ],
    },
    bossMarkers: [
      { label: 'Broodweaver Arrax', sublabel: 'MT Sabit · Aynı Anda Öldür!', x: 50, y: 27, tone: 'boss' },
      { label: 'Khalith', sublabel: 'Fixate · %5’te Durdur!', x: 69, y: 52, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 30, y: 36, r: 7, tone: 'poison', label: 'Ağ (Web)', dashed: true },
      { kind: 'circle', x: 70, y: 32, r: 6.5, tone: 'poison', label: 'Ağ', dashed: true },
      { kind: 'circle', x: 50, y: 54, r: 15, tone: 'safe', label: 'Merkez Heal / Koza Menzili', dashed: true },
    ],
    arrows: [
      { fromX: 69, fromY: 59, toX: 52, toY: 82, curveX: 68, curveY: 77, tone: 'emerald', label: 'Fixate Kite (Saat Yönü)' },
      { fromX: 46, fromY: 82, toX: 30, toY: 58, curveX: 31, curveY: 77, tone: 'emerald' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Arrax Ana Tank (Poison!)', x: 50, y: 14 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Off-Tank / Yavru Add', x: 40, y: 27 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arrax Arka DPS', x: 45, y: 40 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arrax Arka DPS', x: 55, y: 40 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal + Poison Cleanse', x: 42, y: 55 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid + Koza Heal', x: 58, y: 55 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Kiter Destek / Freedom', x: 50, y: 64 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Koza Burn / Kite', x: 33, y: 63 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Alt Koza Burn / Kite', x: 50, y: 78 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Koza Burn / Kite', x: 65, y: 68 },
    ],
  },
  {
    id: 'well-of-sorrow',
    order: 4,
    published: true,
    name: 'Well of Sorrow',
    subtitle: 'Yozlaşmış Moon Well · Dalga Event & Ağır Raid AoE',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Sorrowful Shard',
    locationLabel: 'Hyjal Giriş Moon Well Alanı',
    difficulty: 'Çok Zor',
    damageSchools: ['Shadow', 'Arcane', 'Nature'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Greater Arcane Protection Potion', 'Major Mana Potion', 'Dark Rune'],
    summary:
      'Çıkış gecesinin en yüksek wipe oranına sahip duvar bossu! Hyjal girişi tarafındaki Moon Well çevresindeki yozlaşmış slime’ları temizleyerek başlar. Klasik tek mob yerine yoğun raid-wide AoE hasarı ve zamanlayıcılı add/slime dalgalarıyla hem DPS hem Healer mana sınırlarını zorlar.',
    mapPin: { x: 30, y: 50 },
    arenaImage: '/images/raids/barrow-deeps/boss-well-of-sorrow.jpg',
    arenaLegend: '3 kapıdan gelen slime/add dalgalarını Tank+OT toplar · Büyüyen havuzlardan çık · Healer CD rotasyonu zorunlu',
    abilities: [
      {
        name: 'Massive Raid-Wide Sorrow AoE',
        school: 'Shadow',
        severity: 'critical',
        description: 'Tüm 10 kişiye çok yüksek ve kesintisiz alan hasarı vurur; hazırlıksız gruplarda healer manasını hızla tüketir.',
        counter: 'Healerlar büyük CD’leri (Tranquility, Innervate, Divine Favor, Power Infusion) sıraya dizer. Tüm raid Greater Shadow/Arcane Protection + Major Healing Potion kullanır.',
      },
      {
        name: 'Corrupted Slime & Add Waves',
        school: 'Nature',
        severity: 'critical',
        description: 'Kuyu çevresindeki 3 girişten zamanlayıcılı yozlaşmış slime ve add dalgaları gelir; zamanında eritilmezse üst üste binip wipe getirir.',
        counter: 'MT kuzey kapısını, OT güney kapılarını anında toplayıp DPS’in cleave/AoE alanına sokar; tek tek kaçan add bırakılmaz.',
      },
      {
        name: 'Expanding Sorrow Pools',
        school: 'Arcane',
        severity: 'high',
        description: 'Zeminde büyüyen hasar havuzları ve bireysel debufflar oluşturur.',
        counter: 'Havuz çıktığı an kuyu çevresindeki terasta bir sonraki temiz segmente kayın; dispellenebilir debuffları anında temizleyin.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT kuzey kemer kapısından, OT güneybatı/güneydoğu kapılarından gelen add/slime dalgalarını anında toplar ve AoE/cleave için birleştirir.',
        'Gerekirse AoE taunt / stun ile healer’a kaçan slime’ları saniyesinde yakalayın.',
      ],
      healer: [
        'En zor healer sınavı! Pull öncesi mana %100 + Mana Oil + Major Mana Potion/Dark Rune hazır olsun.',
        'AoE dalgalarında CD sırası belirleyin: 1. Dalga Priest/Paladin, 2. Dalga Druid Tranquility, 3. Dalga Pot + Innervate.',
      ],
      melee: [
        'Tankın topladığı add/slime grubuna tam cleave/burst çıkın; zemindeki yozlaşmış havuzlardan anında adım atın.',
        'Kendinizi korumak için Greater Protection Potion + Bandage/Healthstone aktif kullanın.',
      ],
      ranged: [
        'Kuyu çevresindeki taş terasta dengeli dağılın (tüm raid tek havuzun içinde kalmasın).',
        'Add dalgalarında anında AoE/switch çıkın; dalga bitince ana hedefe/kuyuya dönün.',
      ],
    },
    bossMarkers: [
      { label: 'Well of Sorrow', sublabel: 'Merkez Kuyu', x: 50, y: 50, tone: 'object' },
      { label: 'Kuzey Kapısı', sublabel: 'MT Dalga', x: 50, y: 12, tone: 'add' },
      { label: 'Güneybatı Kapısı', sublabel: 'OT Dalga', x: 30, y: 75, tone: 'add' },
      { label: 'Güneydoğu Kapısı', sublabel: 'OT Dalga', x: 70, y: 75, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 12, tone: 'arcane', label: 'Yozlaşmış Kuyu' },
      { kind: 'circle', x: 35, y: 36, r: 6.5, tone: 'danger', label: 'Havuz (Çık!)', dashed: true },
      { kind: 'circle', x: 65, y: 36, r: 6.5, tone: 'danger', label: 'Havuz (Çık!)', dashed: true },
    ],
    arrows: [
      { fromX: 50, fromY: 18, toX: 50, toY: 27, tone: 'danger', label: 'Slime Dalga' },
      { fromX: 34, fromY: 71, toX: 41, toY: 64, tone: 'danger' },
      { fromX: 66, fromY: 71, toX: 59, toY: 64, tone: 'danger' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Kuzey Dalga Toplama', x: 50, y: 29 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Güney Dalga Toplama', x: 42, y: 66 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Add Cleave (Sol)', x: 45, y: 34 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Add Cleave (Sağ)', x: 55, y: 34 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'AoE Heal Rotasyon #1', x: 36, y: 53 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'AoE Heal Rotasyon #2', x: 64, y: 53 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'AoE Heal Rotasyon #3', x: 50, y: 75 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Teras AoE / Switch', x: 29, y: 49 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Teras AoE / Switch', x: 50, y: 84 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Teras AoE / Switch', x: 71, y: 49 },
    ],
  },
  {
    id: 'amethrax',
    order: 5,
    published: true,
    name: 'Amethrax',
    subtitle: 'Mor Kristal Devi · Vord’anaar Kapısı Önü',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Amethrax Shard',
    locationLabel: 'Orta Kristal Salonu (Kapı Önü)',
    difficulty: 'Orta',
    damageSchools: ['Physical', 'Arcane'],
    recommendedPotions: ['Greater Arcane Protection Potion', 'Stoneshield Potion (Tank)', 'Major Healing Potion'],
    summary:
      'Vord’anaar Hapishane Kapısı’nın hemen önündeki dev mor kristal bossu. Ölümcül ön koni saldırısı (Amethyst Cleave), alan boşaltan Amethyst Expulsion ve zamanla güçlenen Amethyst Power mekanikleri nedeniyle temiz tank swap ve gevşek spread pozisyonu ister.',
    mapPin: { x: 50, y: 49 },
    arenaImage: '/images/raids/barrow-deeps/boss-amethrax.jpg',
    arenaLegend: 'Boss’un önü (Amethyst Cleave) KESİN YASAK · Expulsion’da dışa açıl · Tank Swap hazır',
    abilities: [
      {
        name: 'Amethyst Cleave',
        school: 'Physical',
        severity: 'critical',
        description: 'Boss’un önündeki geniş açıda ağır fiziksel + kristal darbesi; zırh kırıcı/stacklenen tank baskısı yaratabilir.',
        counter: 'MT bossu kesinlikle gruptan uzağa (kuzey duvara) çevirir. OT yüksek stack/ağır darbede temiz taunt swap yapar.',
      },
      {
        name: 'Amethyst Expulsion',
        school: 'Arcane',
        severity: 'critical',
        description: 'Kristal enerjisini dalga/alan halinde dışarı boşaltır; üst üste yığılan gruplarda zincirleme hasar vurur.',
        counter: 'Ranged ve Healerlar aralarında 8+ yard mesafe bırakır; Expulsion telegraphed olduğunda melee geri çekilip güvenli alana çıkar.',
      },
      {
        name: 'Amethyst Power & Faz Geçişi',
        school: 'Arcane',
        severity: 'high',
        description: 'Savaş uzadıkça ve belirli HP eşiklerinde boss’un hasar potansiyeli artar; yardımcı kristal/shard mekanikleri tetiklenebilir.',
        counter: 'Faz geçişinde tüm DPS burst CD’lerini (Heroism/Trinket/Recklessness) saklayın; OT olası kristal add’leri anında yakalar.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT bossu salonun üst kısmında kuzeye çevirir; Stoneshield Potion + Shield Block/Defensive CD aktif tutulur.',
        'OT 2. threat’te bekler; tank debuff/ağır vuruşta anında swap yapar ve çıkabilecek kristal shard/add’leri toplar.',
      ],
      healer: [
        'Tanklar çok sert fiziksel + Arcane karışık hasar yer; tank heal’ı kesintisiz tutun.',
        'Expulsion patlamalarında grup HP’sini hızlıca toparlayın, birbirinize yapışmayın.',
      ],
      melee: [
        'Sadece boss’un tam arkasında (180° güvenli açı) vurun — Amethyst Cleave tek atabilir!',
        'Amethyst Expulsion başlarken 2 adım geri açılın, patlama bitince tekrar girin.',
      ],
      ranged: [
        'Salonda yarım daire şeklinde 8–10 yard aralıkla dizilin.',
        'Faz geçişinde boss güçlenmeden (Amethyst Power) burst CD’lerle savaşı temiz bitirin.',
      ],
    },
    bossMarkers: [{ label: 'Amethrax', sublabel: 'Mor Kristal Devi', x: 50, y: 34, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 34, angleDeg: -90, spreadDeg: 85, length: 16, tone: 'danger', label: 'Amethyst Cleave (YASAK)' },
      { kind: 'circle', x: 50, y: 34, r: 13.5, tone: 'arcane', label: 'Expulsion Alanı', dashed: true },
    ],
    arrows: [
      { fromX: 43, fromY: 49, toX: 33, toY: 61, tone: 'gold', label: 'Expulsion Çıkış' },
      { fromX: 57, fromY: 49, toX: 67, toY: 61, tone: 'gold', label: 'Expulsion Çıkış' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Kuzey Duvar)', x: 50, y: 15 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Tank Swap + Shard OT', x: 39, y: 23 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Tam Arka (Cleave Dışı)', x: 45, y: 49 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Tam Arka (Cleave Dışı)', x: 55, y: 49 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT/OT Tank Heal', x: 37, y: 65 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid + Expulsion Heal', x: 63, y: 65 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Destek Heal', x: 50, y: 71 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Spread DPS', x: 29, y: 54 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Alt Spread DPS', x: 50, y: 84 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Spread DPS', x: 71, y: 54 },
    ],
  },
  {
    id: 'dellynar-songwood',
    order: 6,
    published: true,
    name: "Del'lynar Songwood",
    subtitle: "Vord'anaar İç Kanat · Kapı Arkası 1. Boss",
    wing: 'vordanaar',
    wingLabel: "2. Kanat (Vord'anaar Kapısı)",
    locationLabel: "Vord'anaar Prison — Kuzey Salonu",
    difficulty: 'Çok Zor',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Flask (Zorunlu)'],
    summary:
      "Brooch of the Wardens + The Watchers itibarıyla açılan Vord'anaar Hapishanesi’nin ilk karşılaşması. PTR olmadan yayınlandığı için canlı world-first logları geldikçe kesin büyü zamanlayıcıları güncellenecek; mevcut veriler yoğun dispel, hareket ve yüksek 10-man tuning kontrolüne işaret ediyor.",
    ptrNote: "Vord'anaar Kapısı (Brooch of the Wardens + The Watchers itibarı) açıldığında canlı TURX loglarıyla birebir mekanik güncellenecektir.",
    mapPin: { x: 86, y: 37 },
    arenaImage: '/images/raids/barrow-deeps/boss-vordanaar.jpg',
    arenaLegend: "Vord'anaar İç Kanat · Dengeli spread + anlık dispel & interrupt hazırlığı",
    abilities: [
      {
        name: 'Warden Sanctum Pressure (Nature / Arcane)',
        school: 'Multi',
        severity: 'critical',
        description: 'Vord’anaar iç kanadında yüksek büyü hasarı ve debuff baskısı uygulayan ilerleme bossu.',
        counter: 'Tüm dispel sınıfları (Magic / Poison / Curse) tetikte olur; Greater Nature/Arcane Protection yedekte tutulur.',
      },
      {
        name: 'Interrupt & Positioning Check',
        school: 'Arcane',
        severity: 'high',
        description: 'Kesilmesi gereken büyüler ve grup konumlandırma testleri.',
        counter: 'MT + Melee 1-2 interrupt rotasyonu belirler; Ranged/Healer daire çevresinde temiz spread alır.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT bossu merkez mührün kuzey kenarında sabit tutar; OT acil add veya swap için hazır bekler.',
        'Interrupt edilebilir büyüleri kaçırmayın.',
      ],
      healer: [
        'Dispel (Magic/Curse/Poison) önceliği ve yüksek tank/raid iyileştirme ritmi koruyun.',
        'Mana iksirlerini erken döndürün.',
      ],
      melee: [
        'Interrupt rotasyonu kurun (Kick / Pummel / Counterspell / Earth Shock).',
        'Boss’un arka açısında kalın ve yer efektlerinden anında çıkın.',
      ],
      ranged: [
        'Merkez mührün dış halkasında 8+ yard spread durun; çıkabilecek add veya objelere hızlı switch verin.',
      ],
    },
    bossMarkers: [{ label: "Del'lynar Songwood", sublabel: "Vord'anaar", x: 50, y: 36, tone: 'boss' }],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 17, tone: 'gold', label: 'Warden Mührü', dashed: true },
    ],
    arrows: [],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank + Interrupt #1', x: 50, y: 19 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Off-Tank / Add', x: 40, y: 32 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS + Interrupt #2', x: 45, y: 50 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS', x: 55, y: 50 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Heal + Dispel', x: 37, y: 66 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid Heal + Dispel', x: 63, y: 66 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Destek Heal', x: 50, y: 73 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Spread', x: 29, y: 52 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Spread', x: 50, y: 84 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Spread', x: 71, y: 52 },
    ],
  },
  {
    id: 'ravus-darlissa',
    order: 7,
    published: true,
    name: 'Ravus and Darlissa',
    subtitle: 'İkili Council Karşılaşması · Eşzamanlı Tank & Dengeli HP',
    wing: 'vordanaar',
    wingLabel: "2. Kanat (Vord'anaar Kapısı)",
    locationLabel: "Vord'anaar Prison — Doğu Hücreleri",
    difficulty: 'Çok Zor',
    damageSchools: ['Physical', 'Shadow', 'Arcane'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Major Healing / Mana Potion'],
    summary:
      'Tek boss sayılan iki eşli (Council) karşılaşma. Ravus ve Darlissa ayrı tanklanmalı, aralarındaki mesafe/etkileşim kontrol edilmeli ve biri öldüğünde diğerinin enrage/güçlenmesini önlemek için HP’leri dengeli biçimde aynı anda indirilmelidir.',
    ptrNote: "Vord'anaar Kapısı açıldığında Ravus & Darlissa’nın kesin enrage/buff etkileşimleri canlı loglarla teyit edilecektir.",
    mapPin: { x: 86, y: 63 },
    arenaImage: '/images/raids/barrow-deeps/boss-vordanaar.jpg',
    arenaLegend: 'MT = Ravus (Sol) · OT = Darlissa (Sağ) · İki boss’un HP’sini %5 farkla eşzamanlı indir!',
    abilities: [
      {
        name: 'Split-Tank Council Encounter',
        school: 'Physical',
        severity: 'critical',
        description: 'İki boss birlikte savaşır ve ayrı tank kontrolü gerektirir; yakın durduklarında cleave veya sinerji hasarı tehlikelidir.',
        counter: 'MT Ravus’u sol kanatta, OT Darlissa’yı sağ kanatta sabitler; Healerlar merkezden her iki tanka da menzil korur.',
      },
      {
        name: 'Balanced Kill / Partner Enrage Risk',
        school: 'Multi',
        severity: 'critical',
        description: 'İkili karşılaşmalarda biri erken ölürse hayatta kalan partner güçlenebilir/enrage olabilir.',
        counter: 'Raid Lead %20 civarında HP dengelemesi çağırır; iki boss 5–10 saniye aralığında birlikte kesilir.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT sol tarafta Ravus’u, OT sağ tarafta Darlissa’yı tutar; yüzleri dış duvara bakar.',
        'Tank swap mekaniği tetiklenirse iki tank merkezden geçip temiz yer değiştirir.',
      ],
      healer: [
        'İki tank da aynı anda ağır hasar alacağı için H1 → MT (Ravus), H2 → OT (Darlissa), H3 → Raid + çift tank destek şeklinde bölünün.',
      ],
      melee: [
        'Raid Lead çağrısına göre yüksek HP’li boss’a geçiş yaparak iki boss’un canını dengede tutun.',
      ],
      ranged: [
        'Merkez-alt hattan her iki boss’a da multi-DoT / dengeli DPS çıkın; HP farkı %5’i geçerse yüksek olana dönün.',
      ],
    },
    bossMarkers: [
      { label: 'Ravus', sublabel: 'MT (Sol)', x: 34, y: 36, tone: 'boss' },
      { label: 'Darlissa', sublabel: 'OT (Sağ)', x: 66, y: 36, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 34, y: 36, r: 9.5, tone: 'danger', dashed: true },
      { kind: 'circle', x: 66, y: 36, r: 9.5, tone: 'arcane', dashed: true },
    ],
    arrows: [
      { fromX: 41, fromY: 36, toX: 59, toY: 36, tone: 'gold', label: 'HP Dengeli İndir!' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ravus Tank (Sol)', x: 25, y: 24 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Darlissa Tank (Sağ)', x: 75, y: 24 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Ravus DPS / Denge', x: 34, y: 50 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Darlissa DPS / Denge', x: 66, y: 50 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT (Ravus) Heal', x: 38, y: 67 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'OT (Darlissa) Heal', x: 62, y: 67 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Merkez Raid Heal', x: 50, y: 72 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Multi-DoT / Denge (Sol)', x: 30, y: 78 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Multi-DoT / Denge (Orta)', x: 50, y: 84 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Multi-DoT / Denge (Sağ)', x: 70, y: 78 },
    ],
  },
  {
    id: 'sonya-darkhallow',
    order: 8,
    published: true,
    name: 'Sonya Darkhallow',
    subtitle: "Final Boss · Vord'anaar Warden Sanctum",
    wing: 'vordanaar',
    wingLabel: "2. Kanat (Final Boss)",
    locationLabel: "Vord'anaar Prison — En Derin Mührü",
    difficulty: 'Final',
    damageSchools: ['Shadow', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Greater Arcane Protection Potion', 'Flask (Zorunlu)'],
    summary:
      "The Barrow Deeps’in final bossu (Warden temalı çok fazlı son karşılaşma — Darkened Glaive / Sonya Darkhallow's Gold Coin ödülleriyle bağlantılı). Yoğun hareket kontrolü, faz geçişleri ve son faz DPS yarışı ile tüm 10-man kadrosunun koordinasyonunu test eder.",
    ptrNote: "Vord'anaar Kapısı açıldığında Sonya Darkhallow’un tam faz zamanlayıcıları ve kesin yetenek listesi canlı TURX loglarıyla anında güncellenecektir.",
    mapPin: { x: 92, y: 50 },
    arenaImage: '/images/raids/barrow-deeps/boss-vordanaar.jpg',
    arenaLegend: 'Çok fazlı Final Boss · Merkez Warden Mührü etrafında disiplinli spread + son faz tam burst',
    abilities: [
      {
        name: 'Warden Glaive & Shadow Strikes',
        school: 'Shadow',
        severity: 'critical',
        description: 'Warden temalı yüksek fiziksel + Shadow glaive saldırıları ve tank baskısı.',
        counter: 'MT + OT defensive CD paylaşımı ve gerekirse tank swap; Greater Shadow Protection aktif.',
      },
      {
        name: 'Multi-Phase Movement & Prison Mechanics',
        school: 'Arcane',
        severity: 'critical',
        description: 'Faz geçişlerinde alan kısıtlama, hareket zorunluluğu ve yüksek raid hasarı.',
        counter: 'Merkez Warden çemberi etrafında 4 bölgeye ayrık dizilim; faz geçişlerinde grup stack/spread çağrısına anında uyulur.',
      },
      {
        name: 'Final Phase DPS Check',
        school: 'Multi',
        severity: 'high',
        description: 'Savaş ilerledikçe artan baskı altında hızlı infaz (Execute) gerektirir.',
        counter: 'Tüm büyük DPS CD’lerini ve ikinci iksir/trinket döngüsünü son faza saklayın.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT bossu merkez mührün üst kenarında kontrol eder; OT faz geçişi add’leri ve acil tank swap için hazır durur.',
      ],
      healer: [
        'Çok fazlı uzun savaş: İlk fazlarda mana koruyun, son faz baskısı için büyük healing CD’lerini ve Mana Potion’ı saklayın.',
      ],
      melee: [
        'Glaive cleave açısından uzak durup arka pozisyonu koruyun; hareket fazlarında anında pozisyon yenileyin.',
      ],
      ranged: [
        'Warden çemberinin dış halkasında temiz spread alın; son fazda tüm burst CD’lerle savaşı bitirin.',
      ],
    },
    bossMarkers: [{ label: 'Sonya Darkhallow', sublabel: 'FINAL BOSS', x: 50, y: 36, tone: 'boss' }],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 19, tone: 'gold', label: 'Warden Sanctum Halkası', dashed: true },
      { kind: 'cone', x: 50, y: 36, angleDeg: -90, spreadDeg: 78, length: 14, tone: 'danger', label: 'Glaive Ön Açı' },
    ],
    arrows: [
      { fromX: 31, fromY: 64, toX: 43, toY: 55, tone: 'neon', label: 'Faz Geçişi' },
      { fromX: 69, fromY: 64, toX: 57, toY: 55, tone: 'neon', label: 'Faz Geçişi' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Kuzey Mührü)', x: 50, y: 17 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Off-Tank / Faz Add', x: 40, y: 29 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS (Sol)', x: 45, y: 50 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS (Sağ)', x: 55, y: 50 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal / CD #1', x: 37, y: 66 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid Heal / CD #2', x: 63, y: 66 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Destek / Dispel', x: 50, y: 73 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Dış Halka DPS', x: 27, y: 51 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Dış Halka DPS', x: 50, y: 85 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Dış Halka DPS', x: 73, y: 51 },
    ],
  },
]

export type LiveRosterPlayer = {
  id: string
  characterName: string
  wowClass: WowClass
  spec: string
  role: RaidRoleType
  level?: number
}

export type PlacedPlayer = {
  slot: TacticalPlayerSlot
  player: LiveRosterPlayer | null
}

/**
 * Maps real live raid roster players (e.g. Kırmızı Takım) onto a boss's 10 tactical slots.
 * Matches exact role first (TANK -> HEALER -> MELEE -> RANGED), then gracefully places any
 * overflow roles (e.g. 6 DPS in a 2T/2H/6D comp) into open remaining slots so every player appears!
 */
export function placeRosterOnBoss(
  slots: TacticalPlayerSlot[],
  players: LiveRosterPlayer[],
): PlacedPlayer[] {
  const remaining = [...players]
  const assigned = new Map<string, LiveRosterPlayer | null>()

  // Pass 1: exact role match
  for (const slot of slots) {
    const idx = remaining.findIndex((p) => p.role === slot.preferredRole)
    if (idx >= 0) {
      assigned.set(slot.slotId, remaining.splice(idx, 1)[0])
    } else {
      assigned.set(slot.slotId, null)
    }
  }

  // Pass 2: place any remaining players (e.g. 4th Ranged or 3rd Melee when team runs 2 Healers instead of 3)
  const fallbackOrder: Record<RaidRoleType, RaidRoleType[]> = {
    RANGED: ['HEALER', 'MELEE', 'TANK'],
    MELEE: ['TANK', 'RANGED', 'HEALER'],
    HEALER: ['RANGED', 'MELEE', 'TANK'],
    TANK: ['MELEE', 'HEALER', 'RANGED'],
  }

  for (const p of remaining) {
    const prefs = fallbackOrder[p.role] || ['RANGED', 'MELEE', 'HEALER', 'TANK']
    let placed = false
    for (const targetRole of prefs) {
      const openSlot = slots.find((s) => s.preferredRole === targetRole && !assigned.get(s.slotId))
      if (openSlot) {
        assigned.set(openSlot.slotId, p)
        placed = true
        break
      }
    }
    if (!placed) {
      const anyOpen = slots.find((s) => !assigned.get(s.slotId))
      if (anyOpen) assigned.set(anyOpen.slotId, p)
    }
  }

  // Pass 3: adjust display label/duty when a player fills an overflow slot of another role (e.g. 4th Ranged in H3 slot on 2-Healer comp)
  const roleCounter: Record<RaidRoleType, number> = { TANK: 0, HEALER: 0, MELEE: 0, RANGED: 0 }
  const rolePrefix: Record<RaidRoleType, string> = { TANK: 'T', HEALER: 'H', MELEE: 'M', RANGED: 'R' }
  const overflowDuty: Record<RaidRoleType, string> = {
    TANK: 'Yedek Tank / Add',
    HEALER: 'Destek Healer',
    MELEE: 'Melee DPS',
    RANGED: 'Ranged DPS (Spread)',
  }

  return slots.map((slot) => {
    const player = assigned.get(slot.slotId) ?? null
    if (!player) return { slot, player: null }
    roleCounter[player.role] += 1
    if (player.role === slot.preferredRole) {
      return { slot, player }
    }
    const shortLabel =
      player.role === 'TANK'
        ? roleCounter.TANK === 1
          ? 'MT'
          : 'OT'
        : `${rolePrefix[player.role]}${roleCounter[player.role]}`
    return {
      slot: {
        ...slot,
        shortLabel,
        duty: overflowDuty[player.role],
      },
      player,
    }
  })
}

/**
 * Generates tailored class-utility callouts specifically for the active live team on a given boss!
 */
export function buildTeamUtilityCallouts(
  bossId: string,
  players: LiveRosterPlayer[],
): Array<{ roleTag: string; players: string[]; note: string }> {
  const byClass = (cls: WowClass) => players.filter((p) => p.wowClass === cls).map((p) => p.characterName)
  const paladins = byClass('Paladin')
  const shamans = byClass('Shaman')
  const druids = byClass('Druid')
  const priests = byClass('Priest')
  const hunters = byClass('Hunter')
  const mages = byClass('Mage')
  const warlocks = byClass('Warlock')
  const rogues = byClass('Rogue')
  const warriors = byClass('Warrior')

  const out: Array<{ roleTag: string; players: string[]; note: string }> = []

  if (bossId === 'chillhowl') {
    if (paladins.length || shamans.length) {
      out.push({
        roleTag: 'Frost Resistance',
        players: [...paladins, ...shamans],
        note: 'Frost Resistance Aura / Totem tüm savaş boyunca aktif tutulmalı.',
      })
    }
    if (druids.length || priests.length) {
      out.push({
        roleTag: 'Blizzard Ön-HoT',
        players: [...druids, ...priests],
        note: 'Blizzard öncesinde gruba Rejuvenation / Renew + Power Word: Shield dağıtın.',
      })
    }
    if (mages.length || warlocks.length || priests.length) {
      out.push({
        roleTag: 'Stalagmite Güvenliği',
        players: [...mages, ...warlocks, ...priests],
        note: 'Düşük HP/Cloth olarak Stamina buff + Frost Protection ile %85+ HP bandında kalın.',
      })
    }
  } else if (bossId === 'elder-tangleclaw') {
    const physTotemKillers = [...hunters, ...rogues, ...warriors]
    if (physTotemKillers.length) {
      out.push({
        roleTag: '1. Öncelik Totem Kesimi (Fiziksel)',
        players: physTotemKillers,
        note: 'Elementel totemler büyü bağışıklığı taşıyabilir — çıkar çıkmaz anında hard-switch atın!',
      })
    }
    if (shamans.length || hunters.length) {
      out.push({
        roleTag: 'Nature Resistance',
        players: [...shamans, ...hunters],
        note: 'Nature Resistance Totem / Aspect of the Wild ile Chain Lightning hasarını kırın.',
      })
    }
  } else if (bossId === 'khalith-arrax') {
    const poisonCleanse = [...paladins, ...druids, ...shamans]
    if (poisonCleanse.length) {
      out.push({
        roleTag: 'Poison Cleanse (Arrax Tank)',
        players: poisonCleanse,
        note: 'Cleanse / Abolish Poison / Poison Cleansing Totem ile MT üzerindeki zehri anında silin.',
      })
    }
    if (paladins.length) {
      out.push({
        roleTag: 'Blessing of Freedom',
        players: paladins,
        note: 'Khalith’in kovaladığı oyuncu ağa (Web) takılırsa anında Blessing of Freedom atın.',
      })
    }
    const cocoonBurn = [...hunters, ...mages, ...warlocks]
    if (cocoonBurn.length) {
      out.push({
        roleTag: 'Tavan Kozası Anlık Kırma',
        players: cocoonBurn,
        note: 'Ceiling Cocoon çıktığı saniye tüm DPS kozaya dönüp oyuncuyu kurtarır.',
      })
    }
  } else if (bossId === 'well-of-sorrow') {
    const aoeCrew = [...mages, ...warlocks, ...hunters]
    if (aoeCrew.length) {
      out.push({
        roleTag: 'Slime / Add Dalga AoE',
        players: aoeCrew,
        note: 'MT+OT’nin topladığı dalgaları birikmeden AoE / Cleave ile anında eritin.',
      })
    }
    const cdHealers = [...priests, ...druids, ...paladins, ...shamans].filter((name) =>
      players.some((p) => p.characterName === name && p.role === 'HEALER'),
    )
    if (cdHealers.length) {
      out.push({
        roleTag: 'AoE Heal CD Rotasyonu',
        players: cdHealers,
        note: 'Büyük AoE dalgaları için Tranquility / Innervate / Divine Favor sırasını pull öncesi netleştirin.',
      })
    }
    if (priests.length) {
      out.push({
        roleTag: 'Shadow Protection',
        players: priests,
        note: 'Prayer of Shadow Protection tüm raid üzerinde yenilenmiş olsun.',
      })
    }
  } else if (bossId === 'amethrax') {
    const tanks = players.filter((p) => p.role === 'TANK').map((p) => p.characterName)
    if (tanks.length) {
      out.push({
        roleTag: 'Amethyst Cleave & Swap',
        players: tanks,
        note: 'Boss’u kuzey duvara çevirin; ağır debuff/vuruşta temiz taunt swap uygulayın.',
      })
    }
    if (mages.length || druids.length) {
      out.push({
        roleTag: 'Arcane Buff & Hareket',
        players: [...mages, ...druids],
        note: 'Amplify/Dampen & Blink/Shape ile Amethyst Expulsion’da sıfır hasar alın.',
      })
    }
  } else {
    const interrupters = [...warriors, ...rogues, ...shamans, ...mages]
    if (interrupters.length) {
      out.push({
        roleTag: 'Interrupt Rotasyonu',
        players: interrupters,
        note: 'Pummel / Kick / Earth Shock / Counterspell sırasını pull öncesi 1-2 şeklinde bölüşün.',
      })
    }
    const dispellers = [...priests, ...paladins, ...druids, ...mages]
    if (dispellers.length) {
      out.push({
        roleTag: 'Dispel / Decurse',
        players: dispellers,
        note: 'Magic / Curse / Poison debuffları için anında temizlik sorumluluğu alın.',
      })
    }
  }

  return out
}
