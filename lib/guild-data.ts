export const LAUNCH_DATE = '2026-11-04T19:00:00+03:00'
export const RAID_DATE = '2026-12-09T21:00:00+03:00'

export type WowClass = 'Warrior' | 'Paladin' | 'Hunter' | 'Rogue' | 'Priest' | 'Shaman' | 'Mage' | 'Warlock' | 'Druid'

export const CLASS_COLORS: Record<WowClass, string> = {
  Warrior: '#C69B6D',
  Paladin: '#F48CBA',
  Hunter: '#AAD372',
  Rogue: '#FFF468',
  Priest: '#FFFFFF',
  Shaman: '#0070DD',
  Mage: '#3FC7EB',
  Warlock: '#8788EE',
  Druid: '#FF7C0A',
}

export const ALLIANCE_RACES = ['Human', 'Dwarf', 'Night Elf', 'Gnome', 'Skyborn'] as const
export type AllianceRace = (typeof ALLIANCE_RACES)[number]

/** WoW Forever Alliance race → class. Skyborn = High Order Skyborne. */
export const ALLIANCE_RACE_CLASSES: Record<AllianceRace, WowClass[]> = {
  Human: ['Warrior', 'Paladin', 'Hunter', 'Rogue', 'Priest', 'Mage', 'Warlock'],
  Dwarf: ['Warrior', 'Paladin', 'Hunter', 'Rogue', 'Priest', 'Shaman'],
  'Night Elf': ['Warrior', 'Hunter', 'Rogue', 'Priest', 'Druid'],
  Gnome: ['Warrior', 'Rogue', 'Priest', 'Mage', 'Warlock'],
  Skyborn: ['Warrior', 'Hunter', 'Rogue', 'Mage', 'Druid'],
}

export function classesForRace(race: string): WowClass[] {
  return ALLIANCE_RACE_CLASSES[race as AllianceRace] || []
}

export function racesForClass(wowClass: WowClass): AllianceRace[] {
  return ALLIANCE_RACES.filter((race) => ALLIANCE_RACE_CLASSES[race].includes(wowClass))
}

export function raceChoicesForClass(wowClass: WowClass, current?: string) {
  const races = racesForClass(wowClass)
  if (current && !races.includes(current as AllianceRace)) return [current, ...races]
  return races
}

export type Role = 'Tank' | 'Healer' | 'DPS'
export type Rank =
  | 'Guild Master'
  | 'Görevli'
  | 'Turx'
  | 'Alt'
  | 'Sosyal'
  | 'Officer'
  | 'Member'
  | 'Raider'
  | 'Social'

export type Member = {
  name: string
  level: number
  race: AllianceRace
  wowClass: WowClass
  spec: string
  role: Role
  rank: Rank
  attendance: number
  type: 'Main' | 'Alt'
  mainOf?: string
  professions: string[]
  parse: number
  player: string
}

export const MEMBERS: Member[] = []

export type Raid = {
  id: string
  name: string
  size: number
  unlock: string
  time: string
  tanks: number
  healers: number
  dps: number
}

export const RAIDS: Raid[] = [
  { id: 'barrow', name: 'Barrow Deeps', size: 10, unlock: '9 Aralık 2026', time: '21:00', tanks: 2, healers: 2, dps: 6 },
  { id: 'hyjal', name: 'Hyjal Summit', size: 20, unlock: '9 Aralık 2026', time: '21:00', tanks: 3, healers: 5, dps: 12 },
  { id: 'onyxia', name: "Onyxia's Lair", size: 40, unlock: '9 Aralık 2026', time: '21:00', tanks: 4, healers: 10, dps: 26 },
]

export const PHASES = [
  { phase: 'Phase 1', title: 'Barrow Deeps, Hyjal, Onyxia', date: '9 Aralık 2026', status: 'next' as const, items: ['Barrow Deeps (10)', 'Hyjal Summit (20)', "Onyxia's Lair (40)"] },
  { phase: 'Phase 2', title: 'Molten Core & Dire Maul', date: 'Q1 2027', status: 'future' as const, items: ['Molten Core (40)', 'Dire Maul Tribute', 'World Bosses'] },
  { phase: 'Phase 3', title: 'Blackwing Lair', date: 'Q2 2027', status: 'future' as const, items: ['Blackwing Lair (40)', 'Darkmoon Faire', 'Yeni Attunement'] },
  { phase: 'Phase 4', title: "Zul'Gurub & Forever+", date: 'Q3 2027', status: 'future' as const, items: ["Zul'Gurub (20)", 'Forever+ Dungeon', 'Yeni Talent Ağacı'] },
  { phase: 'Phase 5', title: 'Ahn’Qiraj', date: 'Q4 2027', status: 'future' as const, items: ['AQ20 / AQ40', 'Gates Event', 'Kalimdor Ödülleri'] },
]

export const ANNOUNCEMENTS: { author: string; rank: string; time: string; text: string }[] = [
  {
    author: 'Sonat',
    rank: 'Guild Master',
    time: 'Bugün 20:30',
    text: 'WoW: Forever sunucu açılışı ve Phase 1 hazırlıkları tüm hızıyla sürüyor! Barrow Deeps, Hyjal Summit ve Onyxia raid kadroları için ön kayıtlar açıldı. Lütfen profilinizden Main karakterinizi, rolünüzü ve mesleklerinizi eksiksiz tanımlayın.',
  },
  {
    author: 'TURX Subay Heyeti',
    rank: 'Officer',
    time: 'Dün 18:45',
    text: 'Guild Bankası malzeme ve consumable destek fonu devrede. Raid öncesi iksir, flask ve enchant ihtiyaçlarınızı Banka sekmesinden talep edebilirsiniz. Talepler subay heyetimiz tarafından onaylanacaktır.',
  },
  {
    author: 'Raid Lead',
    rank: 'Raid Leader',
    time: '2 gün önce',
    text: 'Raid saatlerimiz 21:00 UTC+3 olarak sabitlenmiştir. Raide katılacak tüm üyelerimizin en geç 20:45\'te Discord ses kanalında hazır bulunmaları ve gerekli boss taktiklerini strateji sekmesinden incelemeleri önemlidir.',
  },
]

export const STREAMS: { name: string; title: string; viewers: number; live: boolean }[] = []

export const BANK_ITEMS = [
  { name: 'Major Healing Potion', category: 'Potions', qty: 0, max: 200 },
  { name: 'Greater Fire Protection Potion', category: 'Potions', qty: 0, max: 120 },
  { name: 'Flask of the Titans', category: 'Potions', qty: 0, max: 40 },
  { name: 'Elixir of the Mongoose', category: 'Potions', qty: 0, max: 120 },
  { name: 'Arcanite Bar', category: 'Gems', qty: 0, max: 40 },
  { name: 'Large Brilliant Shard', category: 'Gems', qty: 0, max: 100 },
  { name: 'Huge Emerald', category: 'Gems', qty: 0, max: 20 },
  { name: 'Enchant Weapon — Crusader', category: 'Enchants', qty: 0, max: 20 },
  { name: 'Enchant Chest — Greater Stats', category: 'Enchants', qty: 0, max: 30 },
  { name: 'Enchant Weapon — Spell Power', category: 'Enchants', qty: 0, max: 15 },
]

export const CONSUMABLES = [
  { name: 'Flask (Titans / Supreme Power / Distilled Wisdom)', required: true },
  { name: 'Greater Fire Protection Potion (Onyxia)', required: true },
  { name: 'Major Healing / Mana Potion x10', required: true },
  { name: 'Rol uyumlu Elixir (Mongoose / Greater Arcane)', required: true },
  { name: 'Buff Food (Smoked Desert Dumplings / Nightfin Soup)', required: false },
  { name: 'Weapon Oil / Sharpening Stone', required: false },
]

export const BOSS_TACTICS = [
  {
    raid: 'Barrow Deeps (10-Man)',
    boss: 'Deepscar Matriarch → Sonya Darkhallow (8 Boss)',
    summary:
      'WoW: Forever Phase 1 10 kişilik giriş raidi. Attunement gerektirmez; 2 Tank, 2 Healer ve 6 DPS dizilimiyle temizlenir. Kesin boss mekanikleri 9 Aralık açılış haftasında canlı loglarla güncellenecektir.',
    tips: [
      'Giriş koşulu: Attunement gerekmez (Level 60)',
      'Önerilen kadro: 2 Tank · 2 Healer · 6 DPS',
      '20:45 alanda toplanma, Full Consumables & Repair',
    ],
  },
  {
    raid: 'Hyjal Summit (20-Man)',
    boss: 'Bandalar → The Wild King (13 Boss)',
    summary:
      'WoW: Forever Phase 1 20 kişilik ana progress raidi. Attunement gerektirmez; 3 Tank, 5 Healer ve 12 DPS kadrosuyla ilerlenir. Detaylı boss taktikleri 9 Aralık açılışında canlı keşiflerle eklenecektir.',
    tips: [
      'Giriş koşulu: Attunement gerekmez (Level 60)',
      'Önerilen kadro: 3 Tank · 5 Healer · 12 DPS',
      'DBM Core, Attune ve RCLootCouncil güncel olmalı',
    ],
  },
  {
    raid: "Onyxia's Lair (40-Man)",
    boss: 'Onyxia',
    summary:
      'Phase 1 40 kişilik ejderha raidi. Giriş için Drakefire Amulet (Onyxia Attunement) zorunludur. Phase 2’de Fireball ve Whelp kontrolü, Phase 3’te Deep Breath için Fire Resistance ve Fear Ward rotasyonu kritik önem taşır.',
    tips: [
      'Giriş koşulu: Drakefire Amulet (Zorunlu)',
      'Phase 2: Ranged dağınık, Whelp’ler AoE grubunda',
      'Phase 3: Tank önünde kesintisiz Fear Ward rotasyonu',
    ],
  },
]

export const ATTUNEMENTS = [
  {
    id: 'onyxia',
    name: "Onyxia's Lair — Drakefire Amulet",
    required: true,
    note: 'Phase 1’de attunement gerektiren tek raid. Barrow Deeps ve Hyjal Summit attunement gerektirmez.',
    done: 0,
    total: 40,
  },
]

export type GuildAddon = {
  id: string
  name: string
  curseforgeQuery: string
  curseforgeUrl: string
  required: boolean
  category: string
  summary: string
  highlights: string[]
  image: string
  command?: string
}

export type CurseForgeStep = {
  step: string
  title: string
  description: string
}

export const CURSEFORGE_GUIDE = {
  title: 'CurseForge Uygulaması ile Hızlı Kurulum',
  subtitle:
    'Addonları el ile klasöre taşımakla uğraşmayın; CurseForge uygulaması tüm eklentileri doğru WoW: Forever klasörüne tek tıkla kurar ve güncel tutar.',
  downloadUrl: 'https://www.curseforge.com/download/app',
  image: '/images/addons/curseforge-guide.jpg',
  tip: 'CurseForge indirme ekranında Overwolf olmadan çalışan hafif "Standalone" sürümü seçmenizi öneririz.',
  ingameNote:
    'Kurulumdan sonra karakter seçim ekranının sol altındaki "AddOns" menüsünden eklentilerin aktif olduğunu kontrol edin.',
  steps: [
    {
      step: '01',
      title: 'CurseForge Uygulamasını İndir',
      description: 'curseforge.com/download/app adresinden masaüstü uygulamasını (tercihen Standalone) indirip kurun.',
    },
    {
      step: '02',
      title: 'WoW: Forever Klasörünü Seç',
      description:
        'World of Warcraft sekmesine girip sağ üstteki sürüm menüsünden WoW: Forever / Classic kurulumunu seçin (görünmezse Scan / Locate Game ile klasörü gösterin).',
    },
    {
      step: '03',
      title: 'Addonları Ara ve Yükle',
      description:
        'Get More Addons sekmesinde aşağıdaki eklenti adlarını tek tıkla kopyalayıp aratın ve "Install" butonuna basarak kurun.',
    },
    {
      step: '04',
      title: 'Raid Öncesi Güncelle',
      description:
        'Her raid günü öncesi "My Addons" sekmesinden "Update All" butonuna basarak DBM Core ve RCLootCouncil başta olmak üzere tüm paketleri güncel tutun.',
    },
  ] satisfies CurseForgeStep[],
}

export const ADDONS: GuildAddon[] = [
  {
    id: 'rclootcouncil',
    name: 'RCLootCouncil',
    curseforgeQuery: 'RCLootCouncil',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=RCLootCouncil',
    required: true,
    category: 'Raid Loot',
    summary:
      'Boss kesildikten sonra oyun içi pencereden hızlıca loot talebi (BIS / Major / Minor / OS / Pass) toplar. Nihai dağıtım her zaman TURX Öncelik Sırası ve Devam Puanı kurallarına göre yapılır.',
    highlights: ['Tek tıkla loot talep oylaması', 'TURX öncelik sistemine tam uyum'],
    image: '/images/addons/rclootcouncil.jpg',
    command: '/rc',
  },
  {
    id: 'attune',
    name: 'Attune',
    curseforgeQuery: 'Attune',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=Attune',
    required: true,
    category: 'Attunement Takibi',
    summary:
      'Raid ve zindan giriş görev zincirlerini (özellikle Onyxia — Drakefire Amulet) görsel ağaç yapısıyla adım adım takip eder ve ilerlemenizi lonca içi otomatik paylaşır.',
    highlights: ['Görsel görev zinciri ağacı', 'Lonca içi otomatik ilerleme senkronizasyonu'],
    image: '/images/addons/attune.jpg',
    command: '/attune',
  },
  {
    id: 'dbm-core',
    name: 'Deadly Boss Mods (DBM Core)',
    curseforgeQuery: 'Deadly Boss Mods',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=Deadly%20Boss%20Mods',
    required: true,
    category: 'Boss Uyarıları',
    summary:
      'Boss yetenek geri sayımları, faz geçişleri, kritik alan hasarı uyarıları ve pull timer sunarak tüm raid ekibinin tek ritimde ve hatasız hareket etmesini sağlar.',
    highlights: ['Canlı yetenek geri sayım barları', 'Sesli & görsel kritik mekanik uyarıları'],
    image: '/images/addons/dbm.jpg',
    command: '/dbm',
  },
  {
    id: 'atlasloot',
    name: 'AtlasLoot',
    curseforgeQuery: 'AtlasLoot',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=AtlasLoot',
    required: false,
    category: 'Ganimet Tablosu',
    summary:
      'Raid, zindan, PvP ve meslek eşyalarının düşme tablolarını oyun içinden anında inceleyip hedef BIS ekipmanlarınızı ve set parçalarınızı kolayca planlamanızı sağlar.',
    highlights: ['Boss bazlı tam loot katalogları', 'Favori eşya & set önizleme'],
    image: '/images/addons/atlasloot.jpg',
    command: '/al',
  },
  {
    id: 'polestar',
    name: 'Polestar',
    curseforgeQuery: 'Polestar',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=Polestar',
    required: false,
    category: 'Leveling Rehberi',
    summary:
      '1–60 seviye kasma rotalarını adım adım takip etmenizi sağlayan, ekran üstü 3B yönlendirme oku ve akıllı görev hatırlatmaları sunan ücretsiz açık kaynak rehber addonu.',
    highlights: ['Adım adım 1–60 leveling rotaları', 'Ekran üstü 3B navigasyon oku'],
    image: '/images/addons/polestar.jpg',
  },
  {
    id: 'layerswap',
    name: 'LayerSwap',
    curseforgeQuery: 'Layer-Swap',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=Layer-Swap',
    required: false,
    category: 'Katman Geçişi',
    summary:
      'Kalabalık haritalarda tek tıkla farklı sunucu katmanına (layer) geçiş yapmanıza yardımcı olur ve bulunduğunuz güncel layer numarasını arayüzde anlık gösterir.',
    highlights: ['Aktif layer numarasını anlık gösterim', 'Yoğun bölgelerde hızlı katman değişimi'],
    image: '/images/addons/layerswap.jpg',
  },
  {
    id: 'dungeon-journal',
    name: 'Dungeon Journal',
    curseforgeQuery: 'DungeonJournal',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=DungeonJournal',
    required: false,
    category: 'Zindan Rehberi',
    summary:
      'Zindan ve raid bosslarının yeteneklerini, ganimet listelerini, görev zincirlerini ve giriş haritalarını oyun içinde modern bir rehber penceresinde bir araya getirir.',
    highlights: ['Boss yetenek & mekanik özeti', 'Zindan görevleri ve giriş haritaları'],
    image: '/images/addons/dungeon-journal.jpg',
    command: '/dj',
  },
  {
    id: 'questie',
    name: 'Questie',
    curseforgeQuery: 'Questie',
    curseforgeUrl: 'https://www.curseforge.com/wow/search?class=addons&search=Questie',
    required: false,
    category: 'Görev Haritası',
    summary:
      'Dünya haritasında ve minimap üzerinde alınabilir, devam eden ve teslim edilecek tüm görev noktalarını simgelerle işaretleyerek hızlı ve eksiksiz görev takibi sunar.',
    highlights: ['Harita & minimap görev işaretleri', 'Hedef mob ve eşya konum ipuçları'],
    image: '/images/addons/questie.jpg',
    command: '/questie',
  },
]

export const ACTIVE_POLL = {
  id: 'phase1-loot',
  active: false,
  question: 'Phase 1 için ana loot sistemimiz ne olsun?',
  endsIn: 'Tamamlandı',
  options: [
    { id: 'lc', label: 'Loot Council' },
    { id: 'epgp', label: 'EPGP' },
    { id: 'dkp', label: 'DKP' },
    { id: 'hybrid', label: 'Hibrit (LC + Soft Reserve)' },
  ],
}
