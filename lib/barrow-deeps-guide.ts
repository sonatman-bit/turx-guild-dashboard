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
  castInfo?: string
  damageNote?: string
  telegraph?: string
  dispellable?: 'magic' | 'poison' | 'disease' | 'curse' | 'none'
  wowheadUrl?: string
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
  updatedDate?: string
  wowheadNpcUrl?: string
  quickMeta?: Array<{ label: string; value: string }>
  wipeCondition?: string
  abilitiesIntro?: string
  fightLoop?: {
    title: string
    subtitle?: string
    steps: Array<{ step: number; title: string; detail: string; badge?: string }>
    footerNote?: string
  }
  mapPin: { x: number; y: number }
  arenaImage: string
  arenaLegend: string
  abilities: BossAbility[]
  faq?: Array<{ question: string; answer: string }>
  notableLoot?: {
    summary: string
    items: Array<{
      name: string
      slot: string
      stats: string
      ilvl?: number
      rarity?: 'epic' | 'rare'
      wowheadUrl?: string
    }>
  }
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Chillhowl',
    subtitle: 'Buz Mağarası Yeti Bossu · 1. Kanat Açılış',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Chillhowl Shard',
    locationLabel: 'Batı Buz Mağarası',
    difficulty: 'Giriş',
    damageSchools: ['Physical', 'Frost'],
    recommendedPotions: ['Greater Frost Protection Potion', 'Major Healing Potion', 'Free Action Potion (Opsiyonel)'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Hasar Tipi', value: 'Frost & Physical' },
      { label: 'Kritik Pozisyon', value: 'Saat Yönü Kite + Spread' },
      { label: 'Dispel / Swap', value: 'Tank Swap (Bitter Cold)' },
      { label: 'Denge', value: 'Post-Nerf (-%10 Blizzard)' },
    ],
    wipeCondition:
      'İç içe durup Stalagmite Upheaval veya Snowlder Toss’tan çifte hasar yemek ya da Blizzard altında kalmak (MT bossu sürekli saat yönünde temiz alana çekmezse melee erir).',
    summary:
      'Barrow Deeps’in ilk hafta açılış bossu. Post-nerf yamasında Blizzard alan hasarı %10 azaltılmış olsa da Stalagmite Upheaval spike’ı, hedef odaklı fırlatmalar ve Bitter Cold tank swap mekaniği hâlâ hareket disiplini ister. En temiz strateji bossu arena dış çemberinde saat yönünde (clockwise) çekerek tanklamaktır.',
    abilitiesIntro:
      'Aşağıdaki tablo Chillhowl’un oyun içi İngilizce yetenek adlarını ve canlı post-nerf verilerine göre Türkçe hayatta kalma çözümlerini özetler:',
    mapPin: { x: 14, y: 58 },
    arenaImage: '/images/raids/barrow-deeps/boss-chillhowl.jpg',
    arenaLegend: 'Saat yönünde kiting rotası · 1 temsili Blizzard alanı · Snowlder Toss için yan adım',
    abilities: [
      {
        name: 'Stalagmite Upheaval',
        school: 'Frost',
        severity: 'critical',
        castInfo: 'Anlık / Çoklu Hedef',
        damageNote: 'Yüksek Frost Spike',
        telegraph: 'Oyuncuların altından çıkan keskin buz sarkıtı halkaları',
        dispellable: 'none',
        description:
          'Rastgele oyuncuların altında yerden fırlayan buz sarkıtları tetikler. Bitişik duran oyuncular birden fazla patlamadan çifte hasar alarak tek yiyebilir.',
        counter:
          'Herkes en az 6–8 yard spread durur; Cloth ve düşük HP oyuncular Greater Frost Protection Potion + Stamina buff ile %85+ HP bandında tutulur.',
      },
      {
        name: 'Blizzard',
        school: 'Frost',
        severity: 'critical',
        castInfo: 'Periyodik Alan',
        damageNote: 'Post-Nerf -%10 Frost DoT',
        telegraph: 'Düşen buz parçacıkları ve yerde parlayan dairesel buz fırtınası',
        dispellable: 'none',
        description:
          'Odanın bir bölgesine sürekli ağır Frost AoE yağdırır; post-nerf ile hasarı %10 azaltılsa da içeride 2–3 saniyeden fazla kalanları hızla eritir.',
        counter:
          'MT bossu saat yönünde bir sonraki temiz duvara çeker. Healerlar Blizzard öncesinde gruba ön-HoT (Renew / Rejuvenation) dağıtır.',
      },
      {
        name: 'Snowlder Toss',
        school: 'Frost',
        severity: 'high',
        castInfo: 'Hedef Odaklı Fırlatma',
        damageNote: 'Orta-Yüksek Frost + Knockback',
        telegraph: 'Boss’un hedefe dönüp dev buz/kartopu fırlatma animasyonu',
        dispellable: 'none',
        description:
          'Rastgele bir ranged/healer oyuncusuna yüksek hızlı buz kütlesi fırlatır; çarptığı hedefin çevresindekilere de sıçrayabilir.',
        counter:
          'Boss’un yüzünü döndüğü yöne dikkat edin; hedef olduğunuz an sola/sağa yan adım (sidestep) atarak mermiyi boşa çıkarın.',
      },
      {
        name: 'Bitter Cold',
        school: 'Physical',
        severity: 'high',
        castInfo: 'Tank Debuffı + Rime Slam',
        damageNote: 'Fiziksel Cleave + Soğuk Baskısı',
        telegraph: 'Ön konide buzlu savurma (Rime Slam) ve biriken tank debuff’ı',
        dispellable: 'none',
        description:
          'MT üzerinde biriken Frost/fiziksel baskı kuran Bitter Cold ve önündeki dar koniyi vuran ağır Rime Slam darbesi uygular.',
        counter:
          'MT bossu dış duvara bakar şekilde tutar; melee her zaman arka ayakta kalır. OT yüksek stackte veya ağır slam sonrası temiz taunt swap yapar.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Saat Yönü Kite Ritmi)',
      subtitle: 'Arena dış çemberini temiz tutarak 4 adımlı sürekli akış kurun.',
      steps: [
        {
          step: 1,
          title: 'Dış Duvar Çekilişi (Pull)',
          detail: 'MT Chillhowl’u kuzey dış duvara çevirir; Ranged ve Healerlar merkez iç halkada 6–8 yard spread yerleşir.',
          badge: 'Açılış',
        },
        {
          step: 2,
          title: 'Blizzard Rotasyonu',
          detail: 'Mevcut konuma Blizzard indiğinde MT bossu duraksamadan saat yönünde bir sonraki temiz duvar segmentine taşır.',
          badge: 'Kite',
        },
        {
          step: 3,
          title: 'Stalagmite & Snowlder Kontrolü',
          detail: 'Sarkıt uyarısında üst üste gelmeyin; boss size dönüp Snowlder Toss attığında 2 adım yana kaçın.',
          badge: 'Hayatta Kalma',
        },
        {
          step: 4,
          title: 'Bitter Cold Swap & Bitiş',
          detail: 'OT Bitter Cold stacklerinde threat’i devralır; Frost Protection tazelenerek boss temiz şekilde indirilir.',
          badge: 'Swap',
        },
      ],
      footerNote: 'Melee DPS her zaman MT ile birlikte saat yönünde akmalı, asla boss’un ön konisinden kesmemelidir.',
    },
    roleDirectives: {
      tank: [
        'MT bossu dış halkanın kenarında, yüzü duvara dönük tutar ve Blizzard çıktıkça saat yönünde bir sonraki temiz alana taşır.',
        'OT 2. threat’te bekler; Bitter Cold stackleri yükseldiğinde veya Stalagmite/Rime Slam spike’ında temiz swap yapar.',
      ],
      healer: [
        'Merkez-iç halkada 30 yard menzil içinde kalın; boss saat yönünde dönerken açınız hep temiz kalır.',
        'Blizzard öncesi gruba ön-HoT (Rejuvenation / Renew) açın; Frost Resistance Aura/Totem kesintisiz aktif olsun.',
      ],
      melee: [
        'Sadece boss’un arka bacağında durun; MT bossu saat yönünde çekerken onunla birlikte akın.',
        'Blizzard kenarında DPS için beklemeyin; 2 saniye geri açılıp temiz alana geçin.',
      ],
      ranged: [
        'İç-orta halkada birbirinizden 6–8 yard ayrık durun (Stalagmite Upheaval’dan çifte hasar yememek için).',
        'Boss size döndüğünde Snowlder Toss’u anında yan adımla boşa çıkarın.',
      ],
    },
    faq: [
      {
        question: 'Soru: Blizzard çıktığında DPS kesmeden kenarında beklemek güvenli mi?',
        answer:
          'Hayır. Post-nerf’te %10 düşmüş olsa bile Blizzard + anlık bir Stalagmite Upheaval kombini cloth/leather oyuncuları saniyeler içinde öldürür. MT hareket ettiği an birlikte kayın.',
      },
      {
        question: 'Soru: Tek tankla kesilebilir mi, yoksa 2 tank şart mı?',
        answer:
          'Çok yüksek Frost gear’ı ile teorik olarak mümkün görünse de Bitter Cold ve Rime Slam kombosu risklidir; 2 tanklı güvenli swap çok daha temizdir.',
      },
    ],
    notableLoot: {
      summary: '1. Kanat açılış bossu: Giriş seviyesi Barrow Deeps zırh/silah parçaları ve Corrupted Chillhowl Shard düşürür.',
      items: [
        {
          name: 'Corrupted Chillhowl Shard',
          slot: 'Quest / Kanat Parçası',
          stats: 'The Barrow Deeps ilerleme ve görev parçası (1. Kanat)',
          rarity: 'epic',
        },
        {
          name: 'Frost-Rimed Yeti Hide & Silahları',
          slot: 'Bireysel Boss Loot',
          stats: '10-man Naxx-öncesi/Tier geçişi Frost/Physical odaklı epik parçalar',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [{ label: 'Chillhowl', sublabel: 'MT Yüzü Duvara', x: 50, y: 24, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 24, angleDeg: -90, spreadDeg: 75, length: 14, tone: 'danger', label: 'Rime Slam' },
      { kind: 'circle', x: 35, y: 36, r: 8.5, tone: 'frost', label: 'Blizzard', dashed: true },
      { kind: 'circle', x: 50, y: 54, r: 17, tone: 'safe', label: 'Merkez Spread Halkası', dashed: true },
    ],
    arrows: [
      { fromX: 55, fromY: 24, toX: 73, toY: 44, curveX: 69, curveY: 26, tone: 'neon', label: 'Saat Yönü Kite' },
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Elder Tangleclaw',
    subtitle: 'Furbolg Shaman · Elementel Totem & Chain Lightning',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Tangleclaw Shard',
    locationLabel: 'Güneydoğu Korusu',
    difficulty: 'Zor',
    damageSchools: ['Nature', 'Fire', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Fire Protection Potion', 'Major Mana / Healing Potion'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Boss HP', value: '~715.000 HP' },
      { label: 'Totem Sırası', value: 'Ateş → Hava → Su → Toprak' },
      { label: 'Pozisyon', value: '10 Yard Spread (Chain)' },
      { label: 'Kırılma Anı', value: '%30 HP Totemic Resurgence' },
    ],
    wipeCondition:
      'Çıkan iki toteme hasar bölmek veya yanlışlıkla DoT/Bleed bağışıklığını zorlamak totemleri geciktirir; %30 HP’deki Totemic Resurgence anında 4 totem sırayla eritilmezse Chain Lightning + Ateş AoE raidi siler.',
    summary:
      'İlk kanadın en yüksek hasar baskısı kuran karşılaşmalarından biri (~715.000 HP). Elder Tangleclaw 4 elementten (Ateş, Hava, Su, Toprak) periyodik olarak rastgele 2 Totem indirir, %30 HP’de ise Totemic Resurgence ile 4 totemi AYNI ANDA çıkarır. Chain Lightning için 10 yard spread durun, DoT/Bleed bağışıklığı yüzünden direkt hasarla Ateş → Hava → Su → Toprak sırasını izleyin.',
    abilitiesIntro:
      'Elder Tangleclaw’un oyun içi İngilizce büyü adları, Totem matrisi ve Türkçe çözümleri:',
    mapPin: { x: 68, y: 78 },
    arenaImage: '/images/raids/barrow-deeps/boss-tangleclaw.jpg',
    arenaLegend: 'Chain Lightning 10 yd spread · 1 temsili Totem işareti (Hasar bölme, Ateş→Hava→Su→Toprak)',
    abilities: [
      {
        name: 'Elemental Totems',
        school: 'Multi',
        severity: 'critical',
        castInfo: 'Periyodik 2 Rastgele Totem',
        damageNote: 'DoT / Bleed Bağışıklığı!',
        telegraph: 'Koruda parlayan 2 elementel totem sütunu',
        dispellable: 'none',
        description:
          'Savaş boyunca 4 elementten rastgele 2 totem çıkarır. Totemler DoT ve Bleed etkilerine karşı bağışıktır/etkisiz kalır; sadece direkt fiziksel ve direkt büyü hasarı eritir.',
        counter:
          'Hasarı ASLA iki toteme bölmeyin! Ateş → Hava → Su → Toprak öncelik sırasıyla 1. totemi (💀) direkt hasarla 3–4 saniyede indirip 2. toteme (❌) geçin.',
      },
      {
        name: 'Totemic Resurgence',
        school: 'Multi',
        severity: 'critical',
        castInfo: '%30 HP Faz Geçişi',
        damageNote: '4 Totem Aynı Anda!',
        telegraph: '%30 HP’de dört köşeye birden inen 4 totem halkası',
        dispellable: 'none',
        description:
          'Boss %30 HP’ye indiğinde Ateş, Hava, Su ve Toprak totemlerinin TAMAMINI aynı anda sahaya indirir — karşılaşmanın asıl DPS/Heal testidir.',
        counter:
          '%35’ten itibaren DPS ve Healer CD’lerini saklayın. 4 totem indiği saniye Heroism + burst ile Ateş → Hava → Su → Toprak sırasıyla focus fire yapın.',
      },
      {
        name: 'Chain Lightning',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Sık Tekrarlanan Zincir',
        damageNote: 'Katlanan Nature Sıçraması',
        telegraph: 'Boss’un elinde toplanan yeşil-mavi elektrik yükü',
        dispellable: 'none',
        description:
          '5 yard içindeki oyuncular arasında sıçrayarak her sıçramada hasarı katlar; bitişik duran healer ve ranged grubunu tek nefeste eritebilir.',
        counter:
          'Ranged ve Healerlar arena çevresinde en az 10 yard aralıkla (yarım daire spread) durur; melee iki ayrı arka açıda konumlanır.',
      },
      {
        name: 'Frontal Nature Sweep',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Ön Koni Darbesi',
        damageNote: 'Fiziksel + Nature Cleave',
        telegraph: 'Kuzey ön konisinde doğa savurması',
        dispellable: 'none',
        description:
          'Boss’un önündeki koniye ağır fiziksel + Nature darbesi indirir.',
        counter:
          'MT bossu her zaman boş kuzey duvarına çevirir; totem yakına düşerse bossu 10 yard temiz alana kaydırır.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Totem Öncelik Disiplini)',
      subtitle: '10 yard spread’i bozmadan iki totemi tek tek, %30’da dört totemi sırayla eritin.',
      steps: [
        {
          step: 1,
          title: '10 Yard Spread Açılışı',
          detail: 'MT bossu kuzey kenara çevirir; Ranged ve Healerlar koruda 10+ yard aralıkla yarım ay dizilir.',
          badge: 'Spread',
        },
        {
          step: 2,
          title: 'Tek Hedef Totem İnfazı',
          detail: '2 totem indiğinde Ateş → Hava → Su → Toprak sırasıyla 💀 işaretlenen 1. toteme tüm direkt hasar döner (DoT atma!).',
          badge: 'Focus Fire',
        },
        {
          step: 3,
          title: '%30 HP Totemic Resurgence',
          detail: '4 totem aynı anda inince defensive/healing CD’ler açılır; aynı sırayla tek tek kesilip boss bitirilir.',
          badge: 'Kritik Faz',
        },
      ],
      footerNote: 'DoT ve Bleed efektleri totemlerde işlemediği için Warlock/SpR/Feral/Rogue doğrudan direkt vuruş/büyü rotasyonuna geçmelidir.',
    },
    totemBreakdown: {
      title: '4 Elementel Totem: Özellikler & Kesim Önceliği',
      ruleNote:
        'Altın Kural: Rastgele 2 totem çıktığında hasarı ASLA ikiye bölmeyin — Raid Lideri en öncelikli toteme 💀 işaretler, tüm ekip direkt hasarla (DoT/Bleed bağışıklığı var!) tek tek eritir.',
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
        'MT bossu merkez-kuzeyde gruptan uzağa çevirir; Toprak/tehlikeli bir totem boss’un dibine düşerse bossu 10 yard temiz tarafa kaydırır.',
        'OT çıkan totemlere direkt fiziksel hasarla hızlıca vurur ve tank baskısı arttığında CD/taunt desteği sağlar.',
      ],
      healer: [
        'Birbirinizden ve Ranged’den 10+ yard ayrık durun ki Chain Lightning healer grubuna sıçramasın.',
        'Totemic Resurgence (%30 HP) ve Ateş Totemi aktifken healing CD’lerini (Tranquility / Lay on Hands / Innervate) sırayla kullanın.',
      ],
      melee: [
        'Boss’un arkasında biraz açılı durun (Chain Lightning sıçramasını kesmek için).',
        'Yakına düşen totemleri öncelik sırasına göre DoT/Bleed kullanmadan doğrudan fiziksel vuruşlarla eritin!',
      ],
      ranged: [
        'Odada geniş daire şeklinde 10+ yard spread alın.',
        'Totem spawn anonsuyla birlikte sadece direkt hasar büyüleriyle 💀 işaretli 1. totemi eritin, sonra 2. toteme geçin.',
      ],
    },
    faq: [
      {
        question: 'Soru: Totemlere DoT (Corruption, Shadow Word: Pain, Serpent Sting, Bleed) atmalı mıyız?',
        answer:
          'Hayır. Totemlerde DoT ve Bleed etkileri boşa gider/bağışıklık görülür. Shadow Bolt, Frostbolt, Fireball, Aimed Shot ve direkt melee saldırılarıyla kesin.',
      },
      {
        question: 'Soru: Öncelik sırası neden kesinlikle Ateş → Hava → Su → Toprak olmalı?',
        answer:
          'Ateş Totemi tüm raidi eritir ve manayı tüketir; Hava hız/kontrol baskısı ekler. Su ve Toprak ise tankı biraz çekerek veya dispel ile yönetilebilir, bu yüzden önce raid’i öldüren Ateş & Hava iner.',
      },
    ],
    notableLoot: {
      summary: '1. Kanat 2. boss: Corrupted Tangleclaw Shard ve güçlü Nature/Shaman/Caster temalı epikler.',
      items: [
        {
          name: 'Corrupted Tangleclaw Shard',
          slot: 'Quest / Kanat Parçası',
          stats: '1. Kanat ilerleme parçası (Elder Tangleclaw)',
          rarity: 'epic',
        },
        {
          name: 'Tangleclaw Shamanic Epics',
          slot: 'Bireysel Boss Loot',
          stats: 'Healing / Spell Power / Elemental odaklı 10-man raid eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Elder Tangleclaw', sublabel: 'Merkez-Kuzey', x: 50, y: 34, tone: 'boss' },
      { label: 'Totem (Ateş Öncelik)', sublabel: 'Direkt Hasar · Bölme!', x: 31, y: 49, tone: 'totem' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 34, angleDeg: -90, spreadDeg: 70, length: 14, tone: 'danger', label: 'Nature Sweep' },
      { kind: 'circle', x: 31, y: 49, r: 7.5, tone: 'gold', dashed: true },
    ],
    arrows: [
      { fromX: 36, fromY: 66, toX: 32, toY: 56, tone: 'gold', label: 'Focus Fire' },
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
    updatedDate: '13 Ara 2026 · Canlı Doğrulanmış',
    name: 'Khalith & Broodweaver Arrax',
    subtitle: 'Çift Örümcek · Bağımsız HP, Eşzamanlı Ölüm & Berserker Enrage',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Dreadspinner Shard',
    locationLabel: 'Kuzey Örümcek Tünelleri (Silken Hollow)',
    difficulty: 'Zor',
    damageSchools: ['Poison', 'Physical', 'Nature'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Elixir of Poison Resistance', 'Anti-Venom'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Can Havuzu', value: 'BAĞIMSIZ (Ortak Değil!)' },
      { label: 'Erken Kill Cezası', value: '+%150 Attack Speed Enrage' },
      { label: 'Dispel Önceliği', value: 'Poison (Ruinous Blight)' },
      { label: 'Optimum Kill', value: 'İkisini %3–5’te Eşzamanlı Kes' },
    ],
    wipeCondition:
      'İki örümceğin can havuzu bağımsız olduğu için Khalith’i (veya Arrax’ı) erken öldürmek hayatta kalan bossta +%150 Attack Speed Berserker Rage tetikler ve raidi saniyeler içinde wipe eder.',
    summary:
      'İki örümceğin BAĞIMSIZ can havuzuyla (ortak HP YOK!) savaştığı ve AYNI ANDA ölmesi gereken çift boss: Büyük örümcek Broodweaver Arrax sabit tanklanır (Ruinous Blight ~26s + Dreadful Pierce ~15s), küçük örümcek Khalith rastgele oyuncuya Fixate atıp kovalar. Biri erken öldürülürse hayatta kalan anında +%150 Attack Speed Berserker Rage açar!',
    abilitiesIntro:
      'Canlı video logları ve son yamaya göre Khalith & Broodweaver Arrax ikilisinin oyun içi yetenekleri ve Türkçe çözümleri:',
    ptrNote:
      'Canlı Raid Doğrulaması (10 Ara 2026): Can havuzları kesinlikle ortak DEĞİLDİR. Khalith erken ölürse Broodweaver Arrax anında "goes into a berserker rage!" (+%150 Attack Speed, dev kırmızı halka) açar. Optimum kill: İkisini dengeli indirip ilkini %4–5 HP’de durdurun, diğerini de %4–5’e çekip 3–5 saniye içinde aynı anda bitirin.',
    mapPin: { x: 63, y: 22 },
    arenaImage: '/images/raids/barrow-deeps/boss-khalith.jpg',
    arenaLegend: 'BAĞIMSIZ HP — İkisini %3–5’e çekip AYNI ANDA öldür · 1 temsili Web + Fixate dış halka kite rotası',
    abilities: [
      {
        name: 'Berserker Rage',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Partner Ölünce Anında Tetiklenir',
        damageNote: '+%150 Attack Speed Enrage',
        telegraph: '"goes into a berserker rage!" + dev kırmızı öfke halkası',
        dispellable: 'none',
        description:
          'Örümceklerden biri erken ölürse hayatta kalan boss (özellikle Broodweaver Arrax) anında Berserker Rage açarak +%150 saldırı hızına ulaşır ve tankı saniyeler içinde eritir.',
        counter:
          'İki boss arasında DPS’i dengeli yönetin. İlk inen bossu %4–5 HP’de durdurun (DoT yenilemeyin!); diğeri de %4–5’e gelince ikisini 3–5 saniye içinde birlikte öldürün.',
      },
      {
        name: 'Ruinous Blight',
        school: 'Poison',
        severity: 'critical',
        castInfo: 'Her ~26 Saniyede',
        damageNote: '~2.2–2.3k Nature + Poison DoT',
        telegraph: 'Arrax’ın altında büyüyen koyu yeşil-kırmızı zehir halkası',
        dispellable: 'poison',
        description:
          'Broodweaver Arrax her ~26 saniyede bir tüm raide ~2.200–2.300 Nature hasarı vurup üzerinde temizlenmesi gereken zehir DoT’u bırakır.',
        counter:
          'Paladin (Cleanse), Druid (Abolish Poison) ve Shaman (Poison Cleansing Totem) tank ve raid üzerindeki zehirleri anında temizler; Nature Protection aktif tutulur.',
      },
      {
        name: 'Dreadful Pierce',
        school: 'Physical',
        severity: 'high',
        castInfo: 'Her ~15 Saniyede Tank Darbesi',
        damageNote: '~3.3k Fiziksel Spike',
        telegraph: 'Arrax’ın MT’ye güçlü kıskaç deliş animasyonu',
        dispellable: 'none',
        description:
          'Her ~15 saniyede bir tanka ~3.300 civarı ağır fiziksel darbe vurarak zehir DoT’uyla birleşen spike riski yaratır.',
        counter:
          'MT Shield Block / Defensive CD + Stoneshield ile spike’ı yumuşatır; H1 tank heal’ını asla bırakmaz.',
      },
      {
        name: 'Fixate',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Threat Yoksayma · Kovalamaca',
        damageNote: 'Yakalanınca Ölümcül Isırık',
        telegraph: 'Khalith’in hedef değiştirip küçük örümcek hızıyla koşması',
        dispellable: 'none',
        description:
          'Küçük örümcek Khalith tank threat’ini yok sayarak rastgele bir oyuncuya Fixate atıp kovalar.',
        counter:
          'Hedef oyuncu kesinlikle grubun içinden koşmaz — boş dış halkada saat yönünde kite yapar (Frost Trap/Earthbind/Blessing of Freedom ile desteklenir).',
      },
      {
        name: 'Coiled Gallows',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Tavan Kozası + Zemin Ağı',
        damageNote: 'Sürekli Koza Hasarı',
        telegraph: 'Oyuncuyu tavana/koza ağına çeken örümcek ipliği',
        dispellable: 'none',
        description:
          'Seçili oyuncuyu ağ/koza (Coiled Gallows) içine hapseder ve kurtarılana kadar ağır hasar verir; ayrıca zemine yavaşlatan ağlar bırakır.',
        counter:
          'Ranged DPS koza çıktığı saniye focus atıp kırar; Healer hedefi HoT/Shield ile ayakta tutar. Ağları dış kenarlara bırakın.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Dengeli Eşzamanlı İnfaz)',
      subtitle: 'Arrax’ı sabit tanklayın, Khalith’i dışta gezdirin ve %4’te beraber kesin.',
      steps: [
        {
          step: 1,
          title: 'Sabit Arrax + Dış Halka Kite',
          detail: 'MT Arrax’ı üst-ortada sabitler; Khalith’in Fixate hedefi dış halkada saat yönünde dönerken Ranged her ikisini dengeli eritir.',
          badge: 'Kontrol',
        },
        {
          step: 2,
          title: 'Zehir Dispel & Coiled Gallows Kırımı',
          detail: 'Her ~26s’de bir Ruinous Blight zehri temizlenir; Coiled Gallows kozası çıktığı an DPS tarafından kırılır.',
          badge: 'Dispel / Rescue',
        },
        {
          step: 3,
          title: '%4–5 HP Bekletme & Aynı Anda Kill',
          detail: 'Önde giden boss %5’te bırakılır; diğeri de %5’e indirilince Berserker Rage açtırmadan ikisi birlikte bitirilir.',
          badge: 'Eşzamanlı Kill',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT büyük örümcek Broodweaver Arrax’ı üst-ortada sabit tutar; ~15s Dreadful Pierce için defensive CD rotasyonu yapar.',
        'OT Arrax’ın yanında yedek threat/add kontrolünde durur; son %5 aşamasında her iki bossun HP farkını Raid Lideri ile takip eder.',
      ],
      healer: [
        'Tank üzerindeki Poison debuff’ı ve her ~26s’de gelen Ruinous Blight zehri 1 numaralı öncelik (Abolish Poison / Cleanse / Poison Cleansing Totem).',
        'Khalith’in Fixate hedefini ve Coiled Gallows koza hedefini sürekli HoT/Shield ile ayakta tutun; Arrax’ın tehlikeli halkasına girmeyin.',
      ],
      melee: [
        'DPS’i Raid Lideri çağrısına göre Arrax ve Khalith arasında dengeli dağıtın — ilkini %5 HP’de bırakıp (DoT/bleed kesip) diğerini aynı seviyeye çekin!',
        'Khalith size Fixate atarsa dış halkaya kaçıp kite yapın; Arrax’ın kırmızı halkasında gereksiz hasar almayın.',
      ],
      ranged: [
        'Her iki bossun HP yüzdesini Focus Frame ile izleyin: Khalith’i asla Arrax yüksek HP’deyken öldürmeyin (+%150 Berserker Enrage wipe getirir!).',
        'Coiled Gallows kozasını anında kırın; ikisi de %3–5 HP bandına gelince çağrıyla aynı anda bitirin.',
      ],
    },
    faq: [
      {
        question: 'Soru: Khalith’in HP’si ortak olmadığı halde neden önce onu kesmiyoruz?',
        answer:
          'Eski/ilk videolardaki yanılgının aksine canlı sunucuda biri öldüğünde hayatta kalan Broodweaver Arrax anında +%150 Attack Speed Berserker Rage açar ve tankı tek nefeste indirir. Mutlaka ikisi %3–5’te birlikte kesilmelidir.',
      },
      {
        question: 'Soru: Ruinous Blight gelince hangi sınıf temizlemeli?',
        answer:
          'Shaman varsa Poison Cleansing Totem pasif destek sağlar; ancak 2.2k ilk hasar sonrası kalan DoT’u silmek için Paladin Cleanse ve Druid Abolish Poison anında kullanılmalıdır.',
      },
    ],
    notableLoot: {
      summary: '1. Kanat 3. boss: Corrupted Dreadspinner Shard ve Poison Resistance / Melee-Hunter odaklı epik droplar.',
      items: [
        {
          name: 'Corrupted Dreadspinner Shard',
          slot: 'Quest / Kanat Parçası',
          stats: '1. Kanat ilerleme parçası (Silken Hollow)',
          rarity: 'epic',
        },
        {
          name: 'Broodweaver / Dreadspinner Silah & Yüzükleri',
          slot: 'Bireysel Boss Loot',
          stats: 'Physical DPS, Nature/Poison dirençli 10-man epik parçalar',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Broodweaver Arrax', sublabel: 'MT Sabit · Eşzamanlı!', x: 50, y: 27, tone: 'boss' },
      { label: 'Khalith', sublabel: 'Fixate · %5’te Beklet', x: 69, y: 52, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 30, y: 36, r: 7, tone: 'poison', label: 'Web Patch', dashed: true },
      { kind: 'circle', x: 50, y: 54, r: 15, tone: 'safe', label: 'Merkez Heal / Koza Menzili', dashed: true },
    ],
    arrows: [
      { fromX: 69, fromY: 59, toX: 52, toY: 82, curveX: 68, curveY: 77, tone: 'emerald', label: 'Fixate Kite (Saat Yönü)' },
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Well of Sorrow',
    subtitle: 'Yozlaşmış Moon Well · Corrupted Tears & 4:00 Enrage',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Sorrowful Shard',
    locationLabel: 'Hyjal Giriş Moon Well Alanı',
    difficulty: 'Çok Zor',
    damageSchools: ['Shadow', 'Arcane', 'Nature'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Greater Arcane Protection Potion', 'Major Mana Potion', 'Dark Rune'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Hasar Tipi', value: 'Shadow, Arcane, Nature' },
      { label: 'Ana Mekanik', value: 'Corrupted Tears (30s Bağışıklık)' },
      { label: 'Hard Enrage', value: '4:00 · <%30 HP Stack Temizleme!' },
      { label: 'Denge', value: 'Post-Nerf (-%20 Power Overwhelming)' },
    ],
    wipeCondition:
      'Power Overwhelming stacklerini yeşil Corrupted Tear su birikintilerinde temizlememek ya da 4:00 Hard Enrage’e karşı <%30 HP altında stack kovalamaya devam edip DPS kaçırmaktır.',
    summary:
      'Moon Well çevresindeki yozlaşmış slime/add dalgaları ve yoğun Shadow/Arcane nabız hasarıyla raid’i zorlayan duvar bossu. Her 30s’de 3 oyuncuya vuran Power Overwhelming (-%20 post-nerf) stacklerini yeşil Corrupted Tears havuzlarından temizleyin ve <%30 HP altında 4:00 Hard Enrage gelmeden doğrudan burn yapın!',
    abilitiesIntro:
      'Post-nerf güncel değerleriyle Well of Sorrow karşılaşmasının oyun içi mekanikleri ve Türkçe çözümleri:',
    mapPin: { x: 30, y: 50 },
    arenaImage: '/images/raids/barrow-deeps/boss-well-of-sorrow.jpg',
    arenaLegend: 'Yeşil Corrupted Tear ile stack sıfırla · 1 temsili Sorrow Pool & Dalga oku · <%30 HP tam burn',
    abilities: [
      {
        name: 'Power Overwhelming',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Her 30s · 3 Oyuncuda 8yd Pulse',
        damageNote: 'Post-Nerf -%20 / Stack Hasar',
        telegraph: 'Seçili 3 oyuncunun çevresinde 8 yard mor-gölge halkası',
        dispellable: 'none',
        description:
          'Her 30 saniyede 3 oyuncuyu hedefler ve 8 yard çevresine biriken Shadow/Arcane darbesi vurur. Post-nerf’te stack başına hasar %20 azaltılmıştır.',
        counter:
          'Stack yükselen oyuncular diğerlerinden 8 yard ayrılır ve yeşil Corrupted Tear birikintisine kısa basarak stacki sıfırlar (30s bağışıklık kazanır). <%30 HP altında stack temizlemek için zaman kaybetmeyin, boss’u eritin.',
      },
      {
        name: 'Corrupted Tears',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Periyodik Yeşil Su Birikintisi',
        damageNote: 'Stack Sıfırlar · 30s Bağışıklık',
        telegraph: 'Terasta parlayan yeşil şifalı/yoz gözyaşı halkaları',
        dispellable: 'none',
        description:
          'Moon Well çevresinde yeşil Corrupted Tears birikintileri oluşur; içine adım atan oyuncunun Power Overwhelming stacklerini sıfırlar ve 30s koruma verir.',
        counter:
          'İçine girip debuff silindiği an hemen çıkın — suyun üzerinde kamp yapmayın.',
      },
      {
        name: 'Expanding Sorrow Pools & Slime Waves',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Zamanlayıcılı Dalga + Büyüyen Havuz',
        damageNote: 'Yüksek Nature / Arcane Baskısı',
        telegraph: 'Kapıdan gelen slime dalgası ve zeminde genişleyen koyu havuz',
        dispellable: 'magic',
        description:
          'Kuyu çevresindeki girişlerden add/slime dalgaları gelir ve zeminde büyüyen Sorrow Pools bırakır.',
        counter:
          'MT ve OT add/slime dalgalarını kuyunun önünde toplayıp cleave ile eritir; havuz çıkan segmentten anında yan terasa kayın.',
      },
      {
        name: 'Hard Enrage (4:00)',
        school: 'Multi',
        severity: 'critical',
        castInfo: '4:00 Savaş Zamanlayıcısı',
        damageNote: 'Sürekli Yüksek Raid Wipe Hasarı',
        telegraph: '4. dakikada boss’un öfke patlaması',
        dispellable: 'none',
        description:
          '4:00 dakikada Hard Enrage tetiklenir; düşük DPS veya gereksiz koşuşturma savaşı kaybettirir.',
        counter:
          'Boss <%30 HP’ye indiğinde Corrupted Tear kovalamayı bırakın, Heroism + son potion’larla tüm DPS’i boss’a kilitleyin.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (4 Dakika Tempo Planı)',
      subtitle: 'Stackleri yeşil havuzda sıfırlayın, add dalgasını cleave’leyin ve <%30’da durmadan burn atın.',
      steps: [
        {
          step: 1,
          title: 'Dalga Toplama & Teras Spread',
          detail: 'MT kuzeyden, OT güneyden gelen slime dalgasını ortaya çekip eritir; Ranged terasta spread durur.',
          badge: 'Dalga',
        },
        {
          step: 2,
          title: 'Power Overwhelming -> Corrupted Tear',
          detail: 'Stack alan 3 oyuncu 8yd boşluk bırakır, yeşil Corrupted Tear’a basıp 30s bağışıklık alır.',
          badge: 'Stack Sıfırla',
        },
        {
          step: 3,
          title: '<%30 HP Tam Burn (4:00 Enrage Yarışı)',
          detail: 'Son %30’da yeşil su kovalanmaz; Healer CD’leri ve Destruction/Mana Potion döngüsüyle 4:00 dolmadan kesilir.',
          badge: 'Execute',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT kuzey kemer kapısından, OT güney girişlerden gelen add/slime dalgalarını anında toplar ve AoE/cleave için birleştirir.',
        'Sorrow Pools oluştuğunda add grubunu temiz taş karelere kaydırın.',
      ],
      healer: [
        'En zor healer sınavı! Pull öncesi mana %100 + Mana Oil + Major Mana Potion/Dark Rune hazır olsun.',
        'AoE dalgalarında CD sırası belirleyin: 1. Priest/Paladin, 2. Druid Tranquility, 3. <%30 HP Burn tam destek.',
      ],
      melee: [
        'Tankın topladığı add/slime grubuna tam cleave çıkın; zemindeki havuzlardan anında adım atın.',
        'Power Overwhelming gelirse 8yd ayrılıp yakındaki yeşil Tear’dan temizlenin (<%30 HP’de bırakın, sadece vurun).',
      ],
      ranged: [
        'Kuyu çevresindeki taş terasta 8+ yard spread dağılın (8yd pulse çakışmasın).',
        'Add dalgalarında AoE desteği verip 4:00 Enrage öncesi boss HP’sini kararlı şekilde eritin.',
      ],
    },
    faq: [
      {
        question: 'Soru: Corrupted Tear birikintisine her stackte basmalı mıyız?',
        answer:
          '2–3 stack civarında yeşil Tear’a dokunup 30s bağışıklık almak idealdir. Ancak boss %30 HP’nin altına indiğinde artık stack temizlemeye koşmayın — 4:00 Hard Enrage gelmeden boss’u öldürmek zorundasınız.',
      },
    ],
    notableLoot: {
      summary: '1. Kanat 4. boss: Corrupted Sorrowful Shard ve Caster/Healer Mana-Spell Power odaklı nadir epikler.',
      items: [
        {
          name: 'Corrupted Sorrowful Shard',
          slot: 'Quest / Kanat Parçası',
          stats: '1. Kanat ilerleme parçası (Well of Sorrow)',
          rarity: 'epic',
        },
        {
          name: 'Sorrowful Moonwell Relics',
          slot: 'Bireysel Boss Loot',
          stats: 'Caster, Healer ve Spirit/Mp5 odaklı 10-man epik droplar',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Well of Sorrow', sublabel: 'Merkez Kuyu', x: 50, y: 50, tone: 'object' },
      { label: 'Dalga Girişi', sublabel: 'MT/OT Toplama', x: 50, y: 12, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 12, tone: 'arcane', label: 'Yozlaşmış Kuyu' },
      { kind: 'circle', x: 34, y: 62, r: 6.5, tone: 'poison', label: 'Corrupted Tear (Temizle)', dashed: true },
      { kind: 'circle', x: 66, y: 36, r: 6.5, tone: 'danger', label: 'Sorrow Pool (Çık)', dashed: true },
    ],
    arrows: [
      { fromX: 50, fromY: 18, toX: 50, toY: 28, tone: 'danger', label: 'Slime Dalga' },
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Amethrax',
    subtitle: 'Mor Kristal Devi · Vord’anaar Kapısı Önü',
    wing: 'week1',
    wingLabel: '1. Kanat (İlk Hafta Açık)',
    shardDrop: 'Corrupted Amethrax Shard',
    locationLabel: 'Orta Kristal Salonu (Kapı Önü)',
    difficulty: 'Orta',
    damageSchools: ['Physical', 'Arcane'],
    recommendedPotions: ['Greater Arcane Protection Potion', 'Stoneshield Potion (Tank)', 'Major Healing Potion'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Hasar Tipi', value: 'Physical & Arcane' },
      { label: 'Tank Mekanik', value: 'Crystal Breaker Swap' },
      { label: 'Pozisyon', value: 'Gevşek Spread (8+ yd)' },
      { label: 'Denge', value: 'Post-Nerf (-%10 Geode Pulse)' },
    ],
    wipeCondition:
      'Crystal Breaker konisinde melee/healerların kalması veya tankların swap yapmayıp tek yemesidir. Unstable Amethyst Crystals patlamalarında yakın durmak da ek ölüm getirir.',
    summary:
      'Vord’anaar Hapishane Kapısı’nın hemen önündeki dev kristal golem. Crystal Breaker ile tankı geri savurup swap zorlar, Geode Pulse ile tüm raide Arcane şok dalgası vurur (post-nerf %10 azaltıldı) ve odaya patlayan Unstable Amethyst Crystals saçar.',
    abilitiesIntro:
      'Oyun içi yetenek adları ve Vord’anaar kapısı önündeki bu karşılaşmanın Türkçe çözümleri:',
    mapPin: { x: 50, y: 49 },
    arenaImage: '/images/raids/barrow-deeps/boss-amethrax.jpg',
    arenaLegend: 'Crystal Breaker konisi (Kuzey) YASAK · 1 temsili Unstable Crystal · Geode Pulse’ta açıl',
    abilities: [
      {
        name: 'Crystal Breaker',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Frontal Knockback + Debuff',
        damageNote: 'Ağır Fiziksel + Threat/Zırh Baskısı',
        telegraph: 'Boss’un iki kolunu kaldırıp öne kristal dalgası kırması',
        dispellable: 'none',
        description:
          'Önündeki koniye sert fiziksel darbe indirerek tankı geriye savurur ve savunma/zırh kırıcı baskı uygular.',
        counter:
          'MT bossu kuzey duvara çevirir; Crystal Breaker knockback’i sonrası OT anında taunt alıp swap yapar. Melee asla öne geçmez.',
      },
      {
        name: 'Geode Pulse',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Raid-Wide Arcane Şok',
        damageNote: 'Post-Nerf -%10 Arcane Burst',
        telegraph: 'Boss’un gövdesinde büyüyen mor Arcane nabız dalgası',
        dispellable: 'none',
        description:
          'Tüm odaya yayılan yüksek Arcane şok dalgası yayar; post-nerf’te hasarı %10 azaltılsa da grup bitişikse zincirleme tehlike doğurur.',
        counter:
          'Ranged ve Healerlar salonda 8+ yard aralıkla yarım daire durur; Greater Arcane Protection Potion pre-pot olarak açılır.',
      },
      {
        name: 'Unstable Amethyst Crystals',
        school: 'Arcane',
        severity: 'high',
        castInfo: 'Zemin Kristal Spawn',
        damageNote: 'Yakın Mesafe Arcane Patlama',
        telegraph: 'Yerde parlayan mor kristal kümeleri',
        dispellable: 'none',
        description:
          'Arena zemininde kararsız mor kristaller oluşturur; bir süre sonra çevresine patlayarak yakınındakileri ağır yaralar.',
        counter:
          'Kristal doğduğu an etrafından 10 yard uzaklaşın; MT gerekirse bossu kristalsiz temiz kareye kaydırır.',
      },
      {
        name: 'Amethyst Power',
        school: 'Arcane',
        severity: 'medium',
        castInfo: 'Zamanla / Faz Güçlenmesi',
        damageNote: 'Artan Büyü & Fiziksel Baskı',
        telegraph: 'Boss üzerinde yoğunlaşan mor aura',
        dispellable: 'none',
        description:
          'Savaş uzadıkça Amethrax’ın vuruş ve büyü baskısı artar, iyileştirme ve mana kontrolünü zorlaştırır.',
        counter:
          'Heroism/Lust ve tüm büyük DPS CD’lerini temiz burst penceresinde açıp savaşı uzatmadan bitirin.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Kapı Önü Kontrolü)',
      subtitle: 'Kuzey duvarı tank açısı ve 8 yard Arcane spread düzenini koruyun.',
      steps: [
        {
          step: 1,
          title: 'Kuzey Duvar Sabitlemesi',
          detail: 'MT bossu Vord’anaar kapısı yönüne (kuzey) sabitler; DPS ve Healerlar güney yarım dairede 8+ yard spread alır.',
          badge: 'Pozisyon',
        },
        {
          step: 2,
          title: 'Crystal Breaker Swap',
          detail: 'Knockback ve debuff geldiğinde OT hiç beklemeden taunt alır; MT sırtını duvara vererek mesafe kaybetmez.',
          badge: 'Tank Swap',
        },
        {
          step: 3,
          title: 'Geode Pulse & Kristal Kaçışı',
          detail: 'Unstable Amethyst Crystals çıktığında kenara çekilin; Geode Pulse anlarında healerlar hızlı AoE toparlar.',
          badge: 'Hareket',
        },
        {
          step: 4,
          title: 'Arcane Power Öncesi Execute',
          detail: 'Arcane Protection desteğiyle kalan HP büyük CD’ler altında hızla eritilir.',
          badge: 'Burst',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT bossu salonun üst kısmında kuzeye (duvara) çevirir; sırtınız duvara yakın olursa knockback sizi fırlatmaz.',
        'Crystal Breaker vurduğunda OT anında taunt swap yapar ve Stoneshield + defensive CD döndürür.',
      ],
      healer: [
        'Tanklar sert fiziksel + Arcane karışık hasar yer; swap anlarında çift tank heal’ı kesmeyin.',
        'Geode Pulse sonrası raid HP’sini hızlı toparlayın; Unstable Crystal yanından hemen uzaklaşın.',
      ],
      melee: [
        'Sadece boss’un tam arkasında vurun — Crystal Breaker konisi tek atar!',
        'Yakınınızda Unstable Amethyst Crystal belirdiğinde dış kenara kayın.',
      ],
      ranged: [
        'Salonda yarım daire şeklinde 8–10 yard aralıkla dizilin.',
        'Greater Arcane Protection Potion ile Geode Pulse baskısını azaltıp boss’u hızlı bitirin.',
      ],
    },
    faq: [
      {
        question: 'Soru: Unstable Amethyst Crystals kesilmeli mi yoksa sadece kaçılmalı mı?',
        answer:
          'Kaçmak esastır. Kristallerden uzaklaşıp boss üzerindeki DPS sürekliliğini korumak en hızlı ve güvenli temizlik yöntemidir.',
      },
      {
        question: 'Soru: Knockback sonrası threat karışır mı?',
        answer:
          'Crystal Breaker sonrası OT anlık taunt atıp swap devralırsa hiçbir DPS threat’e yaklaşmaz ve boss dönmez.',
      },
    ],
    notableLoot: {
      summary: '1. Kanadın son kapı önü bossu: Corrupted Amethrax Shard ve güçlü Caster/Tank Arcane eşyaları düşürür.',
      items: [
        {
          name: 'Corrupted Amethrax Shard',
          slot: 'Quest / Kanat Parçası',
          stats: '1. Kanat ilerleme parçası (Vord’anaar Kapısı öncesi)',
          rarity: 'epic',
        },
        {
          name: 'Amethyst Crystal Epics',
          slot: 'Bireysel Boss Loot',
          stats: 'Arcane Power / Tank Mitigation odaklı 10-man raid parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [{ label: 'Amethrax', sublabel: 'Mor Kristal Devi', x: 50, y: 34, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 34, angleDeg: -90, spreadDeg: 85, length: 16, tone: 'danger', label: 'Crystal Breaker' },
      { kind: 'circle', x: 38, y: 52, r: 7.5, tone: 'arcane', label: 'Unstable Crystal', dashed: true },
    ],
    arrows: [
      { fromX: 55, fromY: 48, toX: 67, toY: 61, tone: 'gold', label: 'Geode Pulse Çıkış' },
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
    updatedDate: '13 Ara 2026 · Vord’anaar',
    name: "Del'lynar Songwood",
    subtitle: "Vord'anaar İç Kanat · Kapı Arkası 1. Boss",
    wing: 'vordanaar',
    wingLabel: "2. Kanat (Vord'anaar Kapısı)",
    locationLabel: "Vord'anaar Prison — Kuzey Salonu",
    difficulty: 'Çok Zor',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Flask (Zorunlu)'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Hasar Tipi', value: 'Nature & Arcane' },
      { label: 'Kritik Görev', value: 'Interrupt & Hızlı Dispel' },
      { label: 'Erişim', value: 'Brooch of the Wardens' },
      { label: 'Durum', value: '2. Kanat Açılış Bossu' },
    ],
    wipeCondition:
      'Öncelikli Warden büyülerinin interrupt edilmemesi veya biriken Magic/Nature debuff’larının zamanında dispel edilmemesi tank ve raid’i saniyeler içinde çökertir.',
    summary:
      "Brooch of the Wardens + The Watchers itibarıyla açılan Vord'anaar Hapishanesi’nin ilk karşılaşması. Yoğun Nature/Arcane büyü baskısı, sıkı interrupt rotasyonu ve Warden mührü çevresinde disiplinli spread pozisyonu gerektirir.",
    abilitiesIntro:
      'Oyun içi yetenek kategorileri ve Vord’anaar iç kanadının ilk bossu için Türkçe hayatta kalma çözümleri:',
    ptrNote: "Vord'anaar Kapısı (Brooch of the Wardens + The Watchers itibarı) açıldığında canlı TURX loglarıyla birebir mekanik güncellenecektir.",
    mapPin: { x: 86, y: 37 },
    arenaImage: '/images/raids/barrow-deeps/boss-vordanaar.jpg',
    arenaLegend: "Vord'anaar İç Kanat · Merkez mühür çevresinde temiz spread + interrupt sırası",
    abilities: [
      {
        name: 'Warden Sanctum Volley',
        school: 'Multi',
        severity: 'critical',
        castInfo: 'Sık Büyü & DoT Baskısı',
        damageNote: 'Yüksek Nature / Arcane',
        telegraph: 'Kuzey mühürden yayılan zehir/Arcane büyü parıltısı',
        dispellable: 'magic',
        description:
          'Vord’anaar iç kanadında raide ve tanka ağır Nature/Arcane büyü hasarı ile temizlenmesi gereken debuff baskısı uygular.',
        counter:
          'Magic / Poison / Curse dispel sınıfları anında temizler; Greater Nature & Arcane Protection Potion yedekte tutulur.',
      },
      {
        name: 'Arcane Binding',
        school: 'Arcane',
        severity: 'high',
        castInfo: 'Kesilebilir Büyü (1.5–2s)',
        damageNote: 'Kritik Kitle Kontrol / Hasar',
        telegraph: 'Boss’un cast barı ve elinde toplanan Arcane halesi',
        dispellable: 'none',
        description:
          'Kesilmediğinde tank/raid üzerinde sert Arcane patlama veya hareket kısıtlaması yaratır.',
        counter:
          'MT + M1 + M2 net bir 1-2-3 interrupt rotasyonu kurar (Kick / Pummel / Earth Shock / Counterspell); hiçbir cast kaçırılmaz.',
      },
      {
        name: 'Prison Ward Surge',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Alan & Add Kontrolü',
        damageNote: 'Zemin & Konumsal Baskı',
        telegraph: 'Mühür halkasında parlayan alan uyarıları',
        dispellable: 'poison',
        description:
          'Warden mührünün belirli bölgelerini geçici olarak tehlikeli hale getirip grubu kaymaya zorlar.',
        counter:
          'Ranged ve Healerlar dış halkada 8+ yard spread kalır, uyarı çıkan kareden anında yan tarafa kayar.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Dispel + Interrupt Disiplini)',
      subtitle: 'Warden mührü çevresinde pozisyonu bozmadan büyüleri kesin.',
      steps: [
        {
          step: 1,
          title: 'Kuzey Mührü & Interrupt Sırası',
          detail: 'MT bossu mührün kuzey kenarında tutar; çekmeden önce 1-2-3 interrupt sırası yazılı olarak atanır.',
          badge: 'Hazırlık',
        },
        {
          step: 2,
          title: 'Anlık Dispel Döngüsü',
          detail: 'Healerlar ve Shadow/Shaman/Paladin/Mage destekleri çıkan debuffları saniyesinde dispel eder.',
          badge: 'Dispel',
        },
        {
          step: 3,
          title: 'Dış Halka Hareketi',
          detail: 'Zemin etkilerinde herkes saat yönü küçük adımlarla kayarak 8+ yard mesafeyi korur.',
          badge: 'Spread',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT bossu merkez mührün kuzey kenarında sabit tutar; OT acil add veya swap için hazır bekler.',
        '1. interrupt MT’de, kaçan castlerde OT/Melee devreye girer.',
      ],
      healer: [
        'Dispel (Magic/Curse/Poison) önceliği ve yüksek tank/raid iyileştirme ritmi koruyun.',
        'Mana iksirlerini savaş uzamadan erken döndürün.',
      ],
      melee: [
        'Interrupt rotasyonu kurun (Kick / Pummel / Counterspell / Earth Shock).',
        'Boss’un arka açısında kalın ve yer efektlerinden anında çıkın.',
      ],
      ranged: [
        'Merkez mührün dış halkasında 8+ yard spread durun; çıkabilecek add veya objelere hızlı switch verin.',
      ],
    },
    faq: [
      {
        question: 'Soru: Interrupt rotasyonunda kaç kişi olmalı?',
        answer:
          'En az 2 melee/tank + yedek 1 Shaman/Mage rotasyonda olmalıdır; tek kişinin CD’si Vord’anaar hızındaki castlere yetmez.',
      },
    ],
    notableLoot: {
      summary: '2. Kanat (Vord’anaar) açılış bossu: Yüksek seviye Warden zırh ve silah parçaları.',
      items: [
        {
          name: "Vord'anaar Warden Gear",
          slot: '2. Kanat Epik Dropları',
          stats: 'The Barrow Deeps 2. Kanat son seviye 10-man eşyaları',
          rarity: 'epic',
        },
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
    updatedDate: '13 Ara 2026 · Vord’anaar',
    name: 'Ravus and Darlissa',
    subtitle: 'İkili Council Karşılaşması · Eşzamanlı Tank & Dengeli HP',
    wing: 'vordanaar',
    wingLabel: "2. Kanat (Vord'anaar Kapısı)",
    locationLabel: "Vord'anaar Prison — Doğu Hücreleri",
    difficulty: 'Çok Zor',
    damageSchools: ['Physical', 'Shadow', 'Arcane'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Major Healing / Mana Potion'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Hasar Tipi', value: 'Physical, Shadow, Arcane' },
      { label: 'Altın Kural', value: 'Eşzamanlı Ölüm (%5 Fark)' },
      { label: 'Tank Düzeni', value: 'Sol Ravus · Sağ Darlissa' },
      { label: 'Durum', value: '2. Kanat İkili Boss' },
    ],
    wipeCondition:
      'İki bossun birbirine fazla yaklaşıp sinerji/cleave yapması ya da birinin diğerinden çok erken ölüp partnerini Enrage’e sokması anında wipe sebebidir.',
    summary:
      'Tek karşılaşma sayılan ikili (Council) boss savaşı. Ravus solda, Darlissa sağda ayrı tanklanmalı, HP yüzdeleri %5 fark içinde paralel indirilmeli ve ikisi aynı anda öldürülmelidir.',
    abilitiesIntro:
      'Ravus ve Darlissa ikilisinin oyun içi karşılaşma mekanikleri ve Türkçe çözümleri:',
    ptrNote: "Vord'anaar Kapısı açıldığında Ravus & Darlissa’nın kesin enrage/buff etkileşimleri canlı loglarla teyit edilecektir.",
    mapPin: { x: 86, y: 63 },
    arenaImage: '/images/raids/barrow-deeps/boss-vordanaar.jpg',
    arenaLegend: 'MT = Ravus (Sol) · OT = Darlissa (Sağ) · İki boss’un HP’sini %5 farkla eşzamanlı indir!',
    abilities: [
      {
        name: 'Dual Tank Separation',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Sürekli Çift Tank Baskısı',
        damageNote: 'Yüksek Fiziksel + Cleave',
        telegraph: 'İki boss arasındaki enerji/tehlike yarıçapı',
        dispellable: 'none',
        description:
          'İki boss birlikte saldırır; yakın durduklarında birbirlerini güçlendirme veya grup üzerine ağır cleave indirme riski taşırlar.',
        counter:
          'MT Ravus’u sol kanatta, OT Darlissa’yı sağ kanatta sabitler; Healerlar merkez üçgenden her iki tanka da menzil korur.',
      },
      {
        name: 'Shadow / Arcane Council Spells',
        school: 'Shadow',
        severity: 'high',
        castInfo: 'Büyü & Debuff Baskısı',
        damageNote: 'Orta-Yüksek Shadow/Arcane',
        telegraph: 'Darlissa/Ravus cast barları ve hedef debuffları',
        dispellable: 'magic',
        description:
          'İki partnerden biri büyü/debuff baskısı uygularken diğeri fiziksel darbe ile tankları test eder.',
        counter:
          'Greater Shadow Protection pre-pot kullanılır; büyü atan partner üzerindeki interrupt sırası hiç aksatılmaz.',
      },
      {
        name: 'Synchronized Kill Check',
        school: 'Multi',
        severity: 'critical',
        castInfo: '%20 HP Dengeleme Eşiği',
        damageNote: 'Erken Ölümde Ağır Enrage',
        telegraph: 'Partner öldüğünde hayatta kalanın büyümesi / kızarması',
        dispellable: 'none',
        description:
          'İkili karşılaşmada biri ölürse hayatta kalan partner çok sert güçlenip raid’i tek vuruşta silebilir.',
        counter:
          'Raid Lead %20 civarında HP dengelemesi çağırır; iki boss %3–5 HP’de bekletilip 5 saniye aralığında aynı anda kesilir.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Çift Taraflı Denge)',
      subtitle: 'İki boss’u ayırın, HP yüzdelerini eşitleyin ve tek nefeste indirin.',
      steps: [
        {
          step: 1,
          title: 'Sol / Sağ Ayırma',
          detail: 'MT Ravus’u sol duvara, OT Darlissa’yı sağ duvara çeker; tankların sırtı köşelere dönüktür.',
          badge: 'Pull',
        },
        {
          step: 2,
          title: 'Merkez Heal Üçgeni',
          detail: 'H1 Ravus tankına, H2 Darlissa tankına odaklanır; H3 merkezden raid’e ve düşük HP’li tanka destek atar.',
          badge: 'İyileştirme',
        },
        {
          step: 3,
          title: '%20 HP Dengeleme & Eşzamanlı İnfaz',
          detail: 'Multi-DoT ve yüksek HP’li hedefe geçişle iki boss %3–5’e çekilip eşzamanlı öldürülür.',
          badge: 'Execute',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT sol tarafta Ravus’u, OT sağ tarafta Darlissa’yı tutar; yüzleri dış duvara bakar.',
        'Tank swap mekaniği tetiklenirse iki tank merkezden geçip temiz yer değiştirir.',
      ],
      healer: [
        'H1 → MT (Ravus), H2 → OT (Darlissa), H3 → Raid + çift tank destek şeklinde bölünün.',
      ],
      melee: [
        'Raid Lead çağrısına göre yüksek HP’li boss’a geçiş yaparak iki boss’un canını %5 fark içinde tutun.',
      ],
      ranged: [
        'Merkez-alt hattan her iki boss’a da multi-DoT / dengeli DPS çıkın; HP farkı açılırsa yüksek olana dönün.',
      ],
    },
    faq: [
      {
        question: 'Soru: Hangisine önce vurmalıyız?',
        answer:
          'Ranged multi-DoT iki boss’u beraber eritir; melee’nin %5 farkla tek tarafa odaklanıp %20’de öbür tarafa dengeye geçmesi en temiz tempodur.',
      },
    ],
    notableLoot: {
      summary: '2. Kanat Council dropları: Çift boss sandığından yüksek iLvl parçalar.',
      items: [
        {
          name: 'Council of Vord’anaar Epics',
          slot: '2. Kanat Epik Dropları',
          stats: 'Ravus & Darlissa ikilisinden düşen Shadow/Physical/Caster eşyaları',
          rarity: 'epic',
        },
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
    updatedDate: '13 Ara 2026 · Final Boss',
    name: 'Sonya Darkhallow',
    subtitle: "Final Boss · Vord'anaar Warden Sanctum",
    wing: 'vordanaar',
    wingLabel: "2. Kanat (Final Boss)",
    locationLabel: "Vord'anaar Prison — En Derin Mührü",
    difficulty: 'Final',
    damageSchools: ['Shadow', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Greater Arcane Protection Potion', 'Flask (Zorunlu)'],
    quickMeta: [
      { label: 'Kadro', value: '10 Kişi · 2T / 3H / 5D' },
      { label: 'Hasar Tipi', value: 'Shadow, Arcane, Physical' },
      { label: 'Format', value: 'Çok Fazlı + Execute' },
      { label: 'Ödül', value: 'Darkened Glaive / Gold Coin' },
      { label: 'Zorluk', value: 'Final Encounter' },
    ],
    wipeCondition:
      'Glaive ön konisine dönmek, faz geçişlerinde Warden mührü içinde dağınık/geç pozisyon almak veya son faz Execute DPS yarışında healer manasının tükenmesidir.',
    summary:
      "The Barrow Deeps’in final bossu (Warden temalı çok fazlı son karşılaşma — Darkened Glaive / Sonya Darkhallow's Gold Coin ödülleriyle bağlantılı). Yoğun hareket kontrolü, faz geçişleri ve son faz DPS yarışı ile tüm 10-man kadrosunun koordinasyonunu test eder.",
    abilitiesIntro:
      'Sonya Darkhallow final karşılaşmasının oyun içi mekanik başlıkları ve Türkçe stratejisi:',
    ptrNote: "Vord'anaar Kapısı açıldığında Sonya Darkhallow’un tam faz zamanlayıcıları ve kesin yetenek listesi canlı TURX loglarıyla anında güncellenecektir.",
    mapPin: { x: 92, y: 50 },
    arenaImage: '/images/raids/barrow-deeps/boss-vordanaar.jpg',
    arenaLegend: 'Çok fazlı Final Boss · 1 temsili Glaive ön konisi + Warden halkası · Faz geçiş rotası',
    abilities: [
      {
        name: 'Darkened Glaive Sweep',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Ön Koni + Tank Baskısı',
        damageNote: 'Ağır Shadow / Fiziksel',
        telegraph: 'Çift taraflı gölge glaive savurma açısı',
        dispellable: 'none',
        description:
          'Warden temalı yüksek fiziksel + Shadow glaive saldırıları ile tankları zorlar ve ön açıyı temizler.',
        counter:
          'MT bossu kuzey kenarda sabit tutar; OT defensive CD paylaşımı ve gerekirse tank swap yapar. Greater Shadow Protection aktiftir.',
      },
      {
        name: 'Warden Sanctum Shift',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Faz Geçişi · Alan Kontrolü',
        damageNote: 'Yüksek Arcane / Hareket Testi',
        telegraph: 'Merkez Warden mührünün enerji değiştirmesi',
        dispellable: 'magic',
        description:
          'Faz geçişlerinde arena alanını kısıtlar, hareket zorunluluğu ve yüksek raid hasarı oluşturur.',
        counter:
          'Merkez Warden çemberi etrafında 4 bölgeye ayrık dizilim kurulur; faz çağrısında grup stack/spread pozisyonuna anında geçer.',
      },
      {
        name: 'Darkhallow Finale (Execute)',
        school: 'Multi',
        severity: 'high',
        castInfo: 'Son Faz DPS Check',
        damageNote: 'Artan Raid Baskısı',
        telegraph: 'Son yüzde bandında hızlanan saldırı temposu',
        dispellable: 'none',
        description:
          'Savaş ilerledikçe artan hasar ve mana baskısı altında hızlı infaz gerektirir.',
        counter:
          'Heroism/Lust, ikinci pot ve büyük DPS/Heal CD’lerini son faza saklayın; kararlı burn ile bitirin.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Final Koşu Planı)',
      subtitle: 'İlk fazlarda kaynak koruyup son fazda tam burst ile infaz edin.',
      steps: [
        {
          step: 1,
          title: 'Warden Mührü Yerleşimi',
          detail: 'MT kuzey kenarda Glaive açısını sabitler; Ranged/Healer mühür dış çemberinde 4 köşeye açılır.',
          badge: 'Faz 1',
        },
        {
          step: 2,
          title: 'Faz Geçişi & Add / Mühür Yönetimi',
          detail: 'Sanctum Shift çağrısında merkeze yaklaşılıp faz mekaniği temizlenir, hemen spread tazelenir.',
          badge: 'Faz 2',
        },
        {
          step: 3,
          title: 'Son Faz Execute & Tam Burst',
          detail: 'Son %25–30 bandında Heroism + tüm offensive/defensive CD’ler açılarak boss indirilir.',
          badge: 'Final',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT bossu merkez mührün üst kenarında kontrol eder; OT faz geçişi add’leri ve acil tank swap için hazır durur.',
      ],
      healer: [
        'İlk fazlarda mana koruyun; son faz baskısı için büyük healing CD’lerini ve Mana Potion’ı saklayın.',
      ],
      melee: [
        'Glaive cleave açısından uzak durup arka pozisyonu koruyun; hareket fazlarında anında pozisyon yenileyin.',
      ],
      ranged: [
        'Warden çemberinin dış halkasında temiz spread alın; son fazda tüm burst CD’lerle savaşı bitirin.',
      ],
    },
    faq: [
      {
        question: 'Soru: Son faz için hangi tüketim malzemesi saklanmalı?',
        answer:
          'Greater Shadow Protection pre-pot yapılıp savaş içinde Arcane Protection veya Major Mana/Destruction Potion döngüsü son faza saklanmalıdır.',
      },
    ],
    notableLoot: {
      summary: 'The Barrow Deeps Final Boss ödülleri: Prestige silah ve nadir coin dropları.',
      items: [
        {
          name: 'Darkened Glaive',
          slot: 'Silah · Final Boss',
          stats: 'Sonya Darkhallow imza silah drobu (Vord’anaar Final)',
          rarity: 'epic',
        },
        {
          name: "Sonya Darkhallow's Gold Coin",
          slot: 'Özel / Prestige Ödül',
          stats: 'The Barrow Deeps final boss özel ödül parçası',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [{ label: 'Sonya Darkhallow', sublabel: 'FINAL BOSS', x: 50, y: 36, tone: 'boss' }],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 19, tone: 'gold', label: 'Warden Sanctum Halkası', dashed: true },
      { kind: 'cone', x: 50, y: 36, angleDeg: -90, spreadDeg: 78, length: 14, tone: 'danger', label: 'Glaive Ön Açı' },
    ],
    arrows: [
      { fromX: 31, fromY: 64, toX: 43, toY: 55, tone: 'neon', label: 'Faz Geçişi' },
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
 * Maps real live raid roster players (10-man, 20-man, or 40-man) onto a boss's tactical slots.
 * Matches exact role first (TANK -> HEALER -> MELEE -> RANGED), then fills open slots cleanly,
 * and finally creates staggered extra slots so EVERY player in larger rosters (20/40) appears!
 */
export function placeRosterOnBoss(
  slots: TacticalPlayerSlot[],
  players: LiveRosterPlayer[],
): PlacedPlayer[] {
  const remaining = [...players]
  const assigned = new Map<string, LiveRosterPlayer | null>()

  // Pass 1: exact role match onto template slots
  for (const slot of slots) {
    const idx = remaining.findIndex((p) => p.role === slot.preferredRole)
    if (idx >= 0) {
      assigned.set(slot.slotId, remaining.splice(idx, 1)[0])
    } else {
      assigned.set(slot.slotId, null)
    }
  }

  // Pass 2: place overflow only when there are spare template slots (e.g., 10-man 2H/6D comp)
  const fallbackOrder: Record<RaidRoleType, RaidRoleType[]> = {
    RANGED: ['HEALER', 'MELEE', 'TANK'],
    MELEE: ['TANK', 'RANGED', 'HEALER'],
    HEALER: ['RANGED', 'MELEE', 'TANK'],
    TANK: ['MELEE', 'HEALER', 'RANGED'],
  }

  const stillOverflow: LiveRosterPlayer[] = []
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
      else stillOverflow.push(p)
    }
  }

  // Pass 3: finalize template slot labels/duties
  const roleCounter: Record<RaidRoleType, number> = { TANK: 0, HEALER: 0, MELEE: 0, RANGED: 0 }
  const rolePrefix: Record<RaidRoleType, string> = { TANK: 'T', HEALER: 'H', MELEE: 'M', RANGED: 'R' }
  const overflowDuty: Record<RaidRoleType, string> = {
    TANK: 'Yedek Tank / Add',
    HEALER: 'Destek Healer',
    MELEE: 'Melee DPS',
    RANGED: 'Ranged DPS (Spread)',
  }

  const basePlaced: PlacedPlayer[] = slots.map((slot) => {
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

  // Pass 4: Dynamically place every remaining player (20-man Hyjal / 40-man Onyxia) in staggered role fans
  if (stillOverflow.length === 0) return basePlaced

  const extraPlaced: PlacedPlayer[] = []
  const extraPerRole: Record<RaidRoleType, number> = { TANK: 0, HEALER: 0, MELEE: 0, RANGED: 0 }
  const fanOffsets: Array<[number, number]> = [
    [-6, 4],
    [6, 4],
    [-11, -3],
    [11, -3],
    [-6, -8],
    [6, -8],
    [-14, 7],
    [14, 7],
    [0, 9],
    [-16, 0],
    [16, 0],
  ]

  for (const p of stillOverflow) {
    roleCounter[p.role] += 1
    extraPerRole[p.role] += 1
    const roleIdx = extraPerRole[p.role] - 1
    const roleAnchors = slots.filter((s) => s.preferredRole === p.role)
    const anchorList = roleAnchors.length > 0 ? roleAnchors : slots
    const anchor = anchorList[roleIdx % anchorList.length]
    const ring = Math.floor(roleIdx / anchorList.length)
    const [dx, dy] = fanOffsets[ring % fanOffsets.length]
    const x = Math.max(8, Math.min(92, Math.round((anchor.x + dx) * 10) / 10))
    const y = Math.max(10, Math.min(88, Math.round((anchor.y + dy) * 10) / 10))
    const shortLabel = `${rolePrefix[p.role]}${roleCounter[p.role]}`

    extraPlaced.push({
      slot: {
        slotId: `extra-${p.role.toLowerCase()}-${extraPerRole[p.role]}`,
        preferredRole: p.role,
        shortLabel,
        duty: overflowDuty[p.role],
        x,
        y,
      },
      player: p,
    })
  }

  return [...basePlaced, ...extraPlaced]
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
