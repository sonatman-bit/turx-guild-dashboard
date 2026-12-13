import type { WowClass } from './guild-data'
import type { LiveRosterPlayer } from './barrow-deeps-guide'
import type { RaidBossGuide, RaidGuideConfig, RaidUtilityCallout } from './raid-tactics-types'

export const ONYXIA_BOSS_GUIDES: RaidBossGuide[] = [
  {
    id: 'onyxia-phase1',
    order: 1,
    published: true,
    name: 'Faz 1 — Yer Fazı (%100 → %65)',
    subtitle: 'Kuzey Duvarı Tanklama · Cleave, Flame Breath & Tail Sweep',
    wing: 'lair',
    wingLabel: '3 Fazlı Ejderha Karşılaşması (40-Man)',
    locationLabel: 'Onyxia Mağarası — Ana Salon',
    difficulty: 'Orta',
    damageSchools: ['Physical', 'Fire'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Flask of the Titans', 'Elixir of the Mongoose'],
    summary:
      'İlk yer fazında Onyxia kuzey duvara sırtı dönük (kafası kuzeye) tanklanır. Ejderhanın önü (Flame Breath / Cleave) ve arkası (Tail Sweep — yumurta mağarasına savurur!) KESİNLİKLE YASAKTIR; tüm Melee ve Ranged yan karın açılarında (saat 4 ve 8) durur. %65’e yaklaşırken threat’i sıfırlamaya hazırlanın ve Whelp mağaralarına savrulmayın.',
    ptrNote: 'WoW: Forever Notu: Giriş için çantada Drakefire Amulet zorunludur (+15 Fire Resistance). Classic T2 kask yerine Season 1 Tier kafa tokenı ve Head of Onyxia düşer.',
    mapPin: { x: 50, y: 42 },
    arenaImage: '/images/raids/onyxia/arena-chamber.svg',
    arenaLegend: 'Baş & Kuyruk YASAK · Sadece sağ/sol yan karından vur · %65’te Faz 2 uçuşu başlar!',
    abilities: [
      {
        name: 'Flame Breath & Cleave (Ön Koni)',
        school: 'Multi',
        severity: 'critical',
        description: 'Önündeki koniye ağır Fire + fiziksel Cleave vurur; tank hariç herkesi tekler.',
        counter: 'MT Onyxia’yı en kuzey duvar girintisine çeker ve kafasını kuzeybatı/kuzeyduvar açısına kilitler.',
      },
      {
        name: 'Tail Sweep (Kuyruk Savurması)',
        school: 'Physical',
        severity: 'critical',
        description: 'Arka konide duranları sertçe geriye fırlatır — doğu/batı Whelp yumurta mağaralarına uçan raid’i wipe eder!',
        counter: 'ASLA Onyxia’nın arkasından geçmeyin! Yalnızca sol ve sağ yan açılarda (Wing/Flank) pozisyon alın.',
      },
      {
        name: 'Threat Yönetimi (%65 Geçişi)',
        school: 'Physical',
        severity: 'high',
        description: 'Faz 1’de aggro çeken DPS ejderhayı döndürüp tüm raidi yakar.',
        counter: 'Tank tam threat oturtmadan DPS yüklenmeyin; %67–65 aralığında threat’i kontrol altında tutun.',
      },
    ],
    roleDirectives: {
      tank: ['MT Onyxia’yı kuzey duvara sabitleyip yüzünü raidden tamamen uzağa çevirir; OT yavru mağara kapılarını gözler.'],
      healer: ['MT’ye sürekli Fire Prot + ağır tank heal verin; yan kanatlarda durup kuyruktan ve kafadan uzak kalın.'],
      melee: ['SADECE sağ/sol yan karın açısında durun; pozisyon değiştirirken bile kuyruk arkasından geçmeyin!'],
      ranged: ['İki yan duvara yakın bölgede spread durun; aggro barınızı %80 altında tutun.'],
    },
    bossMarkers: [
      { label: 'Onyxia (Faz 1)', sublabel: 'Kafa Kuzeye Sabit', x: 50, y: 28, tone: 'boss' },
      { label: 'Sol Yumurta Mağarası', sublabel: 'Savrulma = Whelp!', x: 18, y: 48, tone: 'add' },
      { label: 'Sağ Yumurta Mağarası', sublabel: 'Savrulma = Whelp!', x: 82, y: 48, tone: 'add' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 28, angleDeg: -90, spreadDeg: 75, length: 15, tone: 'danger', label: 'Flame Breath (YASAK)' },
      { kind: 'cone', x: 50, y: 28, angleDeg: 90, spreadDeg: 65, length: 17, tone: 'arcane', label: 'Tail Sweep (Kuyruk!)' },
      { kind: 'circle', x: 32, y: 50, r: 9, tone: 'safe', label: 'Sol Güvenli Kanat', dashed: true },
      { kind: 'circle', x: 68, y: 50, r: 9, tone: 'safe', label: 'Sağ Güvenli Kanat', dashed: true },
    ],
    arrows: [],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Kuzey Duvar Ana Tank', x: 50, y: 12 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Whelp Kapısı Gözcüsü', x: 35, y: 34 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Sol Kanat DPS', x: 40, y: 31 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Sağ Kanat DPS', x: 60, y: 31 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Sol MT Heal', x: 30, y: 48 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Sağ MT Heal', x: 70, y: 48 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Sol Raid Heal', x: 34, y: 63 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Yan DPS', x: 26, y: 56 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Sağ Yan DPS', x: 74, y: 56 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Güney Yan DPS', x: 66, y: 64 },
    ],
  },
  {
    id: 'onyxia-phase2',
    order: 2,
    published: true,
    name: 'Faz 2 — Hava Fazı (%65 → %40)',
    subtitle: 'Deep Breath Kaçış Şeritleri · Whelps & Onyxian Lair Guards',
    wing: 'lair',
    wingLabel: '3 Fazlı Ejderha Karşılaşması (40-Man)',
    locationLabel: 'Onyxia Mağarası — Hava & Yavru Mağaraları',
    difficulty: 'Çok Zor',
    damageSchools: ['Fire', 'Physical'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Major Healing Potion', 'Major Mana Potion'],
    summary:
      'En kritik wipe fazı! %65 HP’de Onyxia havalanır ve melee erişemez. İki yan mağaradan sürekli Whelp sürüleri ve WoW: Forever sürümüne özel zorlu Onyxian Lair Guard’lar çıkar. "Onyxia begins to cast Deep Breath" uyarısı geldiği saniye uçuş ekseninin DİK AÇISINA (kenar duvarlara) koşun; tüm Ranged & DoT sınıfları %40’a kadar aralıksız havaya vurur.',
    mapPin: { x: 50, y: 62 },
    arenaImage: '/images/raids/onyxia/arena-chamber.svg',
    arenaLegend: 'DEEP BREATH uyarısında uçuş çizgisine DİK kaç · OT Whelp + Lair Guard toplar · %40’ta yere iner!',
    abilities: [
      {
        name: 'Deep Breath (Ölümcül Alev Uçuşu)',
        school: 'Multi',
        severity: 'critical',
        description: '"Onyxia begins to cast Deep Breath" anonsuyla salonu baştan başa ateşle süpürür — isabet alanları anında öldürür.',
        counter: 'Ranged 6+ yd spread durur (Fireball azaltır). Deep Breath anonsunda ejderhanın baktığı doğrultunun tam YANINA (dik açı) koşun ve Greater Fire Protection Potion için!',
      },
      {
        name: 'Onyxian Whelps & Onyxian Lair Guards',
        school: 'Physical',
        severity: 'critical',
        description: 'Sol ve sağ mağaralardan Whelp dalgaları gelir; ayrıca Forever ayarında güçlü Onyxian Lair Guard’lar spawn olur.',
        counter: '2 OT mağara önlerinden gelen Whelp + Lair Guardları merkezde toplayıp AoE + Melee focus ile eritir.',
      },
    ],
    roleDirectives: {
      tank: ['OT’ler sol/sağ yavru mağaralarını tutar; Onyxian Lair Guard çıktığı an tauntlayıp melee’nin önüne getirir.'],
      healer: ['Fireball yiyen ve Lair Guard tanklayan hedefleri ayakta tutun; Deep Breath çizgisinden ilk önce siz çıkın!'],
      melee: ['Onyxia havadayken 1. göreviniz Onyxian Lair Guard ve Whelp’leri temizlemektir (%40 inişine kadar threat yapmayın).'],
      ranged: ['DoT/Wand/Nuke ile Onyxia’yı %40’a indirin; 6+ yd spread durun ve Deep Breath yönünden yan duvarlara kaçın.'],
    },
    bossMarkers: [
      { label: 'Onyxia (Havada)', sublabel: 'Deep Breath Uyarısı!', x: 50, y: 45, tone: 'boss' },
      { label: 'Sol Whelp & Guard', sublabel: 'OT + AoE', x: 22, y: 50, tone: 'add' },
      { label: 'Sağ Whelp & Guard', sublabel: 'OT + AoE', x: 78, y: 50, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 45, r: 16, tone: 'danger', label: 'Deep Breath Tehlike Şeridi', dashed: true },
    ],
    arrows: [
      { fromX: 40, fromY: 54, toX: 25, toY: 66, tone: 'gold', label: 'Dik Açıya Kaç!' },
      { fromX: 60, fromY: 54, toX: 75, toY: 66, tone: 'gold', label: 'Dik Açıya Kaç!' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'İniş Pozisyonu (Kuzey) + Guard', x: 50, y: 18 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Whelp & Lair Guard Toplama', x: 30, y: 48 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Lair Guard Focus', x: 38, y: 50 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Whelp AoE / Guard', x: 62, y: 50 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Sol Spread Heal', x: 25, y: 66 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Merkez-Güney Heal', x: 50, y: 72 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Sağ Spread Heal', x: 75, y: 66 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Onyxia Hava Burn (Sol)', x: 22, y: 34 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Onyxia Hava Burn (Güney)', x: 50, y: 83 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Onyxia Hava Burn (Sağ)', x: 78, y: 34 },
    ],
  },
  {
    id: 'onyxia-phase3',
    order: 3,
    published: true,
    name: 'Faz 3 — Son Yer Fazı (%40 → %0)',
    subtitle: 'Bellowing Roar (AoE Fear) · Lav Yarıkları & Enrage Burn',
    wing: 'lair',
    wingLabel: '3 Fazlı Ejderha Karşılaşması (40-Man)',
    locationLabel: 'Onyxia Mağarası — Lav Çatlakları',
    difficulty: 'Zor',
    damageSchools: ['Fire', 'Shadow', 'Physical'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Stoneshield Potion (Tank)', 'Major Healing Potion'],
    summary:
      '%40 HP’de Onyxia yere iner ve yerdeki Lav Yarıkları (Lava Cracks) ateş püskürtmeye başlar. En büyük tehlike olan Bellowing Roar (global Fear) oyuncuları lav yarıklarının içine koşturur ve tankın threat’ini düşürür! Tremor Totem / Fear Ward / Berserker Rage rotasyonu zorunludur. İnişten sonra tank 3–5 saniye threat oturtur, ardından Enrage / mana bitmeden boss bitirilir.',
    mapPin: { x: 50, y: 24 },
    arenaImage: '/images/raids/onyxia/arena-chamber.svg',
    arenaLegend: 'İnişte 3sn Threat Bekle · Bellowing Roar’da Tremor/Fear Ward! · Lav Yarıklarına BASMA · Yan Kanattan Burn',
    abilities: [
      {
        name: 'Bellowing Roar (Global Fear) & Lava Cracks',
        school: 'Shadow',
        severity: 'critical',
        description: 'Tüm raidi korkutur (Fear) ve aktif hale gelen yerdeki lav yarıkları yüksek ateş hasarı vurur; korkan oyuncular lavda yanar.',
        counter: 'Priestler tanka ve healerlara Fear Ward atar, Shamanlar Tremor Totem yeniler, Warriorlar Berserker Rage ile Fear kırar! Lav çatlaklarından uzak taş zeminde durun.',
      },
      {
        name: 'İniş Threat Sıfırlaması & Enrage Baskısı',
        school: 'Physical',
        severity: 'critical',
        description: 'Onyxia yere indiğinde aggro tablosu karışıktır; ayrıca uzayan Faz 3 healer manasını ve sert enrage sınırını zorlar.',
        counter: 'İndiği saniye DPS ateş kesip tankın kuzey duvara sabitlemesini bekler; ardından Faz 1 gibi yan kanatlardan tam burn açılır.',
      },
    ],
    roleDirectives: {
      tank: ['İner inmez Onyxia’yı tekrar kuzey duvara çevirin; Fear yememek için Berserker Rage / Fear Ward aktif tutun.'],
      healer: ['Fear Ward’ı tankta yenileyin, Fear sonrası lavda yananları anında kurtarın, son burn için mana potu kullanın.'],
      melee: ['İnişten sonra tank sabitleyene kadar 3 sn bekleyin; sonra yan karından Execution/CD burn açın.'],
      ranged: ['Lav çatlaklarının ortasında değil temiz taş alanlarda yan kanatta durun; Whelp kalanları süpürüp bossu bitirin.'],
    },
    bossMarkers: [
      { label: 'Onyxia (Faz 3)', sublabel: 'Fear Ward + Burn!', x: 50, y: 28, tone: 'boss' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 28, angleDeg: -90, spreadDeg: 75, length: 14, tone: 'danger', label: 'Flame Breath' },
      { kind: 'circle', x: 35, y: 65, r: 7, tone: 'danger', label: 'Lav Yarığı', dashed: true },
      { kind: 'circle', x: 65, y: 65, r: 7, tone: 'danger', label: 'Lav Yarığı', dashed: true },
      { kind: 'circle', x: 50, y: 50, r: 8, tone: 'danger', label: 'Lav Yarığı', dashed: true },
    ],
    arrows: [],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Kuzey Duvar + Fear Ward', x: 50, y: 12 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: '2. Threat + Kalan Whelp', x: 37, y: 30 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Sol Kanat Execute', x: 40, y: 31 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Sağ Kanat Execute', x: 60, y: 31 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal + Fear Ward', x: 29, y: 45 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Tremor / Tank Heal', x: 71, y: 45 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Lav Hasarı Kurtarma', x: 50, y: 74 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Taş Zemin DPS', x: 24, y: 58 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Taş Zemin DPS', x: 50, y: 83 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Taş Zemin DPS', x: 76, y: 58 },
    ],
  },
]

function buildOnyxiaUtilityCallouts(_bossId: string, players: LiveRosterPlayer[]): RaidUtilityCallout[] {
  const byClass = (cls: WowClass) => players.filter((p) => p.wowClass === cls).map((p) => p.characterName)
  const priests = byClass('Priest')
  const shamans = byClass('Shaman')
  const warriors = byClass('Warrior')
  const mages = byClass('Mage')
  const paladins = byClass('Paladin')

  const out: RaidUtilityCallout[] = []
  if (priests.length || shamans.length) {
    out.push({
      roleTag: 'Faz 3 Fear Koruması (Kritik!)',
      players: [...priests, ...shamans],
      note: 'Priest (Dwarf) Fear Ward ve Shaman Tremor Totem ile Bellowing Roar sırasında MT ve grubu korkudan koruyun.',
    })
  }
  if (paladins.length || shamans.length) {
    out.push({
      roleTag: 'Fire Resistance Aura / Totem',
      players: [...paladins, ...shamans],
      note: 'Tüm raid gruplarına Fire Resistance Aura / Totem dağıtın; Drakefire Amulet (+15 FR) çantada olmalı.',
    })
  }
  if (mages.length || warriors.length) {
    out.push({
      roleTag: 'Whelp AoE & Lair Guard Kontrolü',
      players: [...mages, ...warriors],
      note: 'Faz 2’de yan mağaralardan gelen Whelp ve Onyxian Lair Guardları merkezde toplayıp hızlıca temizleyin.',
    })
  }
  return out
}

export const ONYXIA_RAID_CONFIG: RaidGuideConfig = {
  raidId: 'onyxia',
  badges: [
    { label: '40-Man · Phase 1', tone: 'gold' },
    { label: 'Drakefire Amulet ZORUNLU', tone: 'rose' },
    { label: '3 Fazlı Ejderha', tone: 'neon' },
  ],
  tacticsTabLabel: 'Faz Taktikleri & Yerleşim (3 Faz)',
  roadmapTabLabel: 'Mağara Planı & Attunement',
  defaultRosterLabel: "Onyxia's Lair 40-Man",
  teamSizeLabel: '40 Kişi (Ana Pozisyon Şablonu)',
  wings: [
    { id: 'lair', title: "Onyxia's Lair — 3 Faz Taktik Panosu", badgeText: 'Faz 1 · Faz 2 · Faz 3', accentTone: 'gold' },
  ],
  bosses: ONYXIA_BOSS_GUIDES,
  buildUtilityCallouts: buildOnyxiaUtilityCallouts,
  overview: {
    title: "Onyxia's Lair — 40-Man Raid Rehberi",
    subtitle:
      'Dustwallow Marsh (Wyrmbog) içindeki 40 kişilik ejderha inine girmek için her oyuncuda Drakefire Amulet zorunludur. Phase 1 için 3 fazlı pozisyon planı.',
    roadmapImage: '/images/raids/onyxia/roadmap.svg',
    roadmapTitle: "Onyxia's Lair — Mağara Girişi, Whelp Yuvaları & Faz Alanları",
    roadmapSubtitle: 'Faz pinine tıklayarak ilgili fazın yerleşim haritasına geçin',
    facts: [
      { label: 'Oyuncu Sayısı', value: '40 Kişi (Haftalık Reset)' },
      { label: 'Giriş Şartı', value: 'Drakefire Amulet (UBRS Zinciri)' },
      { label: 'Pasif Bonus', value: 'Amulet +15 Fire Resistance' },
      { label: 'Faz Geçişleri', value: '%65 (Hava) · %40 (Son Yer)' },
      { label: 'Önerilen Kadro', value: '3–4 Tank · 8–10 Healer · 26 DPS' },
      { label: 'WoW: Forever Loot', value: 'Season 1 Tier Kafa + Head of Onyxia' },
    ],
    entrancesTitle: 'Mağara Girişi & Kapı Şartı',
    entrances: [
      {
        name: "Wyrmbog Mağara Girişi (Dustwallow Marsh)",
        coords: 'Dustwallow Marsh (52, 76)',
        note: 'Kapıdan geçebilmek için tüm 40 oyuncunun çantasında Drakefire Amulet bulunması zorunludur (Attune sekmesinden takip edilebilir).',
        mapPin: { x: 50, y: 88 },
      },
      {
        name: 'Onyxian Warder Trash Koridoru',
        coords: 'Giriş Tüneli',
        note: 'Trash grupları tek tek çekilir; Fire Nova alanından çıkılır ve Flame Lash (FR düşürür) sonrası dikkatli ilerlenir.',
      },
    ],
    keyGate: {
      title: 'Drakefire Amulet (Onyxia Attunement) & Özel Kurallar',
      summary:
        'Phase 1 içinde Attunement isteyen tek raid Onyxia’s Lair’dir. Zincir Upper Blackrock Spire (General Drakkisath) kesimiyle tamamlanır ve taşıyıcıya +15 Fire Resistance sağlar.',
      items: [
        { boss: 'Attunement', label: 'Drakefire Amulet Çantada Olmalı' },
        { boss: 'Faz 1 (%100-%65)', label: 'Sadece Yan Kanat (Kafa & Kuyruk Yasak)' },
        { boss: 'Faz 2 (%65-%40)', label: 'Deep Breath Dik Kaçış + Lair Guards' },
        { boss: 'Faz 3 (%40-%0)', label: 'Bellowing Roar Fear Ward + Lav Yarıkları' },
      ],
    },
    trashWarnings: [
      'Onyxian Warder gruplarını asla aynı anda 2 pack çekmeyin — Fire Nova ve Flame Lash birleşirse tank düşer.',
      'Faz 1 ve Faz 3’te sol/sağ mağara ağızlarına Tail Sweep ile savrulmak ekstra Whelp patlatır; kuyruk arkasından geçmeyin.',
      'Faz 2’de WoW: Forever sürümünde çıkan Onyxian Lair Guard’lar sert vurur; OT tarafından anında yakalanmalıdır.',
    ],
    prepChecklist: [
      {
        title: 'Zorunlu Giriş & Direnç',
        items: ['Drakefire Amulet (+15 FR)', 'Greater Fire Protection Potion x3–5', 'Fire Resistance Aura / Totem', 'Onyxia Scale Cloak (Opsiyonel)'],
      },
      {
        title: 'Tank & Healer Paketi',
        items: ['Flask of the Titans / Wisdom', 'Greater Stoneshield Potion', 'Major Mana Potion + Dark Rune', 'Fear Ward & Tremor Totem Hazır'],
      },
      {
        title: 'DPS & Yardımcı',
        items: ['Elixir of the Mongoose / Greater Arcane', 'Major Healing Potion & Bandage', 'Whelp AoE İçin Sapper / Grenade', 'DBM Core Güncel'],
      },
    ],
  },
}
