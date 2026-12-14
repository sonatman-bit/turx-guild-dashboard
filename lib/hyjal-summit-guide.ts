import type { WowClass } from './guild-data'
import type { LiveRosterPlayer } from './barrow-deeps-guide'
import type { RaidBossGuide, RaidGuideConfig, RaidUtilityCallout } from './raid-tactics-types'

export const HYJAL_BOSS_GUIDES: RaidBossGuide[] = [
  {
    id: 'hyjal-bandalar',
    order: 1,
    published: true,
    name: 'Bandalar, Summit Guardian',
    subtitle: 'Rootspire · 1. Boss · Sabit Dalga Döngüsü (Faz Geçişi Yok)',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Rootspire (Hyjal Summit 1. Boss)',
    difficulty: 'Giriş',
    damageSchools: ['Nature', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Elixir of the Mongoose', 'Major Healing Potion'],
    updatedDate: '13 Ara 2026 · Post-Nerf',
    wowheadNpcUrl: 'https://www.wowhead.com/forever/npc=249790',
    quickMeta: [
      { label: 'Raid', value: 'Hyjal Summit · 20 Kişi' },
      { label: 'Tank', value: '2 Tank (1 Boss · 1 Treant)' },
      { label: 'Tahmini Süre', value: '3–9 dk (Gear’a göre)' },
      { label: 'Faz Yapısı', value: 'Faz Yok (Sabit Döngü)' },
      { label: 'Loot', value: 'ilvl 65 · Nadir ilvl 75 · Tier Yok' },
    ],
    wipeCondition:
      'Tek başına hiçbir yetenek öldürmez; raid sadece Treant dalgaları biriktiğinde ve Heaven’s Wrath (mavi bomba) grubun ortasında patladığında wipe yer!',
    abilitiesIntro:
      'Bandalar’ın oyun içi 5 yeteneği vardır. Tek başına hiçbiri zor değildir; raid yalnızca Treant dalgaları biriktiği anda grup içinde Heaven’s Wrath patladığında wipe yer.',
    summary:
      'Rootspire platformundaki ilk karşılaşma: Bandalar dış halkadaki Treant’ları uyandırır, oyuncuları kökler, 3 oyuncuya patlayan mavi bomba (Heaven’s Wrath) bırakır ve tanka 15 yardlık ön koni (Wild Slash) vurur. Karşılaşmada faz geçişi yoktur — aynı 4 adımlı dalga döngüsü boss düşene kadar tekrarlanır.',
    mapPin: { x: 16, y: 80 },
    arenaImage: '/images/raids/hyjal-summit/arena-labyrinth.jpg',
    arenaLegend: 'Wild Slash (15yd) Sadece Tank · 1: OT Treant’ları Bossa Çek · 2: Mavi Parlayanlar Kenara (10yd) · 3: Roots Dispel',
    fightLoop: {
      title: 'Her Dalga Savaş Döngüsü (1 → 2 → 3 → 4)',
      subtitle:
        'Pull’da raid Bandalar’ın arkasında toplanır, MT Wild Slash’ı dışa çevirir ve boss ölene kadar bu 4 adım tekrarlanır:',
      steps: [
        {
          step: 1,
          title: 'Treant’ları Bossa Çek',
          detail: 'OT dış halkadan uyanan tüm Treant’ları yakalayıp doğrudan Bandalar’ın üstüne getirir; ekip cleave/AoE ile ikisini birden eritir.',
          badge: 'Force of Nature',
        },
        {
          step: 2,
          title: 'Mavi Parlayanlar Kenara!',
          detail: 'Heaven’s Wrath alan 3 oyuncu büyüyüp mavi parlar; casti iptal edip platform kenarına koşar, 5sn sonra patlayıp geri döner.',
          badge: '2.980 Nature · 10yd',
        },
        {
          step: 3,
          title: 'Roots Dispel (Öncelik Bombalıya)',
          detail: 'Healerlar Entangling Roots’u (Magic) anında siler. Hem köklü hem mavi parlayan oyuncu 1 numaralı dispel önceliğidir!',
          badge: 'Magic Dispel ✓',
        },
        {
          step: 4,
          title: 'Yeni Dalga Öncesi Bitir',
          detail: 'Bir sonraki Force of Nature başlamadan tüm Treant’lar öldürülür ki dalgalar üst üste binip tank ve healerları ezmesin.',
          badge: 'Faz Yok · Tekrarla',
        },
      ],
      footerNote: 'Faz geçişi yok — Treant, köklenme ve mavi bomba döngüsü Bandalar düşene kadar aynı şekilde devam eder.',
    },
    abilities: [
      {
        name: 'Wild Slash',
        school: 'Nature',
        severity: 'critical',
        castInfo: '1sn cast · ~20sn CD · 15 yd ön koni',
        damageNote: '5.311 Nature',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250494',
        description: 'Bandalar’ın önündeki 15 yardlık konide duran herkese 5.311 Nature hasarı vurur.',
        counter: 'MT bossu raidden tamamen uzağa çevirir; tank dışında hiçbir oyuncu ön koniye girmez.',
      },
      {
        name: 'Force of Nature',
        school: 'Nature',
        severity: 'critical',
        castInfo: '10sn channel · Pull’da & periyodik',
        damageNote: 'Dış Halka Treant Add’leri',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250316',
        description: 'Platformun dış halkasındaki Treant’ları uyandırır ve raide doğru koşturur.',
        counter: 'OT her Treant’ı hemen toplayıp Bandalar’ın üstüne çeker. Bir sonraki dalga gelmeden cleave/AoE ile bitirilmelidir.',
      },
      {
        name: "Heaven's Wrath",
        school: 'Nature',
        severity: 'critical',
        castInfo: '3 hedef · ~5sn gecikme · 10 yd patlama',
        damageNote: '2.980 Nature (10 yd)',
        telegraph: 'İşaretlenen 3 oyuncu büyür ve parlak mavi renkte parlar.',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250387',
        description: 'Treantlar uyandıktan kısa süre sonra 3 oyuncuyu işaretler; ~5sn sonra kendisine ve 10 yard içindeki herkese 2.980 Nature vurur.',
        counter: 'Mavi parladığın saniye casti iptal et ve platform kenarına koş; patladıktan sonra gruba dön. MT alırsa bossu çevirmeden melee’den geri adım atar.',
      },
      {
        name: 'Entangling Roots',
        school: 'Nature',
        severity: 'high',
        castInfo: '3sn cast · 9sn köklenme',
        damageNote: '9sn Hareket Kilidi',
        dispellable: 'magic',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250381',
        description: 'Seçilen oyuncuyu 9 saniye yere sabitler (Magic efekti).',
        counter: 'Healerlar anında dispel atar. Köklü oyuncu aynı anda Heaven’s Wrath taşıyorsa MUTLAKA 1. öncelik olarak temizleyin!',
      },
      {
        name: 'Thorns Aura',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Pasif Sürekli Aura',
        damageNote: '146 Nature / melee vuruşu',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1330887',
        description: 'Bandalar’a yapılan her yakın dövüş vuruşu saldırgana 146 Nature hasarı yansıtır.',
        counter: 'Healerlar meleelere düzenli HoT/Prayer of Mending atar; düşük gearlı melee oyuncular boss yerine Treant’lara odaklanabilir.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT: Bandalar’ı dışa çevirip Wild Slash (15yd · 5.311) konisini boş tut. Heaven’s Wrath alırsan bossu gruba çevirmeden hafifçe kenara çık.',
        'OT: Dış halkada uyanan tüm Treant’ları yakala ve yeni Force of Nature gelmeden cleave için Bandalar’ın tam üstüne taşı.',
      ],
      healer: [
        'Entangling Roots’u (Magic) anında dispelle — üzerinde Heaven’s Wrath (mavi parlama) olan köklü oyuncu her zaman 1. önceliktir!',
        'Thorns Aura (146/vuruş) nedeniyle meleye düzenli HoT / Prayer of Mending / Chain Heal döndür ve kenara bomba götürenleri top-up yap.',
      ],
      melee: [
        'Bandalar’ın tam arkasında toplanıp OT’nin getirdiği Treant’lara cleave at; ASLA ön 15 yardlık Wild Slash konisine girme.',
        'Büyüyüp mavi parladığın an (Heaven’s Wrath) kenara koşup patla, ardından dön. Gear düşükse boss yerine Treant’lara vurarak Thorns’u azalt.',
      ],
      ranged: [
        'Boss arkasında düzenli durup cleave/AoE ile Treant dalgalarını hızlı bitir; Thorns yemediğin için ana boss hasarını sırtla.',
        'Mavi parladığın saniye atmakta olduğun büyüyü iptal edip kenara (10+ yd uzağa) koş ve patlamadan sonra geri dön.',
      ],
    },
    bossMarkers: [
      { label: 'Bandalar', sublabel: '15yd Wild Slash (Dışa)', x: 50, y: 31, tone: 'boss' },
      { label: 'Treant #1', sublabel: '1: OT Bossa Çeker', x: 24, y: 38, tone: 'add' },
      { label: 'Treant #2', sublabel: '1: OT Bossa Çeker', x: 76, y: 38, tone: 'add' },
      { label: 'Mavi Bomba Kenar', sublabel: '2: Heaven’s Wrath (10yd)', x: 82, y: 72, tone: 'object' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 31, angleDeg: -90, spreadDeg: 75, length: 15, tone: 'danger', label: 'Wild Slash (15yd · 5.311)' },
      { kind: 'circle', x: 50, y: 52, r: 13, tone: 'safe', label: 'Stack / Cleave Alanı', dashed: true },
      { kind: 'circle', x: 82, y: 72, r: 9, tone: 'frost', label: '10yd Patlama', dashed: true },
      { kind: 'circle', x: 18, y: 72, r: 9, tone: 'frost', label: '10yd Patlama', dashed: true },
    ],
    arrows: [
      { fromX: 27, fromY: 39, toX: 43, toY: 35, tone: 'gold', label: '1: Treant Cleave' },
      { fromX: 73, fromY: 39, toX: 57, toY: 35, tone: 'gold', label: '1: Treant Cleave' },
      { fromX: 60, fromY: 57, toX: 78, toY: 69, tone: 'neon', label: '2: Mavi Parla → Kenar' },
      { fromX: 40, fromY: 57, toX: 22, toY: 69, tone: 'neon', label: '2: Kenara Kaç' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Bandalar (Önü Dışa)', x: 50, y: 15 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Treant Topla → Bossa', x: 38, y: 33 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka Cleave DPS', x: 46, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka Cleave DPS', x: 54, y: 45 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal + Roots Dispel', x: 41, y: 55 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid AoE + Dispel #1', x: 50, y: 59 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Melee HoT + Bombacı Heal', x: 59, y: 55 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Treant AoE + Boss', x: 35, y: 68 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Orta Boss + Bomba Kaç', x: 50, y: 74 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Treant AoE + Boss', x: 65, y: 68 },
    ],
    faq: [
      {
        question: "Heaven's Wrath (mavi bomba) dispel edilebilir mi?",
        answer:
          'Hayır. Heaven’s Wrath dispel edilemez; büyüyüp mavi parlayan 3 oyuncu 5 saniye içinde mutlaka platform kenarına (gruptan 10+ yard uzağa) koşmalıdır. Sadece Entangling Roots (Magic) dispel edilir.',
      },
      {
        question: 'Bandalar için kaç tank gerekiyor?',
        answer:
          '2 tank gerekir: Main Tank Bandalar’ı dışa çevirip Wild Slash’ı (15 yd, 5.311 Nature) yer; Off-Tank dış halkada uyanan Treant’ları toplayıp cleave için Bandalar’ın üstüne taşır.',
      },
      {
        question: 'Melee DPS neden sürekli Nature hasarı alıyor?',
        answer:
          'Bandalar üzerindeki Thorns Aura her yakın dövüş vuruşunda saldırgana 146 Nature hasarı yansıtır. Healerların melee’ye sürekli HoT tutması gerekir; ekip gear’ı düşükse melee’ler Treant temizliğine odaklanabilir.',
      },
      {
        question: 'Bandalar’da faz geçişi veya enrage var mı?',
        answer:
          'Faz geçişi yoktur — Treant + Kök + Mavi Bomba döngüsü boss ölene kadar aynı şekilde tekrarlanır. İyi donanımlı bir raid için ~3 dk, düşük gear için ~9 dk sürebilir.',
      },
      {
        question: 'Bandalar Tier Token düşürüyor mu?',
        answer:
          'Hayır, Tier token düşürmez. Çoğunlukla ilvl 65 eşyalar ve nadir olarak ilvl 75 Starbreaker Gauntlets düşer.',
      },
    ],
    notableLoot: {
      summary: 'Çoğunlukla ilvl 65 eşyalar düşer (19 drop); nadir ilvl 75 Starbreaker Gauntlets şansı vardır. Tier token düşürmez.',
      items: [
        {
          name: 'Starbreaker Gauntlets',
          slot: 'Hands (Plate)',
          stats: 'Nadir Chase Drop · Yüksek fiziksel / tank statları',
          ilvl: 75,
          rarity: 'epic',
          wowheadUrl: 'https://www.wowhead.com/forever',
        },
        {
          name: 'Dreampiercer',
          slot: 'Main Hand / Silah',
          stats: 'Yüksek Nature / DPS odaklı silah',
          ilvl: 65,
          rarity: 'epic',
          wowheadUrl: 'https://www.wowhead.com/forever',
        },
        {
          name: 'Seed of Eternity',
          slot: 'Trinket / Caster',
          stats: 'Healer & Caster mana / iyileştirme odaklı eşya',
          ilvl: 65,
          rarity: 'epic',
          wowheadUrl: 'https://www.wowhead.com/forever',
        },
        {
          name: "Bandalar's Grasp",
          slot: 'Hands',
          stats: 'Hyjal Summit açılış boss zırh parçası',
          ilvl: 65,
          rarity: 'epic',
          wowheadUrl: 'https://www.wowhead.com/forever',
        },
      ],
    },
  },
  {
    id: 'hyjal-ancient-of-decay',
    order: 2,
    published: true,
    name: 'Ancient of Decay',
    subtitle: 'Rotting Breath & Kenar Mycosis Dispel Mekaniği',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Verdant Labyrinth Orta Alan',
    difficulty: 'Orta',
    damageSchools: ['Nature', 'Poison'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Elixir of Poison Resistance', 'Major Mana Potion'],
    summary:
      'Önüne healing kesen Rotting Breath atan ve oyunculara Mycosis (hastalık) bırakan dev antik ağaç. Mycosis alan oyuncular sırayla odanın dış kenarına yürür; healerlar oyuncuyu KESİNLİKLE grubun ortasında dispellemez (dispel edildiği yere mantar havuzu bırakır!). Temiz alan kaldıkça raid daire çevresinde kayar.',
    mapPin: { x: 24, y: 65 },
    arenaImage: '/images/raids/hyjal-summit/arena-labyrinth.jpg',
    arenaLegend: 'Rotting Breath (Ön) YASAK · Mycosis dış kenara yürüyünce sırayla Dispel · Mantar alanlarından odayı döndür',
    abilities: [
      {
        name: 'Rotting Breath',
        school: 'Nature',
        severity: 'critical',
        description: 'Boss’un önündeki koniye vurur ve isabet alanların aldığı iyileştirmeyi (healing) ciddi oranda düşürür.',
        counter: 'Tank bossu raid’den uzağa çevirir; hiçbir Melee/Healer bossun önüne geçmez.',
      },
      {
        name: 'Mycosis (Kenar Dispel & Mantar Havuzu)',
        school: 'Poison',
        severity: 'critical',
        description: 'Rastgele oyunculara hastalık/mantar debuff’ı verir. Dispel edildiği an zemine hasar veren mantar alanı (Fungus) düşer.',
        counter: 'Debuff alan oyuncu hemen odanın EN DIŞ KENARINA yürür! Healerlar belirlenen sırayla (1-2-3) oyuncu kenara ulaşınca dispel atar; mantar büyürken uzaklaşın.',
      },
    ],
    roleDirectives: {
      tank: [
        'Bossu sabit ve raid’e arkası dönük tutun; oda mantarlarla doldukça yavaşça temiz sektöre doğru döndürün.',
      ],
      healer: [
        'ASLA grubun içinde Mycosis dispellemeyin! Oyuncu dış kenara yürüyene kadar bekleyip önceden belirlenen healer sırasıyla temizleyin.',
      ],
      melee: [
        'Boss arkasında kalın; Mycosis alırsanız saniyesinde dış kenara koşup dispel bekleyin ve hemen dönün.',
      ],
      ranged: [
        'Kenarlarda mantar bırakılacak boş şerit açın; temiz bölgeye doğru saat yönünde hep birlikte kayın.',
      ],
    },
    bossMarkers: [{ label: 'Ancient of Decay', sublabel: 'Saat Yönü Kaydır', x: 50, y: 36, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 36, angleDeg: -90, spreadDeg: 80, length: 16, tone: 'danger', label: 'Rotting Breath' },
      { kind: 'circle', x: 20, y: 62, r: 7, tone: 'danger', label: 'Kenar Mantar', dashed: true },
      { kind: 'circle', x: 80, y: 62, r: 7, tone: 'danger', label: 'Kenar Mantar', dashed: true },
    ],
    arrows: [
      { fromX: 38, fromY: 60, toX: 22, toY: 62, tone: 'emerald', label: 'Kenarda Dispel' },
      { fromX: 62, fromY: 60, toX: 78, toY: 62, tone: 'emerald', label: 'Kenarda Dispel' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Kuzey)', x: 50, y: 18 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Yedek Tank / Add', x: 40, y: 30 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS', x: 46, y: 49 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS', x: 54, y: 49 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal + 1. Dispel', x: 41, y: 63 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid Heal + 2. Dispel', x: 50, y: 67 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Kenar Heal + 3. Dispel', x: 59, y: 63 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Orta-Sol DPS', x: 35, y: 74 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney DPS', x: 50, y: 80 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Orta-Sağ DPS', x: 65, y: 74 },
    ],
  },
  {
    id: 'hyjal-timelost-battalion',
    order: 3,
    published: true,
    name: 'Time-Lost Battalion',
    subtitle: '3 Komutan + Ordu Dalgaları · Boulder Toss & Son Burn',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Doğu Avlusu (Labyrinth Courtyard)',
    difficulty: 'Zor',
    damageSchools: ['Physical', 'Arcane', 'Multi'],
    recommendedPotions: ['Stoneshield Potion (Tank)', 'Greater Fire Protection Potion', 'Major Healing Potion'],
    summary:
      'Sırayla sahaya giren 3 farklı komutan ve eşlik eden ordu askerleri karşılaşması. 1 tank yeni giren komutanı alırken diğer tanklar birlikleri toplar. Dev (Giant) komutanın önünde duranlar Boulder Toss ile TEK ATAR! Demon Hunter Fel Fire hedefinden uzak durun; finalde 3 komutan geri dönünce tüm CD’leri basıp hızlıca eritin.',
    mapPin: { x: 34, y: 76 },
    arenaImage: '/images/raids/hyjal-summit/arena-labyrinth.jpg',
    arenaLegend: 'Dev (Giant) önü TEK ATAR (Boulder Toss!) · Fel Fire hedefinden uzaklaş · Finalde 3 Komutan CD Burn',
    abilities: [
      {
        name: 'Boulder Toss (Dev Komutan)',
        school: 'Physical',
        severity: 'critical',
        description: 'Dev komutanın önüne doğru fırlattığı dev kaya; önünde duran herhangi bir oyuncuyu tek vuruşta öldürür.',
        counter: 'Dev komutanı duvara/dışa çevirin; ön çizgisinde (sarı/turuncu yön hattı) kimse durmaz.',
      },
      {
        name: 'Fel Fire & Ordu Dalgaları',
        school: 'Multi',
        severity: 'high',
        description: 'Demon Hunter rastgele oyunculara Fel Fire atar, aynı anda gelen ordu add’leri raidi bunaltabilir.',
        counter: 'Raid dağınık (spread) durur; healerlar Fel Fire ve debuffları hızlıca dispeller, OT’ler küçük askerleri toplar.',
      },
      {
        name: '3 Komutan Final Dönüşü',
        school: 'Physical',
        severity: 'critical',
        description: 'Son aşamada 3 komutan teker teker yüksek tempoda geri döner.',
        counter: 'Tüm büyük DPS burst CD’lerini ve potionları bu son burn aşamasına saklayın.',
      },
    ],
    roleDirectives: {
      tank: [
        '1 tank her yeni gelen komutanı kapıdan alır; diğer tanklar ordu add’lerini sabit toplar.',
        'Dev (Giant) komutanı asla raide doğru çevirmeyin.',
      ],
      healer: [
        'Fel Fire ve zararlı büyüleri anında dispelleyin; çoklu tank hasarına hazırlıklı olun.',
      ],
      melee: [
        'Dev’in önünden kesinlikle uzak durun; küçük askerlere cleave atıp son 3 komutanda CD açın.',
      ],
      ranged: [
        'Spread kalın, Fel Fire alanından hızla çıkın ve final komutan dönüşünde burst verin.',
      ],
    },
    bossMarkers: [
      { label: 'Aktif Komutan / Dev', sublabel: 'Önü Tek Atar!', x: 50, y: 30, tone: 'boss' },
      { label: 'Ordu Add’leri', sublabel: 'OT Grubu', x: 33, y: 48, tone: 'add' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 30, angleDeg: -90, spreadDeg: 55, length: 17, tone: 'danger', label: 'Boulder Toss (1-Shot!)' },
      { kind: 'circle', x: 52, y: 63, r: 16, tone: 'safe', label: 'Dağınık Ranged Alanı', dashed: true },
    ],
    arrows: [{ fromX: 33, fromY: 54, toX: 44, toY: 42, tone: 'gold', label: 'Add Toplama' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Komutan / Dev Tank', x: 50, y: 15 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Ordu Add Tank', x: 33, y: 40 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Komutan Arka DPS', x: 46, y: 43 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Add Cleave DPS', x: 55, y: 43 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT + OT Heal', x: 40, y: 60 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Hızlı Dispel + Raid', x: 50, y: 65 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Fel Fire Heal', x: 60, y: 60 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Spread Burn', x: 30, y: 68 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Alt Spread Burn', x: 50, y: 81 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Spread Burn', x: 70, y: 68 },
    ],
  },
  {
    id: 'hyjal-sylvestris',
    order: 4,
    published: true,
    name: 'Sylvestris Dusksong',
    subtitle: 'Okçu + Fırtına Kuşu (Ortak HP) · Elune’s Grace Geçişi',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Karlı Orman Geçidi (Labyrinth Çıkışı)',
    difficulty: 'Orta',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Free Action Potion'],
    summary:
      'Sylvestris ve Fırtına Kuşu AYNI can havuzunu paylaşır (hangisine vurursanız ikisi birden düşer). Kuş yakındaki oyuncuları yavaşlatıp elektrik darbesi vurduğu için Ranged uzak durur; birine Elune’s Grace gelince tüm DPS diğerine döner. Ok yağmurundan çıkın, Curse’leri anında silin ve tank büyük atışta CD açsın.',
    mapPin: { x: 42, y: 60 },
    arenaImage: '/images/raids/hyjal-summit/arena-labyrinth.jpg',
    arenaLegend: 'Ortak HP · Elune’s Grace açana VURMA (Diğerine dön) · Kuştan uzak dur · 10yd Spread + Decurse',
    abilities: [
      {
        name: 'Elune’s Grace (Hedef Değişimi)',
        school: 'Arcane',
        severity: 'critical',
        description: 'Okçu veya Kuş periyodik olarak Elune’s Grace alır — hasar azaltma / kalkan etkisi yaratır.',
        counter: 'Ortak HP paylaştıkları için hangisinde Elune’s Grace varsa hemen DİĞER hedefe geçin!',
      },
      {
        name: 'Fırtına Kuşu — Slow & Lightning Pulse',
        school: 'Nature',
        severity: 'high',
        description: 'Kuş etrafındaki oyuncuları yavaşlatır ve yakın alana sürekli yıldırım vurur.',
        counter: 'Ranged DPS kuştan tamamen uzak durur ve ok yağmuru (Arrow Rain) alanından anında çıkar.',
      },
      {
        name: 'Curse & Büyük Atış (Big Shot)',
        school: 'Physical',
        severity: 'high',
        description: 'Raide Curse uygular ve aktif tanka çok sert fiziksel ok atışı yapar.',
        counter: 'Mage/Druid anında Decurse atar; tank büyük atış anonsunda Shield Block / CD açar.',
      },
    ],
    roleDirectives: {
      tank: ['Bir tank Sylvestris’i, diğer tank Kuş’u ayrı tutar; büyük ok vuruşunda defensive CD açın.'],
      healer: ['10 yard spread durup ok yağmurundan çıkın; aktif tanka büyük atış öncesi ön-shield atın.'],
      melee: ['Elune’s Grace’i takip edip korumasız olan bossa vurun; ok yağmurunda kenara kayın.'],
      ranged: ['Kuştan uzak kalın, 10 yd spread alın ve Mage/Druid olarak Curse’leri saniyesinde temizleyin.'],
    },
    bossMarkers: [
      { label: 'Sylvestris (Okçu)', sublabel: 'Ortak HP #1', x: 38, y: 34, tone: 'boss' },
      { label: 'Fırtına Kuşu', sublabel: 'Ortak HP #2 (Slow!)', x: 65, y: 36, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 65, y: 36, r: 11, tone: 'frost', label: 'Kuş Slow + Yıldırım', dashed: true },
      { kind: 'circle', x: 45, y: 66, r: 7.5, tone: 'danger', label: 'Ok Yağmuru', dashed: true },
    ],
    arrows: [{ fromX: 43, fromY: 34, toX: 60, toY: 36, tone: 'neon', label: 'Elune’s Grace Swap' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Sylvestris Tank', x: 38, y: 20 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Kuş Tank', x: 65, y: 22 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Okçu / Swap DPS', x: 40, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Okçu / Swap DPS', x: 58, y: 46 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal', x: 36, y: 62 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'OT + Raid Heal', x: 61, y: 62 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Spread Raid Heal', x: 49, y: 74 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Spread + Decurse', x: 25, y: 66 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Spread', x: 49, y: 84 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Spread (Kuştan Uzak)', x: 76, y: 68 },
    ],
  },
  {
    id: 'hyjal-gloomlurker',
    order: 5,
    published: true,
    name: 'Old Gloomlurker',
    subtitle: 'Undergrove Sis Alanı · Threat Sıfırlama & Horror Ayırma',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'The Undergrove Sisli Ormanı',
    difficulty: 'Zor',
    damageSchools: ['Shadow', 'Physical'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Free Action Potion', 'Major Healing Potion'],
    summary:
      'Yoğun sisin görüşü kısıtladığı 2 tanklı savaş: Pull öncesi bossa ve çıkan küçük Horror’a mutlaka Raid Marker (Skull/Cross) koyun! Küçük Horror tüm raide hasar vurur (~20 saniyede eritilmeli) ama bossa yakın durursa boss onu İYİLEŞTİRİR — boss ile Horror’u ayırıp öyle kesin. Boss tankı geri itip threat sıfırlar; 2. tank saniyesinde Taunt atar.',
    mapPin: { x: 18, y: 36 },
    arenaImage: '/images/raids/hyjal-summit/arena-undergrove.jpg',
    arenaLegend: 'Sis = Raid Mark ŞART · Horror’u bosstan UZAKTA <20sn kes (yakınsa iyileşir!) · Knockback sonrası anında OT Taunt',
    abilities: [
      {
        name: 'Horror Add (Bosstan Uzakta Erit!)',
        school: 'Shadow',
        severity: 'critical',
        description: 'Çıkan küçük Horror mesafe fark etmeksizin tüm raide ağır hasar vurur; bossun yanındaysa boss tarafından iyileştirilir.',
        counter: 'OT Horror’u hemen bosstan uzağa çeker; tüm DPS 20 saniye dolmadan Hard-Switch ile eritir.',
      },
      {
        name: 'Tank Knockback & Threat Drop',
        school: 'Physical',
        severity: 'critical',
        description: 'Boss aktif tankı geriye fırlatıp tüm tehdidini sıfırlar.',
        counter: '2. Tank bossun arkasında/yanında değil yakın menzilde hazır bekler ve knockback anında saniyesinde Taunt basıp pozisyonunu düzeltir.',
      },
    ],
    roleDirectives: {
      tank: [
        '2 tank her knockback sonrası anında Taunt swap yapar; biri Horror çıkınca bosstan uzağa taşır.',
      ],
      healer: [
        'Horror yaşarken tüm raide yoğun AoE hasar gelir — Horror düşene kadar raid healing CD açabilirsiniz.',
      ],
      melee: ['Siste kaybolmamak için işaretli hedeflere yapışın; Horror bosstan ayrılınca saniyesinde eritin.'],
      ranged: ['Sis yüzünden menzil dışına düşmeyin, Horror marker’ı göründüğü an tam DPS switch atın.'],
    },
    bossMarkers: [
      { label: 'Old Gloomlurker', sublabel: '💀 Mark · Threat Swap', x: 42, y: 33, tone: 'boss' },
      { label: 'Horror Add', sublabel: '❌ Uzağa Çek (<20sn Kes!)', x: 70, y: 50, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 42, y: 33, r: 12, tone: 'arcane', label: 'Boss İyileştirme Alanı', dashed: true },
      { kind: 'circle', x: 50, y: 63, r: 15, tone: 'safe', label: 'Görüş / Heal Grubu', dashed: true },
    ],
    arrows: [{ fromX: 50, fromY: 42, toX: 68, toY: 50, tone: 'danger', label: 'Horror’u Ayır!' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Boss Tank #1', x: 40, y: 20 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Swap Taunt / Horror Ayır', x: 64, y: 40 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Boss / Horror Switch', x: 44, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Boss / Horror Switch', x: 54, y: 45 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Swap Heal', x: 41, y: 62 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Horror Raid AoE Heal', x: 50, y: 66 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Siste Menzil Heal', x: 59, y: 62 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Horror Burst #1', x: 35, y: 74 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Horror Burst #2', x: 50, y: 80 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Horror Burst #3', x: 66, y: 74 },
    ],
  },
  {
    id: 'hyjal-gharalis',
    order: 6,
    published: true,
    name: 'Gharalis the Abyssal',
    subtitle: '3 İnci Başlangıcı · Timsah ↔ Hayalet Fazı & Miasma Yıkama',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'Undergrove Su Kıyısı',
    difficulty: 'Zor',
    damageSchools: ['Nature', 'Shadow', 'Physical'],
    recommendedPotions: ['Stoneshield Potion (Tank)', 'Greater Shadow Protection Potion', 'Major Mana Potion'],
    summary:
      'Savaş 3 oyuncunun aynı anda incileri stantlara yerleştirmesiyle başlar. İlk aşamada dev timsahı %0’a indirirsiniz; ardından içinden bir Hayalet (Ghost) çıkar (2. tank tutar, tüm raid eritir). Sonra timsah %100 HP ile tekrar döner — potion ve CD’lerle tekrar kesilir! Tanklar büyük ısırık sonrası swap yapar; Miasma yiyen suya girip yıkar ama su kabarcıklanınca HEMEN çıkar.',
    mapPin: { x: 31, y: 20 },
    arenaImage: '/images/raids/hyjal-summit/arena-undergrove.jpg',
    arenaLegend: 'Büyük Isırıkta Tank Swap · Miasma suya yıka (Kabarcıkta ÇIK!) · Timsah 0% → Hayalet → Timsah x2 (CD Sakla)',
    abilities: [
      {
        name: 'Timsah → Hayalet → Timsah Fazı',
        school: 'Shadow',
        severity: 'critical',
        description: 'Timsah %0’a düşünce hayalet formu çıkar; hayalet ölünce timsah tam canla geri döner.',
        counter: '2. Tank hayalet çıkınca anında yakalar. 2. timsah dönüşüne pot ve DPS burst CD’lerini saklayın.',
      },
      {
        name: 'Miasma (Suda Yıkama) & Kabarcık',
        school: 'Nature',
        severity: 'high',
        description: 'Miasma debuff’ı su kenarına girerek yıkanır; ancak su fokurdadığında/kabarcıklandığında içinde kalmak öldürücüdür.',
        counter: 'Miasma alan oyuncu kıyıdaki suya basıp debuff’ı siler ve anında karaya döner; kabarcık uyarısında suya kimse girmez.',
      },
      {
        name: 'Heavy Bite (Tank Swap)',
        school: 'Physical',
        severity: 'high',
        description: 'Tank üzerinde ağır ısırık hasarı ve debuff bırakır.',
        counter: 'Her büyük ısırık sonrası tanklar temiz taunt swap uygular.',
      },
    ],
    roleDirectives: {
      tank: ['Büyük ısırıktan sonra mutlaka tank swap yapın; Hayalet çıktığında boşta kalan tank anında devralır.'],
      healer: ['Miasma yıkamaya suya gidenleri ve hayalet geçişindeki tank swap hasarını yakından izleyin.'],
      melee: ['Timsah arkasında durun; hayalet çıkınca hızlı hedef değiştirip 2. timsah için CD saklayın.'],
      ranged: ['3 inci taşıyıcısını önceden atayın; su kabarcıklandığında kıyıdan geri çekilin.'],
    },
    bossMarkers: [
      { label: 'Gharalis (Timsah)', sublabel: 'Isırıkta Swap', x: 50, y: 40, tone: 'boss' },
      { label: 'Hayalet Fazı (OT)', sublabel: '0% Sonrası Çıkar', x: 66, y: 48, tone: 'add' },
      { label: 'Su Kıyısı (Miasma)', sublabel: 'Yıka & Kabarcıkta Çık!', x: 26, y: 52, tone: 'object' },
    ],
    zones: [
      { kind: 'circle', x: 26, y: 52, r: 12, tone: 'frost', label: 'Miasma Yıkama Suyu', dashed: true },
    ],
    arrows: [{ fromX: 44, fromY: 56, toX: 29, toY: 52, tone: 'neon', label: 'Miasma Yıka' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Timsah Tank (Swap)', x: 50, y: 24 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Swap + Hayalet Tank', x: 64, y: 36 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS (İnci #1)', x: 46, y: 53 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS (İnci #2)', x: 54, y: 53 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Swap Heal', x: 42, y: 68 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid + Su Kenarı', x: 50, y: 72 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Raid Heal', x: 58, y: 68 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol DPS (İnci #3)', x: 37, y: 78 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Alt DPS', x: 50, y: 84 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ DPS', x: 64, y: 78 },
    ],
  },
  {
    id: 'hyjal-kathris',
    order: 7,
    published: true,
    name: 'Kathris the Haunted',
    subtitle: 'Duvar Bossu · Shriek Interrupt, Holy Wrath & Uzak Hayaletler',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'Undergrove Tapınak Harabeleri',
    difficulty: 'Çok Zor',
    damageSchools: ['Shadow', 'Arcane'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Major Mana Potion', 'Dark Rune'],
    summary:
      'Orta kanadın en zorlu duvar bosslarından biri (Tier Omuz token düşürür). 2 tank her Shadowbolt sonrasında swap yapar; HER Shriek kesinlikle interrupt edilir ve Curse’ler anında silinir. İşaretlenen oyuncular birlikte en uzağa koşar — oradan doğup bossa yürüyen hayaletler bossa değmeden öldürülmelidir! (Paladinler ~1.5 sn arayla Holy Wrath stun zinciri kurabilir).',
    mapPin: { x: 42, y: 35 },
    arenaImage: '/images/raids/hyjal-summit/arena-undergrove.jpg',
    arenaLegend: 'Shadowbolt’ta Tank Swap · HER Shriek KICK · İşaretliler EN UZAĞA koşar · Hayaletleri bossa değmeden kes!',
    abilities: [
      {
        name: 'Shriek & Shadowbolt Tank Swap',
        school: 'Shadow',
        severity: 'critical',
        description: 'Shriek tüm gruba yıkıcı korku/hasar verir; Shadowbolt tanka ağır Shadow debuff/darbe bırakır.',
        counter: 'Yakın interrupt rotasyonu (1-2-3 Kick/Pummel/Earth Shock) her Shriek’i keser; 2 tank her Shadowbolt’ta swap atar.',
      },
      {
        name: 'Marked Ghosts (Uzak Kaçış & Holy Wrath Zinciri)',
        school: 'Shadow',
        severity: 'critical',
        description: 'İşaretlenen oyunculardan hayaletler doğar ve bossa doğru yürür; her dalgada sayıları artar (bossa ulaşırlarsa wipe!).',
        counter: 'İşaretli oyuncular BİRLİKTE odanın en uzak köşesine koşar ki hayaletlerin yürüme süresi uzasın! Paladinler ~1.5 sn arayla Holy Wrath basarak hayaletleri stun kilitler; tüm AoE/Ranged eritir. AoE düşükse 3. dalga öncesi bossa burn!',
      },
    ],
    roleDirectives: {
      tank: ['Her Shadowbolt sonrasında anında Taunt swap yapın; Shriek rotasyonuna destek verin.'],
      healer: ['Curse’leri ve tank Shadow hasarını öncelikleyin; köşeye koşan işaretlileri canlı tutun.'],
      melee: ['Sırayla HER Shriek’i kesinlikle interrupt edin; işaretlenirseniz en uzak köşeye koşun.'],
      ranged: ['Doğan hayaletlere anında AoE/Frost Nova/slow ve DPS yüklenin; Paladinler Holy Wrath rotasyonu kurar.'],
    },
    bossMarkers: [
      { label: 'Kathris the Haunted', sublabel: 'Her Shriek KICK!', x: 35, y: 40, tone: 'boss' },
      { label: 'Hayalet Spawn Noktası', sublabel: 'İşaretliler En Uzağa!', x: 79, y: 52, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 79, y: 52, r: 9, tone: 'arcane', label: 'İşaretli Köşe', dashed: true },
    ],
    arrows: [
      { fromX: 52, fromY: 50, toX: 77, toY: 52, tone: 'neon', label: 'İşaretli Koş' },
      { fromX: 72, fromY: 45, toX: 43, toY: 41, tone: 'danger', label: 'Hayalet Yolu (KES!)' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Shadowbolt Swap #1', x: 34, y: 25 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Shadowbolt Swap #2', x: 43, y: 31 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Shriek Kick #1', x: 30, y: 50 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Shriek Kick #2 + Holy Wrath', x: 40, y: 51 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Swap Heal', x: 26, y: 66 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid Heal + Decurse', x: 38, y: 69 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Köşe Koşan Heal', x: 52, y: 68 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Hayalet AoE/Slow', x: 48, y: 57 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Hayalet AoE/Burn', x: 58, y: 58 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'En Uzak Yem / AoE', x: 62, y: 74 },
    ],
  },
  {
    id: 'hyjal-anara',
    order: 8,
    published: true,
    name: 'Anara Chillwind',
    subtitle: 'Southern Peaks · Moon/Shadow Mark Kenar Dispel & 2:25 Singularity',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Güney Zirveleri Batı Platosu',
    difficulty: 'Çok Zor',
    damageSchools: ['Arcane', 'Shadow', 'Frost'],
    recommendedPotions: ['Greater Arcane Protection Potion', 'Greater Shadow Protection Potion', 'Greater Frost Protection Potion'],
    summary:
      'Sıkı zamanlayıcıya sahip mark odaklı boss. Tanklar ateş debuff’ını gruptan uzağa bırakır. Ay (Moon) marklılar uzağa yıldız, Gölge (Shadow) marklılar EN KENARA koşup çekici kara delik bırakır — healerlar oyuncuyu SADECE KENARA GİDİNCE dispeller! Tüm raid 3 yard spread durur. Kritik tuzak: Singularity HP’ye göre değil ~2 dk 25 sn zamanlayıcıyla gelir — merkeze çekip öldürmeden önce bossu bitirin!',
    ptrNote: 'Canlı İpucu: Singularity (~2:25) sabit zamanlayıcılıdır — % bazlı değil, katı bir DPS race sınavıdır!',
    mapPin: { x: 62, y: 76 },
    arenaImage: '/images/raids/hyjal-summit/arena-peaks.jpg',
    arenaLegend: '3yd Spread · Moon/Shadow Mark EN KENARA koşup orada Dispel · ~2:25 Singularity gelmeden KES!',
    abilities: [
      {
        name: 'Moon & Shadow Mark (Kenarda Dispel!)',
        school: 'Shadow',
        severity: 'critical',
        description: 'Moon hasarlı/yavaşlatan yıldız, Shadow ise yakındakileri içine çeken ölümcül kara delik bırakır.',
        counter: 'Marklanan oyuncu anında EN KENARA koşar. Healerlar oyuncu kenara varmadan ASLA erken dispel atmaz!',
      },
      {
        name: 'Singularity (~2:25 Enrage Zamanlayıcısı)',
        school: 'Arcane',
        severity: 'critical',
        description: 'Yaklaşık 2 dakika 25 saniye dolduğunda tüm raidi merkeze çekip kısa süre içinde yok eder.',
        counter: 'Knockback sonrası raidi hızla top-up yapın, ancak tüm DPS maksimum uptime ve CD ile bossu ~2:25 dolmadan öldürün!',
      },
    ],
    roleDirectives: {
      tank: ['Ateş debuff’ını kenara bırakıp bossu ortaya yakın tutun; 2 tank temiz swap yapın.'],
      healer: ['Knockback sonrası raidi hızla doldurun; Moon/Shadow marklıları kenara varınca dispellediğinizden emin olun.'],
      melee: ['En az 3 yard mesafe bırakın; mark yerseniz DPS’i bırakıp kenara fırlayın.'],
      ranged: ['3+ yard spread durun, kara deliklerden uzak kalın ve tam DPS yarışı yapın.'],
    },
    bossMarkers: [{ label: 'Anara Chillwind', sublabel: '2:25 Timer DPS Yarışı!', x: 50, y: 42, tone: 'boss' }],
    zones: [
      { kind: 'circle', x: 50, y: 42, r: 9, tone: 'arcane', label: 'Singularity Çekim', dashed: true },
      { kind: 'circle', x: 18, y: 48, r: 7, tone: 'frost', label: 'Moon Yıldız (Kenar)', dashed: true },
      { kind: 'circle', x: 82, y: 48, r: 7.5, tone: 'danger', label: 'Kara Delik (Kenar!)', dashed: true },
    ],
    arrows: [
      { fromX: 35, fromY: 56, toX: 21, toY: 50, tone: 'neon', label: 'Moon → Kenar' },
      { fromX: 65, fromY: 56, toX: 79, toY: 50, tone: 'danger', label: 'Shadow → Kenar' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Ateş Kenara)', x: 50, y: 26 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Swap Tank', x: 40, y: 34 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: '3yd Arka DPS', x: 45, y: 54 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: '3yd Arka DPS', x: 55, y: 54 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal + Kenar Dispel', x: 39, y: 66 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Knockback Raid Heal', x: 50, y: 70 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Kenar Shadow Dispel', x: 61, y: 66 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Spread Burn', x: 30, y: 69 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Spread Burn', x: 50, y: 83 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Spread Burn', x: 70, y: 69 },
    ],
  },
  {
    id: 'hyjal-minderel',
    order: 9,
    published: true,
    name: 'Elder Minderel',
    subtitle: 'Dost Kutup Ayısını Koru · Avcı Kızlar, Dalgalar & Freeze Burn',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Güney Zirveleri Buzul Platosu',
    difficulty: 'Orta',
    damageSchools: ['Frost', 'Nature', 'Poison'],
    recommendedPotions: ['Greater Frost Protection Potion', 'Elixir of Poison Resistance', 'Major Mana Potion'],
    summary:
      'Çok aşamalı event bossu. Savaş boyunca dost kutup ayısı müttefikini hayatta tutacak şekilde healleyin. Önce 2 Avcı Kızı tek tek kesin (büyük yer dairesinden kaçın), sonra gelen add dalgalarını zehir/beam temizleyerek eritin; dev ayı çıkınca STUN-LOCK ile kesin. Son olarak Elder’e geçin: siklonlardan kaçıp donduğu (Freeze) anda ağır burst açın!',
    mapPin: { x: 75, y: 82 },
    arenaImage: '/images/raids/hyjal-summit/arena-peaks.jpg',
    arenaLegend: 'Dost Kutup Ayısını Heal’la! · Avcıları tek tek kes · Ayı add’i Stun-Lock · Elder donduğunda CD Burn',
    abilities: [
      {
        name: 'Dost Kutup Ayısı + Add Dalgaları',
        school: 'Poison',
        severity: 'critical',
        description: 'Dost kutup ayısı ölmemelidir. Dalgalardaki add’ler Poison ve büyü ışınları (beams) uygular; çıkan düşman ayı ölümcüldür.',
        counter: '1 healer gözünü dost kutup ayısından ayırmaz. Zehirleri anında temizleyin; düşman ayı çıkınca Rogue/Paladin/Warrior stun-lock ile eritir.',
      },
      {
        name: 'Elder Minderel — Siklon & Freeze Burn',
        school: 'Frost',
        severity: 'high',
        description: 'Elder arenaya siklonlar bırakır ve zaman zaman donarak (Freeze) savunmasız kalır.',
        counter: 'Siklon yollarından çıkın; Elder donduğu pencerede tüm DPS burst CD’lerini basar.',
      },
    ],
    roleDirectives: {
      tank: ['2 Avcı Kızı 1’er tank alır; düşman ayı add’ini hemen sabitleyip stun yemesini sağlayın.'],
      healer: ['Dost Kutup Ayısını sürekli HoT/Heal ile ayakta tutun; poison ve beam’leri dispelleyin.'],
      melee: ['Avcılarda büyük daireden çıkın; ayı add’inde stun rotasyonu uygulayın; Elder donduğunda burst açın.'],
      ranged: ['Önce işaretli Avcıyı tek tek düşürün, dalga add’lerini temizleyip Elder’da siklonlardan kaçın.'],
    },
    bossMarkers: [
      { label: 'Elder Minderel', sublabel: 'Donduğunda Burn!', x: 50, y: 26, tone: 'boss' },
      { label: 'Dost Kutup Ayısı', sublabel: 'HEAL’LA!', x: 32, y: 48, tone: 'object' },
      { label: 'Avcılar / Düşman Ayı', sublabel: 'Tek Tek + Stun-Lock', x: 68, y: 46, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 68, y: 46, r: 10, tone: 'danger', label: 'Avcı Dairesi (Çık)', dashed: true },
      { kind: 'circle', x: 45, y: 62, r: 6.5, tone: 'frost', label: 'Siklon', dashed: true },
    ],
    arrows: [{ fromX: 38, fromY: 54, toX: 33, toY: 49, tone: 'emerald', label: 'Müttefik Heal' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Avcı #1 / Elder Tank', x: 50, y: 15 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Avcı #2 / Ayı Stun', x: 67, y: 34 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Stun-Lock + Tek Hedef', x: 46, y: 41 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Stun-Lock + Tek Hedef', x: 56, y: 41 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'DOST AYI + Tank Heal', x: 34, y: 60 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Poison Cure + Beam Dispel', x: 50, y: 66 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Raid Heal', x: 62, y: 62 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Avcı Focus / Add', x: 30, y: 74 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Freeze Burn DPS', x: 50, y: 80 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Siklon Kaçış DPS', x: 70, y: 74 },
    ],
  },
  {
    id: 'hyjal-stillwind',
    order: 10,
    published: true,
    name: 'Tracker Stillwind',
    subtitle: 'Rüzgar İtişi, Buz Tuzakları, Armor Pierce & 4:30 Enrage',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Zirve Uçurum Kenarı',
    difficulty: 'Çok Zor',
    damageSchools: ['Physical', 'Frost'],
    recommendedPotions: ['Stoneshield Potion (Tank)', 'Elixir of the Mongoose', 'Major Healing Potion'],
    summary:
      'Düşme uçurumu ve kalıcı tuzaklarla dolu yüksek disiplin bossu (4:30 hard berserk, 5 healer önerilir). Tank bossu uzağa çevirir; herkes ön ok konisinden çıkar. Boss bıçaklarını çektiğinde tank CD açar, Armor Pierce’de OT tauntlar. Kalıcı Freezing Trap’leri işaretleyin; güçlü rüzgar estiğinde uçurumdan düşmemek için RÜZGARA KARŞI yürüyün!',
    mapPin: { x: 84, y: 64 },
    arenaImage: '/images/raids/hyjal-summit/arena-peaks.jpg',
    arenaLegend: 'Ön Ok Konisi YASAK · Tuzaklara (Freezing Trap) BASMA · Rüzgarda içeri yürü (Düşme = Ölüm!) · 4:30 Enrage',
    abilities: [
      {
        name: 'Güçlü Rüzgar İtişi (Uçurum Tehlikesi)',
        school: 'Physical',
        severity: 'critical',
        description: 'Şiddetli rüzgar tüm raidi uçurum kenarına veya kapı dışına iter — kenardan düşmek ANINDA ÖLÜMDÜR.',
        counter: 'Rüzgar başladığı an tuzağa basmadan RÜZGAR YÖNÜNÜN TERSİNE (merkeze doğru) kesintisiz yürüyün.',
      },
      {
        name: 'Armor Pierce, Blades & Barbed Shot',
        school: 'Physical',
        severity: 'critical',
        description: 'Tank zırhını deler, bıçak fazında tanka devasa vurur ve rastgele oyuncuyu dikenli okla (Barbed) kanatır.',
        counter: 'Bıçak çektiğinde tank büyük CD basar; Armor Pierce’de OT anında tauntlar! Healerlar Barbed yiyen oyuncuyu saniyesinde spot-heal yapar.',
      },
      {
        name: 'Kalıcı Freezing Traps & 4:30 Enrage',
        school: 'Frost',
        severity: 'high',
        description: 'Yere bırakılan buz tuzakları savaş boyunca kalır; 4:30 dolunca hard berserk açar.',
        counter: 'Tuzakları kenarlara/belirli bölgelere bırakıp temiz şerit açın; son yüzde tüm CD’lerle 4:30 öncesi bitirin.',
      },
    ],
    roleDirectives: {
      tank: ['Bossu merkeze yakın ama gruba sırtı dönük tutun; bıçaklarda CD, Armor Pierce’de anında OT swap.'],
      healer: ['Barbed Shot yiyen oyuncuya anında spot-heal atın; 5 healer rotasyonu ile tankları ayakta tutun.'],
      melee: ['Ön ok konisine ve yerdeki Freezing Traplere girmeyin; rüzgarda içeri koşun.'],
      ranged: ['Uçurum kenarından uzak, orta bölgede pozisyon alın ve son kısımda tüm CD’lerle berserk yarışı yapın.'],
    },
    bossMarkers: [{ label: 'Tracker Stillwind', sublabel: '4:30 Hard Berserk!', x: 50, y: 38, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 38, angleDeg: -90, spreadDeg: 70, length: 15, tone: 'danger', label: 'Ön Ok Konisi' },
      { kind: 'circle', x: 31, y: 61, r: 5.5, tone: 'frost', label: 'Tuzak', dashed: true },
      { kind: 'circle', x: 69, y: 61, r: 5.5, tone: 'frost', label: 'Tuzak', dashed: true },
    ],
    arrows: [{ fromX: 30, fromY: 74, toX: 50, toY: 56, tone: 'neon', label: 'Rüzgara Karşı Yürü!' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Blades CD)', x: 50, y: 22 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Pierce Taunt Swap', x: 40, y: 32 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS', x: 46, y: 50 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS', x: 54, y: 50 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Heal', x: 40, y: 62 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Barbed Spot-Heal', x: 50, y: 65 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Raid Heal', x: 60, y: 62 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'İç Güvenli Bölge', x: 36, y: 74 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Merkez Burst', x: 50, y: 77 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'İç Güvenli Bölge', x: 64, y: 74 },
    ],
  },
  {
    id: 'hyjal-council-of-thorns',
    order: 11,
    published: true,
    name: 'Council of Thorns',
    subtitle: '4 Druid (Ortak HP) · 20yd Ayır, Tranquility Kick & Hurricane',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle',
    locationLabel: 'Pinnacle Kutsal Çemberi',
    difficulty: 'Çok Zor',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Stoneshield Potion'],
    summary:
      'Aynı can havuzunu paylaşan 4 Druid konseyi. 4 tank (veya uygun offtanklar) druidleri birbirinden EN AZ 20 yard uzağa çeker. Her Tranquility iyileştirmesi KESİNLİKLE kesilir; Kedi/Ayı druidlerinin Frenzy/Fury’si silinir (Soothe/Tranquilizing Shot). Yere Hurricane düştüğünde TANKLAR DAHİL herkes anında dışarı yürür; Barkskin açan druidden diğerine dönün!',
    mapPin: { x: 63, y: 38 },
    arenaImage: '/images/raids/hyjal-summit/arena-pinnacle.jpg',
    arenaLegend: '4 Druidi 20+ yd AYIR · Her Tranquility KICK · Hurricane’den TANKLAR DAHİL çık · Barkskin’e vurma!',
    abilities: [
      {
        name: 'Tranquility & Barkskin (Ortak HP)',
        school: 'Nature',
        severity: 'critical',
        description: 'Konsey Tranquility ile dev can doldurur; Barkskin açan druid alınan hasarı ağır azaltır.',
        counter: 'Her druid başında interrupt ekibi (Kick/Pummel/Earth Shock/Counterspell) bekler. Barkskin açan hedefi bırakıp diğer druide vurun!',
      },
      {
        name: 'Hurricane & Eclipse (Zemin Alanları)',
        school: 'Arcane',
        severity: 'critical',
        description: 'Yerde Hurricane fırtınası ve Eclipse alanları oluşur; duranları saniyeler içinde eritir.',
        counter: 'Hurricane çıktığı saniye TANKLAR DAHİL herkes dışarı çıkar! Ateş/Zehir debufflarını anında dispelleyin.',
      },
      {
        name: 'Frenzy / Fury (Cat & Bear Tank Baskısı)',
        school: 'Physical',
        severity: 'high',
        description: 'Kedi ve Ayı formları tanka ezici fiziksel hasar vurur.',
        counter: 'Hunter (Tranquilizing Shot) / Druid Soothe ile Frenzy silinir; tanklar CD döndürür.',
      },
    ],
    roleDirectives: {
      tank: ['4 druidi dört köşeye 20+ yard ayırın; Hurricane altında ASLA beklemeyin, boss’u adım adım kenara kaydırın.'],
      healer: ['4 ayrı tankı menzil içinde bölüşün; Poison ve Fire debufflarını anında temizleyin, Eclipse’ten çıkın.'],
      melee: ['Tranquility interrupt sıranızı kaçırmayın; Barkskin gören hedefi anında değiştirin.'],
      ranged: ['Orta çemberden 4 köşeye de ulaşacak şekilde durun; Hunterlar Frenzy siler, Hurricane’den çıkar.'],
    },
    bossMarkers: [
      { label: 'Druid #1 (Ayı)', sublabel: 'Sol Üst (20yd+)', x: 25, y: 26, tone: 'boss' },
      { label: 'Druid #2 (Kedi)', sublabel: 'Sağ Üst (20yd+)', x: 75, y: 26, tone: 'boss' },
      { label: 'Druid #3 (Moonkin)', sublabel: 'Sol Alt (20yd+)', x: 25, y: 74, tone: 'add' },
      { label: 'Druid #4 (Resto)', sublabel: 'Sağ Alt (KICK!)', x: 75, y: 74, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 10, tone: 'frost', label: 'Hurricane (ÇIK!)', dashed: true },
    ],
    arrows: [{ fromX: 33, fromY: 26, toX: 67, toY: 26, tone: 'gold', label: '20+ Yard Ayır!' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'T1', duty: 'Ayı Druid (Sol Üst)', x: 20, y: 17 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'T2', duty: 'Kedi Druid (Sağ Üst)', x: 80, y: 17 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Resto Kick (Sağ Alt)', x: 70, y: 66 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Moonkin Kick (Sol Alt)', x: 30, y: 66 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Üst Tanklar Heal', x: 50, y: 30 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Merkez Raid + Dispel', x: 43, y: 50 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Alt Grup Heal', x: 57, y: 50 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Merkez Swap / Tranq Shot', x: 37, y: 40 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Merkez Swap DPS', x: 50, y: 68 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Merkez Swap DPS', x: 63, y: 40 },
    ],
  },
  {
    id: 'hyjal-nythus',
    order: 12,
    published: true,
    name: 'Nythus the Dreambound',
    subtitle: '%10 HP’de Biten Ejderha · 2 Stack Swap, Chain Lightning & Bramble',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle',
    locationLabel: 'Pinnacle Doğu Balkonu',
    difficulty: 'Çok Zor',
    damageSchools: ['Nature', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Major Healing Potion', 'Major Mana Potion'],
    summary:
      'Karşılaşma boss %10 HP’ye inince biter! 2 tank bossu raidden uzağa çevirir ve nefes (Breath) 2 stack olunca mutlaka swap yapar. Chain Lightning için geniş spread durun; savaş boyunca sürekli ağır raid hasarı geldiğinden ekstra healer önerilir. 5 oyuncu diken/çalıya (Brambles) yakalanınca saniyesinde kırın; boss stun yediğinde tüm CD’lerle eritin!',
    mapPin: { x: 73, y: 24 },
    arenaImage: '/images/raids/hyjal-summit/arena-pinnacle.jpg',
    arenaLegend: '2 Breath Stack’te Tank Swap · 10yd Spread (Chain Lightning) · Brambles Anında Kır · %10 HP’de Biter!',
    abilities: [
      {
        name: 'Dragon Breath (2 Stack Tank Swap)',
        school: 'Nature',
        severity: 'critical',
        description: 'Önündeki konide ağır hasar ve stacklenen debuff bırakır.',
        counter: 'Bossu kuzeye çevirin; aktif tank 2 stack’e ulaştığı an OT temiz taunt swap atar.',
      },
      {
        name: 'Brambles (5 Oyuncu Çalı Hapsi) & Stun Burn',
        school: 'Nature',
        severity: 'critical',
        description: '5 oyuncuyu birden dikenli çalılara hapseder; ayrıca raid genelinde sürekli ağır hasar ve Chain Lightning vardır.',
        counter: 'Brambles çıktığı saniye tüm serbest DPS çalıları kırar! Boss stun yediğinde Heroism/CD basıp %10 HP eşiğine hızla inin.',
      },
    ],
    roleDirectives: {
      tank: ['Bossu gruba çevirmeden 2 Breath stack’inde kesin swap atın.'],
      healer: ['Sürekli ağır raid hasarına karşı ekstra healer + mana pot/rune ile rotasyon kurun.'],
      melee: ['Yan/arka ayakta durun; Brambles’ı hızla kırıp stun penceresinde tüm CD’leri basın.'],
      ranged: ['Chain Lightning sıçramasın diye daire etrafında spread durun ve Brambles odaklanın.'],
    },
    bossMarkers: [{ label: 'Nythus the Dreambound', sublabel: '%10 HP’de Biter!', x: 50, y: 34, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 34, angleDeg: -90, spreadDeg: 85, length: 16, tone: 'danger', label: 'Breath (2 Stack Swap)' },
      { kind: 'circle', x: 50, y: 63, r: 17, tone: 'safe', label: 'Spread + Brambles Kır', dashed: true },
    ],
    arrows: [{ fromX: 35, fromY: 64, toX: 46, toY: 54, tone: 'emerald', label: 'Brambles Kurtar' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (2 Stack Swap)', x: 50, y: 17 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: '2 Stack Taunt', x: 40, y: 27 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Yan Ayak DPS', x: 42, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Yan Ayak DPS', x: 58, y: 45 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Swap Heal', x: 38, y: 60 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Ağır Raid AoE Heal', x: 50, y: 64 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Ağır Raid AoE Heal', x: 62, y: 60 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Spread (Brambles)', x: 26, y: 66 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Spread', x: 50, y: 80 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Spread (Brambles)', x: 74, y: 66 },
    ],
  },
  {
    id: 'hyjal-wild-king',
    order: 13,
    published: true,
    name: 'The Wild King',
    subtitle: 'Final Boss · Kalıcı Dreamfall, Şekil Değişimi & %60 Ruh Kovalamacası',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle (Final)',
    locationLabel: 'World Tree Kalbi (The Pinnacle Zirvesi)',
    difficulty: 'Final',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Flask of Distilled Wisdom / Titans', 'Greater Nature Protection Potion', 'Major Mana Potion', 'Dark Rune'],
    summary:
      'Hyjal Summit’in final bossu (Tier Göğüs token düşürür). 2 tank Bleed’de swap yapar. Tüm raid savaş sonuna kadar kalıcı Dreamfall Nature DoT’u taşır — healer manası hayati önemdedir! Boss Örümcek formunda 5 kişiyi ağlar (kırın!), Lazer/Şarj formunda melee’den açılıp spread durun. %60 HP’den itibaren oyuncuları kovalayan Ruhlar (Spirits) çıkar — bir ruh dokunursa ANINDA WIPE!',
    mapPin: { x: 82, y: 18 },
    arenaImage: '/images/raids/hyjal-summit/arena-pinnacle.jpg',
    arenaLegend: 'Bleed’de Tank Swap · Dreamfall (Mana Koru!) · Ağları Kır · %60 RUHLARA DOKUNMA (Wipe!) & Emen Havuzdan Çık',
    abilities: [
      {
        name: 'Dreamfall (Kalıcı Raid Nature DoT)',
        school: 'Nature',
        severity: 'critical',
        description: 'Tüm raid üzerine savaşın sonuna kadar gitmeyen Nature DoT’u bırakır.',
        counter: 'Healerlar kesinlikle gereksiz overheal ile manayı yakmaz! Greater Nature Protection Potion + Mana Pot/Dark Rune + Innervate rotasyonu kurulur.',
      },
      {
        name: '%60 HP — Chasing Spirits (Dokunma = Wipe!)',
        school: 'Arcane',
        severity: 'critical',
        description: '%60 can eşiğinde rastgele oyuncuları kovalayan ruhlar doğar; tek bir ruh hedefine ulaşırsa tüm raid wipe yer!',
        counter: 'Ruhlar çıktığı saniye kovaladığı oyuncu ters yöne koşar, tüm Ranged/DPS ruhları 1. öncelik olarak anında vurup öldürür!',
      },
      {
        name: 'Örümcek Ağları & Lazer/Şarj + Emen Havuzlar',
        school: 'Physical',
        severity: 'critical',
        description: 'Örümcek formunda 5 oyuncuyu ağa hapseder; lazer/şarj formunda hedefe ateş açar; zeminde emen havuzlar bırakır.',
        counter: 'Ağları anında kırın, lazerde melee’den dışarı açılıp spread durun, emen havuzlardan hemen çıkın. Sona doğru tank raidden uzakta durur.',
      },
    ],
    roleDirectives: {
      tank: [
        'Bleed stacklerinde 2 tank swap yapın; son yüzde tank raidden uzak açıya çekilir.',
      ],
      healer: [
        'Dreamfall savaş bitene kadar kalkmaz — mana tasarrufu (Mana Pot / Dark Rune / Wisdom) her şeydir!',
      ],
      melee: [
        'Lazer/Şarj formunda bosstan geri çekilin; örümcek ağlarını anında kırıp emen havuzlara girmeyin.',
      ],
      ranged: [
        '%60 HP’den itibaren çıkan kovalayan ruhları TEK BİRİ DOKUNMADAN 1. öncelik olarak temizleyin!',
      ],
    },
    bossMarkers: [
      { label: 'The Wild King', sublabel: 'Bleed Swap · %60 Ruh Fazı!', x: 50, y: 34, tone: 'boss' },
      { label: 'Kovalayan Ruhlar (%60)', sublabel: 'DOKUNMA = WIPE!', x: 28, y: 54, tone: 'add' },
      { label: 'Kovalayan Ruhlar (%60)', sublabel: '1. Öncelik Burn!', x: 72, y: 54, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 38, y: 44, r: 7, tone: 'danger', label: 'Emen Havuz', dashed: true },
      { kind: 'circle', x: 62, y: 44, r: 7, tone: 'danger', label: 'Emen Havuz', dashed: true },
      { kind: 'circle', x: 50, y: 66, r: 17, tone: 'safe', label: 'Lazer / Ağ Spread Alanı', dashed: true },
    ],
    arrows: [
      { fromX: 33, fromY: 56, toX: 46, toY: 70, tone: 'danger', label: 'Ruhtan Kaç & Vur!' },
      { fromX: 67, fromY: 56, toX: 54, toY: 70, tone: 'danger' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Bleed Swap)', x: 50, y: 17 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Bleed Taunt Swap', x: 40, y: 26 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Ağ Kır + Lazer Çık', x: 44, y: 48 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Ağ Kır + Lazer Çık', x: 56, y: 48 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Dreamfall Mana #1', x: 38, y: 63 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Dreamfall Mana #2', x: 50, y: 66 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Dreamfall Mana #3', x: 62, y: 63 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Ruh & Ağ Burn', x: 25, y: 72 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Ruh & Ağ Burn', x: 50, y: 82 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Ruh & Ağ Burn', x: 75, y: 72 },
    ],
  },
]

function buildHyjalUtilityCallouts(bossId: string, players: LiveRosterPlayer[]): RaidUtilityCallout[] {
  const byClass = (cls: WowClass) => players.filter((p) => p.wowClass === cls).map((p) => p.characterName)
  const paladins = byClass('Paladin')
  const shamans = byClass('Shaman')
  const druids = byClass('Druid')
  const priests = byClass('Priest')
  const hunters = byClass('Hunter')
  const mages = byClass('Mage')
  const warriors = byClass('Warrior')
  const rogues = byClass('Rogue')

  const out: RaidUtilityCallout[] = []

  if (bossId === 'hyjal-kathris') {
    if (paladins.length) {
      out.push({
        roleTag: 'Holy Wrath Stun Zinciri',
        players: paladins,
        note: 'Köşeden yürüyen hayaletlere ~1.5 saniye arayla sırayla Holy Wrath atarak stun kilidi kurun.',
      })
    }
    const kicks = [...warriors, ...rogues, ...shamans, ...mages]
    if (kicks.length) {
      out.push({
        roleTag: 'Shriek Interrupt Sırası',
        players: kicks,
        note: 'Her Shriek mutlaka kesilmeli — 1-2-3 kick rotasyonunu pull öncesi belirleyin.',
      })
    }
  } else if (bossId === 'hyjal-council-of-thorns') {
    const kicks = [...warriors, ...rogues, ...shamans, ...mages]
    if (kicks.length) {
      out.push({
        roleTag: 'Tranquility Interrupt',
        players: kicks,
        note: '4 druidde Tranquility iyileştirmesini sıfır hata ile kesin.',
      })
    }
    if (hunters.length || druids.length) {
      out.push({
        roleTag: 'Frenzy / Fury Temizliği',
        players: [...hunters, ...druids],
        note: 'Kedi ve Ayı formlarındaki Frenzy buff’ını Tranquilizing Shot / Soothe ile silin.',
      })
    }
  } else if (bossId === 'hyjal-wild-king') {
    const dreamHealers = [...priests, ...druids, ...paladins, ...shamans].filter((name) =>
      players.some((p) => p.characterName === name && p.role === 'HEALER'),
    )
    if (dreamHealers.length) {
      out.push({
        roleTag: 'Dreamfall Mana Yönetimi',
        players: dreamHealers,
        note: 'Kalıcı Nature DoT için Major Mana Potion, Dark Rune ve Innervate zinciri hazırlayın.',
      })
    }
  }

  const dispellers = [...priests, ...paladins, ...druids, ...mages]
  if (dispellers.length) {
    out.push({
      roleTag: 'Dispel / Decurse / Poison Görevi',
      players: dispellers,
      note: 'Mycosis kenar dispelleri, Kathris/Sylvestris Curse ve Poison temizliklerini üstlenin.',
    })
  }
  if (shamans.length || hunters.length) {
    out.push({
      roleTag: 'Nature Resistance Desteği',
      players: [...shamans, ...hunters],
      note: 'Nature Resistance Totem / Aspect of the Wild ile Dreamfall ve zehir hasarını düşürün.',
    })
  }

  return out
}

export const HYJAL_RAID_CONFIG: RaidGuideConfig = {
  raidId: 'hyjal',
  badges: [
    { label: '20-Man · Phase 1', tone: 'gold' },
    { label: 'World Buff Çalışmaz', tone: 'rose' },
    { label: 'Attunement Yok', tone: 'emerald' },
    { label: '13 Boss', tone: 'neon' },
  ],
  tacticsTabLabel: 'Boss Taktikleri & Yerleşim (13/13 Boss)',
  roadmapTabLabel: 'Yol Haritası & Hazırlık',
  defaultRosterLabel: 'Hyjal Raid Kadrosu',
  teamSizeLabel: '20 Kişi (Örnek 10+ Slot Şablonu)',
  wings: [
    { id: 'labyrinth', title: '1. Bölge — Verdant Labyrinth', badgeText: 'Boss 1–4', accentTone: 'emerald' },
    { id: 'undergrove', title: '2. Bölge — The Undergrove', badgeText: 'Boss 5–7', accentTone: 'neon' },
    { id: 'peaks', title: '3. Bölge — Southern Peaks', badgeText: 'Boss 8–10', accentTone: 'gold' },
    { id: 'pinnacle', title: '4. Bölge — The Pinnacle', badgeText: 'Boss 11–13', accentTone: 'amber' },
  ],
  bosses: HYJAL_BOSS_GUIDES,
  buildUtilityCallouts: buildHyjalUtilityCallouts,
  overview: {
    title: 'Hyjal Summit — 20-Man Raid Rehberi (13 Boss)',
    subtitle:
      'WoW: Forever Phase 1 20 kişilik ana progres raidi. Verdant Labyrinth’ten The Pinnacle’daki The Wild King’e kadar 4 bölge ve 13 boss.',
    roadmapImage: '/images/raids/hyjal-summit/roadmap.jpg',
    roadmapTitle: 'Hyjal Summit — İnteraktif Bölge & 13 Boss Yol Haritası',
    roadmapSubtitle: 'Bir boss pinine tıklayarak doğrudan o bossun taktik haritasına ve yerleşim panosuna geçin',
    facts: [
      { label: 'Oyuncu Sayısı', value: '20 Kişi (Phase 1 Ana Raid)' },
      { label: 'Giriş Şartı', value: 'Level 60 · Attunement Yok' },
      { label: 'World Bufflar', value: 'ÇALIŞMAZ (İçeride Silinir)' },
      { label: 'Toplam Boss', value: '13 Boss (4 Farklı Bölge)' },
      { label: 'Önerilen Kadro', value: '3–4 Tank · 5 Healer · 11–12 DPS' },
      { label: 'Özel Ödül', value: 'Tier Omuz (Kathris) & Göğüs (Wild King)' },
    ],
    entrancesTitle: 'Hyjal Summit Girişi & Bölgeler',
    entrances: [
      {
        name: 'Mount Hyjal / Nordrassil Raid Girişi',
        coords: 'Winterspring → Darkwhisper Gorge → Mount Hyjal',
        note: 'Barrow Deeps gibi Attunement gerekmez; 20 kişilik raid kapısından doğrudan girilir. World Buff’lar içeride temizlenir.',
        mapPin: { x: 12, y: 84 },
      },
      {
        name: '4 Ana Bölge Akışı',
        coords: 'Labyrinth → Undergrove → Southern Peaks → Pinnacle',
        note: 'Verdant Labyrinth (1–4), Undergrove (5–7), Southern Peaks (8–10) tamamlandıktan sonra Pinnacle (11–13) bosslarına ilerlenir.',
      },
    ],
    keyGate: {
      title: 'Kritik Duvar Bossları & Özel Gereksinimler',
      summary:
        'Hyjal Summit kapı anahtarı istemese de mekanik kontrol noktaları içerir: Anara’nın 2:25 katı DPS yarışı, Tracker Stillwind’in 5 healer + 4:30 Enrage’i ve The Wild King’in Dreamfall mana sınavı.',
      items: [
        { boss: 'Boss #7 · Kathris', label: 'Paladin Holy Wrath Stun + Shriek Kick' },
        { boss: 'Boss #8 · Anara Chillwind', label: '2:25 Sabit Singularity Zamanlayıcısı' },
        { boss: 'Boss #10 · Tracker Stillwind', label: '5 Healer · Uçurum Rüzgarı · 4:30 Berserk' },
        { boss: 'Boss #11 · Council of Thorns', label: '4 Tank · 20yd Mesafe · Tranquility Kick' },
      ],
    },
    trashWarnings: [
      'Old Gloomlurker bölgesinde görüş sisi yoğundur; pull öncesi mutlaka Skull / Cross işaretlemesi yapın.',
      'Southern Peaks uçurum kenarlarında düşmek anında ölüm getirir — rüzgar ve knockback anlarında içeri dönün.',
      'Mycosis, Moon/Shadow Mark ve Fel Fire gibi debuffları ASLA kalabalık ortasında dispelletmeyin; önce dış kenara çıkın.',
      'The Wild King ve Nythus karşılaşmalarında healer mana potları + Dark Rune stoğu olmadan pull almayın.',
    ],
    prepChecklist: [
      {
        title: 'Tank Paketi',
        items: ['Flask of the Titans', 'Greater Stoneshield Potion', 'Nature / Shadow Prot. Potion', 'Rumsey Rum Black Label'],
      },
      {
        title: 'Healer Paketi',
        items: ['Flask of Distilled Wisdom', 'Major Mana Potion x10+', 'Dark / Demonic Rune x5+', 'Nightfin Soup & Brilliant Mana Oil'],
      },
      {
        title: 'DPS & Direnç Paketi',
        items: ['Mongoose / Supreme Power / Arcane Elixir', 'Greater Nature Protection Potion', 'Greater Shadow & Arcane Prot.', 'Free Action Potion (Yedek)'],
      },
    ],
  },
}
