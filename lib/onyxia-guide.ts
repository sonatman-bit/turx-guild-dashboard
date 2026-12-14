import type { WowClass } from './guild-data'
import type { LiveRosterPlayer } from './barrow-deeps-guide'
import type { RaidBossGuide, RaidGuideConfig, RaidUtilityCallout } from './raid-tactics-types'

export const ONYXIA_BOSS_GUIDES: RaidBossGuide[] = [
  {
    id: 'onyxia-phase1',
    order: 1,
    published: true,
    updatedDate: '13 Ara 2026 · Forever Phase 1',
    name: 'Faz 1 — Yer Fazı (%100 → %65)',
    subtitle: 'Kuzey Duvarı Tanklama · Flame Breath, Wing Buffet & Tail Sweep',
    wing: 'lair',
    wingLabel: '3 Fazlı Ejderha Karşılaşması (40-Man)',
    locationLabel: 'Onyxia Mağarası — Ana Salon',
    difficulty: 'Orta',
    damageSchools: ['Physical', 'Fire'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Flask of the Titans', 'Elixir of the Mongoose'],
    quickMeta: [
      { label: 'Kadro', value: '40 Kişi · 3T / 9H / 28D' },
      { label: 'Faz Aralığı', value: '%100 → %65 HP' },
      { label: 'Giriş Şartı', value: 'Drakefire Amulet (+15 FR)' },
      { label: 'Güvenli Açı', value: 'Sadece Sağ / Sol Yan Kanat' },
      { label: 'Yumurta Tuzağı', value: 'Kuyruk Arkasına Geçme!' },
    ],
    wipeCondition:
      'Tail Sweep ile oyuncuların sol/sağ yumurta mağaralarına uçup Whelp sürüsü açması ya da DPS’in aggro çekip Flame Breath’i raide çevirmesidir.',
    summary:
      'İlk yer fazında Onyxia kuzey duvara sırtı dönük (kafası kuzeye) tanklanır. Ejderhanın önü (Flame Breath / Cleave) ve arkası (Tail Sweep — yumurta mağarasına savurur!) KESİNLİKLE YASAKTIR; tüm Melee ve Ranged yan karın açılarında (saat 4 ve 8) durur. %65’e yaklaşırken threat’i kontrol altında tutun.',
    abilitiesIntro:
      'Onyxia Faz 1 oyun içi ejderha yetenekleri ve 40 kişilik yerleşim çözümleri:',
    ptrNote: 'WoW: Forever Notu: Giriş için çantada Drakefire Amulet zorunludur (+15 Fire Resistance). Classic T2 kask yerine Season 1 Tier kafa tokenı ve Head of Onyxia düşer.',
    mapPin: { x: 50, y: 42 },
    arenaImage: '/images/raids/onyxia/arena-chamber.svg',
    arenaLegend: 'Baş & Kuyruk YASAK · Sadece sağ/sol yan karından vur · %65’te Faz 2 uçuşu başlar!',
    abilities: [
      {
        name: 'Flame Breath',
        school: 'Multi',
        severity: 'critical',
        castInfo: 'Ön Koni Ateş + Cleave',
        damageNote: 'Tank Hariç Herkese Tek Atar',
        telegraph: 'Ejderhanın başını kaldırıp kuzeye alev püskürtmesi',
        dispellable: 'none',
        description:
          'Önündeki geniş koniye yüksek Fire + fiziksel Cleave darbesi vurur; tank dışında ön açıda kalan herkesi anında öldürür.',
        counter:
          'MT Onyxia’yı en kuzey duvar girintisine çeker ve kafasını kuzey duvar açısına sabitler; Greater Fire Protection Potion aktif tutulur.',
      },
      {
        name: 'Tail Sweep',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Arka Koni Savurma',
        damageNote: 'Whelp Mağaralarına Fırlatır!',
        telegraph: 'Devasa kuyruğun arka alanı süpürmesi',
        dispellable: 'none',
        description:
          'Arka konide duran oyuncuları sertçe geriye fırlatarak doğu ve batıdaki Whelp yumurta mağaralarının içine savurur.',
        counter:
          'ASLA Onyxia’nın arkasından geçmeyin! Pozisyon değiştirirken dahi yan duvarlara yakın, kuyruktan uzak durun.',
      },
      {
        name: 'Wing Buffet & Threat Reset',
        school: 'Physical',
        severity: 'high',
        castInfo: 'Ön Knockback + Threat Azaltma',
        damageNote: 'OT İkinci Threat Takibi',
        telegraph: 'Kanat çırpma ile MT’yi geriye itip aggro düşürme',
        dispellable: 'none',
        description:
          'Aktif tankı savurup tehdidini düşürür; dikkatsiz DPS aggro alırsa ejderhayı yan kanatlara döndürür.',
        counter:
          'MT sırtını kuzey duvara yakın tutar; DPS aggro barını %80 altında tutarak %65’e temiz geçiş sağlar.',
      },
    ],
    fightLoop: {
      title: 'Faz 1 Akışı (%100 → %65)',
      subtitle: 'Güvenli MT çekişi sonrası sadece yan kanatlardan kontrollü hasar.',
      steps: [
        {
          step: 1,
          title: 'Kuzey Duvar Sabitlemesi',
          detail: 'MT 5 saniye threat kurup ejderhanın kafasını kuzey duvara kilitler.',
          badge: 'Pull',
        },
        {
          step: 2,
          title: 'Sağ / Sol Yan Kanat Yerleşimi',
          detail: '40 kişilik kadro kafa ve kuyruktan uzak sağ/sol yan ceplere yerleşir.',
          badge: 'Pozisyon',
        },
        {
          step: 3,
          title: '%65 Uçuş Hazırlığı',
          detail: 'Melee %66 civarı yanlara çekilir; mağara kapılarındaki OT’ler Whelp dalgasına hazırlanır.',
          badge: 'Geçiş',
        },
      ],
    },
    roleDirectives: {
      tank: ['MT Onyxia’yı kuzey duvara sabitleyip yüzünü raidden tamamen uzağa çevirir; OT yavru mağara kapılarını gözler.'],
      healer: ['MT’ye sürekli Fire Prot + ağır tank heal verin; yan kanatlarda durup kuyruktan ve kafadan uzak kalın.'],
      melee: ['SADECE sağ/sol yan karın açısında durun; pozisyon değiştirirken bile kuyruk arkasından geçmeyin!'],
      ranged: ['İki yan duvara yakın bölgede spread durun; aggro barınızı %80 altında tutun.'],
    },
    faq: [
      {
        question: 'Soru: Tek bir kişi yumurta mağarasına savrulursa ne olur?',
        answer:
          'Mağaradaki yumurtalar çatlayarak onlarca Onyxian Whelp çıkarır ve Faz 1’de ekibi wipe eder; kuyruk konisinden mutlak suretle uzak durun.',
      },
    ],
    notableLoot: {
      summary: "Onyxia's Lair 40-Man Ödülleri: Season 1 Tier Kafa Tokenları, Head of Onyxia ve ejderha dropları.",
      items: [
        {
          name: 'Season 1 Tier Helm Token (Forever)',
          slot: 'Tier Kafa Token',
          stats: 'WoW: Forever Season 1 sınıf kafa tokenı',
          rarity: 'epic',
        },
        {
          name: 'Head of Onyxia',
          slot: 'Quest / Ödül',
          stats: 'Başkent görev zinciri için özel ejderha ödülü',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Onyxia (Faz 1)', sublabel: 'Kafa Kuzeye Sabit', x: 50, y: 28, tone: 'boss' },
      { label: 'Sol Yumurta Mağarası', sublabel: 'Savrulma = Whelp!', x: 18, y: 48, tone: 'add' },
      { label: 'Sağ Yumurta Mağarası', sublabel: 'Savrulma = Whelp!', x: 82, y: 48, tone: 'add' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 28, angleDeg: -90, spreadDeg: 75, length: 15, tone: 'danger', label: 'Flame Breath (YASAK)' },
      { kind: 'cone', x: 50, y: 28, angleDeg: 90, spreadDeg: 65, length: 17, tone: 'arcane', label: 'Tail Sweep (Kuyruk!)' },
      { kind: 'circle', x: 32, y: 50, r: 9, tone: 'safe', label: 'Güvenli Yan Kanat', dashed: true },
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
    updatedDate: '13 Ara 2026 · Forever Phase 1',
    name: 'Faz 2 — Hava Fazı (%65 → %40)',
    subtitle: 'Deep Breath Kaçış · Whelps & Onyxian Lair Guards',
    wing: 'lair',
    wingLabel: '3 Fazlı Ejderha Karşılaşması (40-Man)',
    locationLabel: 'Onyxia Mağarası — Hava & Yavru Mağaraları',
    difficulty: 'Çok Zor',
    damageSchools: ['Fire', 'Physical'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Major Healing Potion', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Kadro', value: '40 Kişi · 3T / 9H / 28D' },
      { label: 'Faz Aralığı', value: '%65 → %40 HP (Hava)' },
      { label: 'Wipe Mekaniği', value: 'Deep Breath Ateş Çizgisi' },
      { label: 'Forever Add', value: 'Onyxian Lair Guards' },
      { label: 'Ranged Görev', value: '6+ yd Spread + Havaya Burn' },
    ],
    wipeCondition:
      'Deep Breath anonsunda ejderhanın uçuş ekseninin dik açısına kaçmayıp yanarak ölmek ya da Onyxian Lair Guard / Whelp sürülerinin healerları kesmesidir.',
    summary:
      'En kritik wipe fazı! %65 HP’de Onyxia havalanır. İki yan mağaradan sürekli Whelp sürüleri ve WoW: Forever’a özel sert Onyxian Lair Guard’lar çıkar. "Onyxia begins to cast Deep Breath" uyarısı geldiği saniye uçuş çizgisinin DİK AÇISINA (yan duvarlara) koşun; Ranged 6+ yd spread ile %40’a kadar havaya vurur.',
    abilitiesIntro:
      'Faz 2 hava savaşı sırasında Onyxia ve mağara koruyucularının yetenekleri ve Türkçe çözümleri:',
    mapPin: { x: 50, y: 62 },
    arenaImage: '/images/raids/onyxia/arena-chamber.svg',
    arenaLegend: 'DEEP BREATH’te dik açıya kaç (1 temsili ok) · OT Whelp + Lair Guard toplar · %40’ta yere iner!',
    abilities: [
      {
        name: 'Deep Breath',
        school: 'Multi',
        severity: 'critical',
        castInfo: 'Anonslu Alev Uçuşu',
        damageNote: 'Şerittekilere Anında Ölüm',
        telegraph: '"Onyxia begins to cast Deep Breath!" + ejderhanın hedef aldığı doğrultu',
        dispellable: 'none',
        description:
          'Salonun bir ucundan diğer ucuna ateş çizgisiyle uçar; hatta yakalanan oyuncuları yüksek Fire hasarıyla siler.',
        counter:
          'Uçuş ekseninin tam DİK AÇISINA (sol veya sağ duvar ceplerine) koşun ve Greater Fire Protection Potion basın!',
      },
      {
        name: 'Fireball',
        school: 'Multi',
        severity: 'high',
        castInfo: 'Havadan Hedefli Fire AoE',
        damageNote: 'Sıçrayan Fire + Threat Azaltma',
        telegraph: 'Havadan rastgele oyuncuya inen ateş topu',
        dispellable: 'none',
        description:
          'Rastgele oyuncuya Fireball atarak çevresindekilere de sıçrayan hasar verir.',
        counter:
          'Ranged ve Healerlar salonda en az 6+ yard spread durur ki tek Fireball tek kişiye değsin.',
      },
      {
        name: 'Onyxian Whelps & Onyxian Lair Guards',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Yan Mağara Dalgaları',
        damageNote: 'Forever Sert Lair Guard Hasarı',
        telegraph: 'Doğu/Batı kapılarından akın eden Whelp & büyük ejderha muhafızları',
        dispellable: 'none',
        description:
          'Whelp sürüleriyle birlikte WoW: Forever ayarında yüksek hasarlı Onyxian Lair Guard’lar spawn olur.',
        counter:
          'OT’ler kapı önlerinden Whelp + Lair Guard’ları merkezde toplar; Melee Lair Guardlara ve AoE temizliğine odaklanır.',
      },
    ],
    fightLoop: {
      title: 'Faz 2 Akışı (%65 → %40 Hava Kontrolü)',
      subtitle: 'Hızlı havaya hasar, kontrollü Whelp/Guard temizliği ve sıfır Deep Breath kaybı.',
      steps: [
        {
          step: 1,
          title: '6+ yd Spread & Mağara Kontrolü',
          detail: 'OT’ler sol/sağ mağara önlerinden Whelp + Lair Guard’ları toplarken Ranged aralıksız havaya vurur.',
          badge: 'Add Kontrolü',
        },
        {
          step: 2,
          title: 'Deep Breath Dik Kaçış',
          detail: 'Anons geldiği saniye ejderhanın ön hattı boşaltılıp dik duvarlara kayılır.',
          badge: 'Hayatta Kalma',
        },
        {
          step: 3,
          title: '%40 İniş Hazırlığı',
          detail: '%42’de Ranged threat yavaşlatır; MT kuzey iniş noktasını bekler.',
          badge: 'İniş',
        },
      ],
    },
    roleDirectives: {
      tank: ['OT’ler sol/sağ yavru mağaralarını tutar; Onyxian Lair Guard çıktığı an tauntlayıp melee’nin önüne getirir.'],
      healer: ['Fireball yiyen ve Lair Guard tanklayan hedefleri ayakta tutun; Deep Breath çizgisinden ilk önce siz çıkın!'],
      melee: ['Onyxia havadayken 1. göreviniz Onyxian Lair Guard ve Whelp’leri temizlemektir (%40 inişine kadar threat yapmayın).'],
      ranged: ['DoT/Wand/Nuke ile Onyxia’yı %40’a indirin; 6+ yd spread durun ve Deep Breath yönünden yan duvarlara kaçın.'],
    },
    faq: [
      {
        question: 'Soru: Faz 2 neden mümkün olduğunca hızlı geçilmeli?',
        answer:
          'Faz 2 uzadıkça ekstra Lair Guard ve Whelp dalgaları gelir, healer manası tükenir ve Deep Breath riski artar; Ranged full CD ile %40’a basmalıdır.',
      },
    ],
    notableLoot: {
      summary: 'Faz 2 özel dikkat: Whelp ve Lair Guard temizliği sonrası inişte Tier Head şansı.',
      items: [
        {
          name: 'Onyxian Lair Guard Drop / XP',
          slot: 'Add Temizliği',
          stats: 'Faz 2 kontrolünü sağlayan OT + AoE grubu başarısı',
          rarity: 'rare',
        },
      ],
    },
    bossMarkers: [
      { label: 'Onyxia (Havada)', sublabel: 'Deep Breath Uyarısı!', x: 50, y: 45, tone: 'boss' },
      { label: 'Sol Whelp & Guard', sublabel: 'OT + AoE', x: 22, y: 50, tone: 'add' },
      { label: 'Sağ Whelp & Guard', sublabel: 'OT + AoE', x: 78, y: 50, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 45, r: 15, tone: 'danger', label: 'Deep Breath Şeridi', dashed: true },
    ],
    arrows: [
      { fromX: 40, fromY: 54, toX: 25, toY: 66, tone: 'gold', label: 'Dik Açıya Kaç!' },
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
    updatedDate: '13 Ara 2026 · Forever Phase 1',
    name: 'Faz 3 — Son Yer Fazı (%40 → %0)',
    subtitle: 'Bellowing Roar (AoE Fear) · Lav Yarıkları & Execute Burn',
    wing: 'lair',
    wingLabel: '3 Fazlı Ejderha Karşılaşması (40-Man)',
    locationLabel: 'Onyxia Mağarası — Lav Çatlakları',
    difficulty: 'Zor',
    damageSchools: ['Fire', 'Shadow', 'Physical'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Stoneshield Potion (Tank)', 'Major Healing Potion'],
    quickMeta: [
      { label: 'Kadro', value: '40 Kişi · 3T / 9H / 28D' },
      { label: 'Faz Aralığı', value: '%40 → %0 HP (İniş)' },
      { label: 'Korku Mekaniği', value: 'Bellowing Roar (Fear Ward!)' },
      { label: 'Zemin Tehlikesi', value: 'Eruption Lav Yarıkları' },
      { label: 'Kural', value: 'İnişte 3–5sn Threat Bekle' },
    ],
    wipeCondition:
      'İnişten hemen sonra tank threat oturtmadan DPS basıp ejderhayı döndürmek veya Tremor/Fear Ward eksikliği nedeniyle Bellowing Roar yiyip lav yarıklarının içinde ölmektir.',
    summary:
      '%40 HP’de Onyxia yere iner ve yerdeki Lav Yarıkları (Eruption) ateş püskürtmeye başlar. En büyük tehlike olan Bellowing Roar (global Fear) oyuncuları lav yarıklarına koşturur! Tremor Totem / Fear Ward / Berserker Rage zorunludur. İnişte tank 3–5s threat oturtur, ardından yan kanatlardan boss bitirilir.',
    abilitiesIntro:
      'Faz 3 final inişi sırasında Bellowing Roar, lav püskürmeleri ve threat kontrolü:',
    mapPin: { x: 50, y: 24 },
    arenaImage: '/images/raids/onyxia/arena-chamber.svg',
    arenaLegend: 'İnişte 3sn Threat Bekle · Bellowing Roar = Tremor/Fear Ward · 1 temsili Lav Yarığı · Yan Kanat Burn',
    abilities: [
      {
        name: 'Bellowing Roar',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Global AoE Fear (~3s)',
        damageNote: 'Korkanları Lava Koşturur + Threat Drop',
        telegraph: '"Onyxia takes in a deep breath..." yerine kükrer ve korku yayar',
        dispellable: 'none',
        description:
          'Tüm raidi korkutur (Fear) ve korkan oyuncuları rastgele lav yarıklarının içine sürükler; tank Fear yerse ejderha dönebilir.',
        counter:
          'Priestler MT/healerlara Fear Ward atar, Shamanlar Tremor Totem yeniler, Warriorlar Berserker Rage ile Fear kırar!',
      },
      {
        name: 'Eruption (Lava Cracks)',
        school: 'Multi',
        severity: 'critical',
        castInfo: 'Periyodik Lav Püskürmesi',
        damageNote: 'Yüksek Fire Alan Hasarı',
        telegraph: 'Mağara zeminindeki çatlaklardan yükselen kızıl lav dumanı',
        dispellable: 'none',
        description:
          'Salon zeminindeki çatlaklar aktif hale gelip aralıklı lav püskürtür; üzerine basan veya Fear ile içine koşanları yakar.',
        counter:
          'Çatlakların arasında kalan temiz taş zeminde durun; Greater Fire Protection Potion aktif tutulur.',
      },
      {
        name: 'Flame Breath & Landing Threat Reset',
        school: 'Physical',
        severity: 'critical',
        castInfo: '%40 İniş Aggro Karışması',
        damageNote: 'Ön Koni Tek Atar',
        telegraph: 'Ejderhanın yere inip ilk hedefe dönmesi',
        dispellable: 'none',
        description:
          'Yere indiğinde aggro tablosu karışıktır ve yanlış yöne Flame Breath atabilir.',
        counter:
          'İndiği an DPS 3–5 sn bekler, MT kuzey duvara sabitler; sonrasında Faz 1 gibi sağ/sol yan kanattan Execute ile kesilir.',
      },
    ],
    fightLoop: {
      title: 'Faz 3 Akışı (%40 → %0 Final İnfaz)',
      subtitle: 'Güvenli iniş threati, kesintisiz Fear Ward/Tremor ve hızlı Execute.',
      steps: [
        {
          step: 1,
          title: '3–5 Saniye İniş Sabitlemesi',
          detail: 'DPS bekler, MT kuzey duvara çevirir ve Fear Ward + Tremor Totem kontrol edilir.',
          badge: 'İniş',
        },
        {
          step: 2,
          title: 'Temiz Taş Zemin & Fear Kırma',
          detail: 'Lav çatlaklarından uzak yan ceplerde kalınır; Bellowing Roar Fear’ı anında bozulur.',
          badge: 'Kontrol',
        },
        {
          step: 3,
          title: 'Execute & Son Burn',
          detail: 'Kalan son Whelp’ler süpürülüp %20 Execute bandında tüm büyük CD’lerle ejderha indirilir.',
          badge: 'Kill',
        },
      ],
    },
    roleDirectives: {
      tank: ['İner inmez Onyxia’yı tekrar kuzey duvara çevirin; Fear yememek için Berserker Rage / Fear Ward aktif tutun.'],
      healer: ['Fear Ward’ı tankta yenileyin, Fear sonrası lavda yananları anında kurtarın, son burn için mana potu kullanın.'],
      melee: ['İnişten sonra tank sabitleyene kadar 3–5 sn bekleyin; sonra yan karından Execution/CD burn açın.'],
      ranged: ['Lav çatlaklarının ortasında değil temiz taş alanlarda yan kanatta durun; Whelp kalanları süpürüp bossu bitirin.'],
    },
    faq: [
      {
        question: 'Soru: Faz 3 inişinde neden hemen DPS açmıyoruz?',
        answer:
          'Faz 2’de havaya vuran Rangedların veya Whelp tutanların aggrosu inişte karışabilir; MT kuzey duvara sabitlemeden vurmak tüm yan kanadı Flame Breath’e kurban eder.',
      },
    ],
    notableLoot: {
      summary: "Onyxia's Lair Kill Loot: Season 1 Tier Kafa Tokenları, Head of Onyxia ve 18-slot Onyxia çantası.",
      items: [
        {
          name: 'Head of Onyxia & Tier Helm',
          slot: 'Final Kill Ödülü',
          stats: '40-Man Onyxia kesimi sonrası sandık/boss ödülleri',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Onyxia (Faz 3)', sublabel: 'Fear Ward + Burn!', x: 50, y: 28, tone: 'boss' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 28, angleDeg: -90, spreadDeg: 75, length: 14, tone: 'danger', label: 'Flame Breath' },
      { kind: 'circle', x: 50, y: 55, r: 8.5, tone: 'danger', label: 'Lav Yarığı (Eruption)', dashed: true },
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
  teamSizeLabel: '40 Kişi · Tam Kadro Yerleşimi',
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
