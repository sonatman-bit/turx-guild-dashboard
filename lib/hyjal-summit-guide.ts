import type { WowClass } from './guild-data'
import type { LiveRosterPlayer } from './barrow-deeps-guide'
import type { RaidBossGuide, RaidGuideConfig, RaidUtilityCallout } from './raid-tactics-types'

export const HYJAL_BOSS_GUIDES: RaidBossGuide[] = [
  {
    id: 'hyjal-bandalar',
    order: 1,
    published: true,
    name: 'Bandalar, Summit Guardian',
    subtitle: 'Rootspire · 1. Boss · Sabit ~60sn Döngü (Faz & Enrage Yok)',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Rootspire (Hyjal Summit 1. Boss)',
    difficulty: 'Giriş',
    damageSchools: ['Nature', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Elixir of the Mongoose', 'Major Healing Potion'],
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    wowheadNpcUrl: 'https://www.wowhead.com/forever/npc=249790',
    quickMeta: [
      { label: 'Raid', value: 'Hyjal Summit · 20 Kişi (2T / 5H / 13D)' },
      { label: 'Tank', value: '2 Tank (MT Doğu · OT Treant)' },
      { label: 'Ritim', value: 'Sabit ~60sn Döngü · Enrage Yok' },
      { label: 'Faz Yapısı', value: 'Faz Geçişi Yok' },
      { label: 'Loot', value: 'ilvl 65 · Nadir ilvl 75 · Tier Yok' },
    ],
    wipeCondition:
      'Tek başına hiçbir yetenek öldürmez; raid yalnızca üst üste biriken Treant dalgaları ve kalabalık içinde patlayan Heaven’s Wrath (mavi bomba) çakışmaları nedeniyle wipe yer!',
    abilitiesIntro:
      'Bandalar’ın 5 temel yeteneği ve referans videodaki birebir zamanlamaları aşağıdadır. Savaş fazsızdır ve aynı ~60 saniyelik döngüyü tekrarlar:',
    summary:
      'Rootspire platformundaki ilk karşılaşma sabit ~60 saniyelik bir döngüyle ilerler; faz geçişi veya enrage yoktur. Ana Tank Bandalar’ı platformun doğu kenarına çeker ve yüzünü dışa çevirir. Melee, Healer ve Off-Tank bossun arkasında sıkı toplanırken Ranged DPS batı tarafında birbirinden en az 10 yard ayrık dizilerek neredeyse hiç hareket etmeden hasar çıkarır.',
    mapPin: { x: 16, y: 80 },
    arenaImage: '/images/raids/hyjal-summit/boss-bandalar.svg?v=2',
    arenaLegend: 'Wild Slash (0:14 · 15yd Doğu) · Force of Nature (0:20 · 7 Treant) · Roots (0:49 · 5 Kök) → Heaven’s Wrath (0:52 · 3 Bomba 10yd)',
    fightLoop: {
      title: 'Sabit 60 Saniyelik Savaş Döngüsü (1 → 2 → 3 → 4)',
      subtitle:
        'Ana Tank doğuda yüzü dışa bakar, Melee/Healer/OT arkada stack olur, Ranged batıda 10+ yard yayılır ve şu 4 adım tekrarlanır:',
      steps: [
        {
          step: 1,
          title: '0:14 · Wild Slash & Doğu Tankı',
          detail: 'İlk Wild Slash 0:14’te gelir (~20sn’de bir tekrarlanır). Ana Tank ön 15 yardlık koniyi raid’den dışa çevirerek ~4.000 Nature vuruşunu tek başına karşılar.',
          badge: '15yd Ön Koni',
        },
        {
          step: 2,
          title: '0:20 · Force of Nature (7 Treant)',
          detail: '10 saniyelik kanal boyunca raid içine sırayla 7 Treant doğar. Off-Tank hepsini cleave için melee yığınına toplar; ilk agro alan oyuncu beklemeden hedefi melee üstüne getirir.',
          badge: '0:20 & 1:21 · 7 Add',
        },
        {
          step: 3,
          title: '0:49 · Entangling Roots (5 Köklenme)',
          detail: '5 rastgele oyuncu 9 saniyeliğine yere sabitlenir (Magic). Tek başına zararsızdır, ancak 3 saniye sonra gelecek mavi bombayı taşıyan oyuncuyu kilitleyerek tuzak kurar.',
          badge: 'Magic Dispel ✓',
        },
        {
          step: 4,
          title: '0:52 · Heaven’s Wrath (3 Bomba)',
          detail: '3 oyuncu mavi parlar ve 6 saniyelik geri sayım başlar (~2.200 Nature · 10yd). Önce köklü bombalılar dispellenir, işaretliler 10+ yard ayrılır; 1:21’de yeni dalgayla döngü başa sarar.',
          badge: '6sn · 10yd Kenar',
        },
      ],
      footerNote: '1:21’de ikinci Force of Nature dalgasıyla ~60 saniyelik döngü birebir tekrarlanır.',
    },
    abilities: [
      {
        name: 'Wild Slash',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'İlk 0:14 · ~20sn CD · 1sn cast · 15 yd ön koni',
        damageNote: '~4.000 Nature',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250494',
        description: '1 saniyelik cast sonrası Bandalar’ın 15 yard önündeki koniye ~4.000 Nature hasarı vurur. Tank için güvenlidir ancak diğer oyuncuları tek seferde öldürebilir.',
        counter: 'Ana Tank Bandalar’ı platformun doğu kenarına çeker ve yüzünü tamamen dışa çevirir; tank dışında kimse ön koniye geçmez.',
      },
      {
        name: 'Force of Nature',
        school: 'Nature',
        severity: 'critical',
        castInfo: '0:20 & 1:21 (~61sn) · 10sn channel',
        damageNote: '7 Treant (Sırayla)',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250316',
        description: '10 saniyelik kanal boyunca raid çevresine sırayla 7 adet Treant doğurur. Zamanında eritilmezse bir sonraki dalga ile üst üste binip grubu ezer.',
        counter: 'Off-Tank tüm Treantları cleave/AoE için melee grubunun üstüne taşır. İlk agro alan oyuncular beklemeden Treant’ı Off-Tank’a ve melee yığınına getirir.',
      },
      {
        name: 'Entangling Roots',
        school: 'Nature',
        severity: 'high',
        castInfo: '0:49 & 1:50 (~61sn) · 5 Hedef · 9sn kilit',
        damageNote: '5 Oyuncu · 9sn Kök',
        dispellable: 'magic',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250381',
        description: '5 rastgele oyuncuyu 9 saniyeliğine yere sabitler (Magic efekti). Tek başına zararsızdır fakat yalnızca 3 saniye sonra Heaven’s Wrath geleceği için kaçışı engeller.',
        counter: 'Healerlar Magic dispel ile temizler — 3 saniye sonra üzerinde Heaven’s Wrath (mavi parlama) çıkan köklü oyuncu HER ZAMAN 1 numaralı dispel önceliğidir!',
      },
      {
        name: "Heaven's Wrath",
        school: 'Nature',
        severity: 'critical',
        castInfo: '0:52 (~Roots +3sn) · 3 Hedef · 6sn geri sayım · 10 yd',
        damageNote: '~2.200 Nature (10 yd)',
        telegraph: 'İşaretlenen 3 oyuncu büyür, parlak mavi parlar ve 6 saniyelik patlama sayacına girer.',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1250387',
        description: 'Entangling Roots’tan ~3 saniye sonra 3 oyuncuyu işaretler; 6 saniye sonunda kendisine ve 10 yard içindeki herkese ~2.200 Nature vurur. Tek bomba öldürmez ama 2+ bomba çakışırsa öldürür.',
        counter: 'Hem köklü hem mavi parlayanlar ilk sırada dispellenir. İşaretli 3 oyuncu raid’den ve birbirinden en az 10 yard uzağa açılır, patlama sonrası pozisyonuna döner.',
      },
      {
        name: 'Thorns Aura',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Pasif Sürekli Aura',
        damageNote: '~70 Nature / melee vuruşu',
        dispellable: 'none',
        wowheadUrl: 'https://www.wowhead.com/forever/spell=1330887',
        description: 'Bandalar’a yapılan her yakın dövüş vuruşu saldırgana ~70 Nature hasarı yansıtır. Karşılaşmadaki en yüksek kümülatif raid hasarını melee grubu üzerinde biriktirir.',
        counter: 'Healerlar boss arkasındaki melee stack’ine kesintisiz HoT, Chain Heal ve Prayer of Mending döndürür; Ranged DPS ise hasarsız uptime avantajını maksimize eder.',
      },
    ],
    roleDirectives: {
      tank: [
        'MT: Bandalar’ı platformun doğu kenarına sabitleyip yüzünü tamamen dışa çevir; Wild Slash (0:14 ve ~20sn’de bir · ~4.000) konisini raid’den uzak tut.',
        'OT: Boss arkasında bekle; 0:20’deki Force of Nature’da sırayla doğan 7 Treant’ı hızla toplayıp melee grubunun AoE/cleave noktasına taşı.',
      ],
      healer: [
        '0:49’daki 5 Entangling Roots’tan sonra 0:52’de 3 oyuncu mavi parlar: ÖNCELİKLE hem köklü hem mavi parlayan oyuncuyu Magic dispel ile serbest bırak!',
        'Thorns Aura (~70/vuruş) savaşın ana raid hasarıdır; melee stack’e sürekli HoT ve grup iyileştirmesi tut, 6sn bomba patlaması sonrası işaretlileri topla.',
      ],
      melee: [
        'Bandalar’ın hemen arkasında sıkı toplan; asla doğudaki ön 15 yardlık Wild Slash konisine geçme ve OT’nin getirdiği 7 Treant’ı hızlı cleave ile bitir.',
        'Üzerinde Thorns Aura hasarı birikir, healer menzilinden çıkma; mavi parladığın an (Heaven’s Wrath) 6sn içinde gruptan 10+ yard kenara koş ve geri dön.',
      ],
      ranged: [
        'Batı yayında birbirinden baştan 10+ yard ayrık dizilerek neredeyse hiç yer değiştirmeden bossa tam DPS çıkar ve Treant erimesine destek ol.',
        'Treant agrosunu alırsan beklemeden OT ve melee yığınına getir; mavi parlarsan en yakın güvenli 10+ yard boşlukta patlayıp yerine dön.',
      ],
    },
    bossMarkers: [
      { label: 'Bandalar', sublabel: '0:14 Wild Slash (Doğu · 15yd)', x: 64, y: 48, tone: 'boss' },
      { label: 'Treant x7 (0:20)', sublabel: 'OT Melee Üstüne Çeker', x: 40, y: 36, tone: 'add' },
    ],
    zones: [
      { kind: 'cone', x: 64, y: 48, angleDeg: 0, spreadDeg: 70, length: 16, tone: 'danger', label: 'Wild Slash (15yd)' },
      { kind: 'circle', x: 54, y: 48, r: 10.5, tone: 'safe', label: 'Melee + Heal Stack', dashed: true },
      { kind: 'circle', x: 35, y: 69, r: 7.5, tone: 'frost', label: 'Bomba (10+ yd)', dashed: true },
    ],
    arrows: [
      { fromX: 43, fromY: 38, toX: 54, toY: 46, tone: 'gold', label: '1: OT Treant → Melee' },
      { fromX: 53, fromY: 54, toX: 39, toY: 66, tone: 'neon', label: '2: Mavi Bomba → 10yd Dışa' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Bandalar Doğu Kenar (Dışa)', x: 71, y: 48 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: '7 Treant Topla → Melee', x: 54, y: 48 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka Stack Cleave', x: 57, y: 42 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka Stack Cleave', x: 57, y: 54 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Bombalı Kök Dispel #1', x: 51, y: 41 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Melee HoT + AoE Heal', x: 49, y: 48 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Tank Heal + Dispel', x: 51, y: 55 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Batı 10yd Spread (Kuzey)', x: 37, y: 31 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Batı 10yd Spread (Orta)', x: 32, y: 48 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Batı 10yd Spread (Güney)', x: 38, y: 65 },
    ],
    faq: [
      {
        question: "Heaven's Wrath (mavi bomba) dispel edilebilir mi?",
        answer:
          'Hayır. Heaven’s Wrath dispel edilemez; 0:52’de mavi parlayan 3 oyuncu 6 saniye içinde gruptan ve birbirinden 10+ yard uzağa açılmalıdır. Yalnızca 0:49’da gelen Entangling Roots (Magic) dispel edilir.',
      },
      {
        question: 'Köklü ve mavi bombalı oyuncular arasında dispel sırası nedir?',
        answer:
          '5 oyuncu köklenirken sadece 3 oyuncu Heaven’s Wrath alır. Healerlar her zaman HEM Entangling Roots hem Heaven’s Wrath taşıyan oyuncuları ilk sırada dispellemelidir ki 6 saniye dolmadan 10 yard dışa kaçabilsinler.',
      },
      {
        question: 'Bandalar için kaç tank gerekiyor ve nereye çekilmeli?',
        answer:
          '2 tank gerekir: Main Tank Bandalar’ı platformun doğu kenarına çeker ve yüzünü dışa çevirir (~4.000 Wild Slash). Off-Tank ise arkada bekleyip 0:20’de doğan 7 Treant’ı melee cleave noktasına toplar.',
      },
      {
        question: 'Melee DPS neden sürekli Nature hasarı alıyor?',
        answer:
          'Bandalar üzerindeki Thorns Aura her yakın dövüş vuruşunda saldırgana ~70 Nature yansıtır ve savaş boyunca en büyük toplam raid hasarını melee grubunda oluşturur. Sürekli HoT/grup iyileştirmesi şarttır.',
      },
      {
        question: 'Bandalar’da faz geçişi veya enrage var mı?',
        answer:
          'Hayır. Faz geçişi ve enrage zamanlayıcısı yoktur; ~60 saniyelik döngü (1:21 ikinci Treant dalgası) Bandalar düşene kadar aynı ritimle devam eder.',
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
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Ancient of Decay',
    subtitle: 'Verdant Labyrinth · 2. Boss · Rotting Breath Swap & Saat Yönü Putrefaction',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Verdant Labyrinth Orta Çember',
    difficulty: 'Orta',
    damageSchools: ['Nature', 'Poison'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Elixir of Poison Resistance', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Tank', value: '2 Tank · Rotting Breath Taunt-Swap · Kenarda Sabit' },
      { label: 'Ritim', value: 'Putrefaction 0:29 & her 51sn · Enrage Yok' },
      { label: 'Dispel Kuralı', value: 'Mycosis Arka Kenara Çık · Totem & Abolish YASAK' },
      { label: 'Rotasyon', value: '4+ Dış Nokta · Saat Yönü Yürüyüş' },
    ],
    wipeCondition:
      'Mycosis alan oyuncuyu grup ortasında/hareket yolunda dispellemek (kalıcı turuncu mantar + +%20 Nature Spore-Scarred biriktirir), Disease Cleansing Totem / Abolish açık bırakmak veya Rotting Breath (-%25 heal stack) sonrası taunt-swap yapmamaktır.',
    summary:
      'Ancient of Decay asla merkeze çekilmez; arena kenarında en az 4 temiz nokta belirlenerek saat yönünde dönülür. Ana Tank yüzünü dışa çevirir, Off-Tank hemen yanında durur ve her Rotting Breath (~18sn) sonrası taunt-swap yapılır. Mycosis hastaları bossun arkasına (yürüyüş hattı dışına) çıkıp manuel Cure Disease / Cleanse ister. 0:29’da ve her 51 saniyede gelen 8 saniyelik Putrefaction kanalında tüm raid kenar boyunca saat yönünde yürüyerek mantar patlamalarından kaçar.',
    abilitiesIntro:
      'Ancient of Decay’in 4 temel yeteneği ve referans videodaki birebir zamanlamaları aşağıdadır:',
    mapPin: { x: 24, y: 65 },
    arenaImage: '/images/raids/hyjal-summit/boss-ancient-of-decay.svg?v=2',
    arenaLegend: 'Kenarda Tankla (Asla Ortaya Çekme) · Rotting Breath Swap · Mycosis Arkada Manuel Dispel · Putrefaction Saat Yönü',
    abilities: [
      {
        name: 'Putrid Strike',
        school: 'Physical',
        severity: 'high',
        castInfo: 'İlk 0:08 · Her ~13sn · Tek Hedef',
        damageNote: '~3.300 Fiziksel',
        telegraph: 'Aktif tanka gelen sert fiziksel vuruş',
        dispellable: 'none',
        description:
          '8. saniyeden başlayarak yaklaşık her 13 saniyede bir aktif tanka ~3.300 fiziksel hasar vurur.',
        counter:
          'Healerlar aktif tankı her zaman yüksek HP bandında tutar; Rotting Breath debuffı birikmeden swap yapılmalıdır.',
      },
      {
        name: 'Mycosis',
        school: 'Poison',
        severity: 'critical',
        castInfo: 'Her ~12sn · 3 Oyuncu · Disease (Kalıcı Mantar)',
        damageNote: 'Dispel = Kalıcı Turuncu Mantar + Spore-Scarred (+%20 Nature/stack)',
        telegraph: '3 oyuncuda Disease debuffı; temas edenlere de bulaşır',
        dispellable: 'disease',
        description:
          'Her ~12 saniyede 3 oyuncuya bulaşır. Dispel edildiği noktada yerde KALICI turuncu bir mantar bırakır ve dispel/temas herkese Spore-Scarred (+%20 alınan Nature hasarı/stack) ekler.',
        counter:
          'Hastalananlar bossun arkasına, saat yönü yürüyüş rotasının dışına çıkar ve sadece kenara varınca manuel Cure Disease / Cleanse ister. Disease Cleansing Totem ve Abolish Disease ASLA kullanılmaz!',
      },
      {
        name: 'Rotting Breath',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Her ~18sn · Ön Koni · Stack Debuff',
        damageNote: '-%25 Alınan İyileştirme / Stack',
        telegraph: 'Boss’un ön açısında çürük nefes ve tankta healing düşüşü',
        dispellable: 'none',
        description:
          'Yaklaşık her 18 saniyede bir önündeki hedeflere vurarak alınan iyileştirmeyi stack başına %25 düşüren kalıcı baskı oluşturur.',
        counter:
          'Her Rotting Breath sonrasında diğer tank anında taunt-swap yapar; tanklar dışında hiç kimse bossun ön açısına geçmez.',
      },
      {
        name: 'Putrefaction',
        school: 'Nature',
        severity: 'critical',
        castInfo: '0:29 & Her 51sn (1:20) · 8sn Kanal · 5sn Sonra Patlama',
        damageNote: '~2.000 AoE Mantar Patlaması',
        telegraph: 'Boss iki elini havaya kaldırıp 8 saniye boyunca herkesin altında mantar çıkarır',
        dispellable: 'none',
        description:
          '0:29’da ve ardından her 51 saniyede bir 8 saniye kanal açar; bastığı her yerde mantar doğar ve her mantar 5 saniye sonra ~2.000 Nature AoE hasarıyla patlar.',
        counter:
          'Eller kalktığı an tüm raid arena kenarı boyunca saat yönünde yürümeye başlar; son mantar da geride kalınca durup yeni temiz açıda pozisyon alınır.',
      },
    ],
    fightLoop: {
      title: 'Saat Yönü Kenar Döngüsü (51sn Putrefaction)',
      subtitle: 'Kenarlarda 4+ temiz istasyon kurup ortayı asla kullanmadan ilerleyin.',
      steps: [
        {
          step: 1,
          title: 'Kenar Açılışı & Putrid Strike (0:08)',
          detail: 'MT bossu kenarda dışa çevirir, OT yanında bekler; melee arkada, ranged/healer ~20 yard geride pozisyon alır.',
          badge: 'Asla Ortada Durma',
        },
        {
          step: 2,
          title: 'Mycosis Arkaya Çek & Rotting Breath Swap (~0:12 / 0:18)',
          detail: 'Mycosis alan 3 kişi boss arkasına (yol dışına) gidip manuel dispel alır; her Rotting Breath’te OT taunt-swap yapar.',
          badge: 'Totem / Abolish Yasak',
        },
        {
          step: 3,
          title: 'Putrefaction Saat Yönü Yürüyüş (0:29 & 1:20)',
          detail: 'Boss ellerini kaldırınca 8sn kanal boyunca tüm raid saat yönünde sonraki temiz noktaya yürür ve son mantardan çıkar.',
          badge: '51sn Döngü',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Bossu asla merkeze çekmeyin; arena kenarında en az 4 nokta belirleyip yüzünü dışa çevirin ve her Rotting Breath (~18sn) sonrası anında taunt-swap yapın.',
        '0:29 ve 1:20’de boss ellerini havaya kaldırdığı an (Putrefaction) saat yönünde yürüyüp sonraki temiz kenar noktasına oturtun.',
      ],
      healer: [
        'Disease Cleansing Totem ve Abolish Disease KESİNLİKLE atmayın/kullanmayın! Yalnızca oyuncu boss arkasına (dışa) yürüyünce manuel Cure Disease / Cleanse basın.',
        'Putrid Strike (0:08, her 13sn · ~3.300) ve Putrefaction (~2.000 AoE) için aktif tankı yüksek tutun; yürüyüş sırasında anlık HoT/kalkan kullanın.',
      ],
      melee: [
        'Bossun arkasından vurun, ön konideki Rotting Breath (-%25 heal) açısına asla girmeyin.',
        'Mycosis alırsanız yürüyüş yolunun dışına (arkaya) koşup manuel dispel bekleyin; eski mantarlara dokunmayın.',
      ],
      ranged: [
        'Bosstan ~20 yard geride kenar hattında durun; Putrefaction başladığında aynı saat yönü temposuyla temiz alana yürüyün.',
        'Mycosis aldıysanız kendi grubunuzun arkasına dışa çıkıp manuel dispel bekleyin, asla yürüme şeridine mantar bırakmayın.',
      ],
    },
    faq: [
      {
        question: 'Mycosis için neden Disease Cleansing Totem veya Abolish kullanılmıyor?',
        answer:
          'Dispel edildiği noktada yerde KALICI turuncu mantar çıkar ve biriken Spore-Scarred her stackte alınan Nature hasarını %20 artırır. Otomatik totem/abolish oyuncuyu yürüme yolunun veya grubun ortasında dispellerse arena kısa sürede oynanamaz hale gelir.',
      },
      {
        question: 'Putrefaction kanalında ne tarafa ve ne kadar yürümeliyiz?',
        answer:
          '0:29’da ve sonrasında her 51 saniyede (1:20 vb.) boss ellerini kaldırdığında tüm raid saat yönünde kenar boyunca yürür. 8 saniye sonunda çıkan son mantardan da birkaç adım uzaklaşıp yeni temiz istasyonda sabitlenin.',
      },
    ],
    notableLoot: {
      summary: 'Verdant Labyrinth 2. boss: Nature/Disease temalı 20-man Progression eşyaları.',
      items: [
        {
          name: 'Labyrinth Decay Epics',
          slot: '20-Man Boss Loot',
          stats: 'Healing, Spell Power ve Nature/Tank mitigation dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Ancient of Decay', sublabel: 'Kenarda Tut · 18sn Breath Swap', x: 54, y: 24, tone: 'boss' },
    ],
    zones: [
      { kind: 'cone', x: 54, y: 24, angleDeg: -75, spreadDeg: 75, length: 14, tone: 'danger', label: 'Rotting Breath' },
      { kind: 'circle', x: 40, y: 20, r: 6.5, tone: 'poison', label: 'Arka Mantar (Dispel)', dashed: true },
    ],
    arrows: [
      { fromX: 54, fromY: 26, toX: 74, toY: 42, tone: 'neon', label: 'Putrefaction → Saat Yönü (0:29 · 1:20)' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Kenar Tank (Breath Swap)', x: 56, y: 15 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Yanında Bekle (Swap)', x: 61, y: 18 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS', x: 50, y: 31 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS', x: 54, y: 32 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Heal + Manuel Dispel', x: 41, y: 40 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid Heal + Manuel Dispel', x: 47, y: 43 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Yürüyüş HoT + Dispel', x: 52, y: 45 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: '20yd Geri Hat', x: 38, y: 48 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: '20yd Geri Hat', x: 44, y: 51 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: '20yd Geri Hat', x: 50, y: 53 },
    ],
  },
  {
    id: 'hyjal-timelost-battalion',
    order: 3,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Time-Lost Battalion',
    subtitle: 'Verdant Labyrinth · 3. Boss · Vaelorian · Basaltus · Astraea Rotasyonu',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Kuzey-Güney Taş Geçit (Batı Boşluğu)',
    difficulty: 'Zor',
    damageSchools: ['Fire', 'Physical', 'Arcane'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Greater Arcane Protection Potion', 'Free Action Potion'],
    quickMeta: [
      { label: 'Tank', value: '2–3 Tank · Üçünü Batı Boşluğunda Tut · Chaos Swap' },
      { label: 'Ritim', value: 'Round 1 %45 HP Rotasyonu · Round 2 Bireysel Ölüm' },
      { label: 'Öncelik', value: 'Vaelorian → Basaltus → Astraea (12sn Gecikme)' },
      { label: 'Dispel / Kalkan', value: 'Fel Kindling · Arcane Bloom Hızlı Dispel · 60k Aegis' },
    ],
    wipeCondition:
      'Arcane Bloom’un 5 saniyede patlayıp 1 dakikalık ~650/sn havuz bırakması, Prismatic Aegis 60k kalkanının 5 saniyede kırılmaması veya Vaelorian Chaos Brand yakmasının raid üstüne koşulmasıdır.',
    summary:
      'Vaelorian, Basaltus ve Astraea Batı Boşluğu’nda (okçuların durduğu nokta) tanklanır; ranged/healerlar 25 yard doğuda pozisyon alır. 1. Turda her boss %45 HP’ye indirilince çekilir ve 12 saniye daha sahada kaldıktan sonra sıradaki (Vaelorian → Basaltus → Astraea) gelir. 2. Turda üçü tekrar iner: Astraea %45’e çekilip Vaelorian odaklanır ve ardından bosslar tek tek öldürülür.',
    abilitiesIntro:
      'Time-Lost Battalion konseyinin 3 bossu, çağırılan birlikler ve 2 turlu mekanikleri:',
    mapPin: { x: 34, y: 76 },
    arenaImage: '/images/raids/hyjal-summit/boss-timelost-battalion.svg?v=2',
    arenaLegend: 'Batı Boşluğunda Tankla · Chaos Brand Kuzeye Koş · Boulder Yüzüne Dikkat · Arcane Bloom Dispel + Aegis 60k Burn',
    abilities: [
      {
        name: 'Chaos Brand & Metamorphosis (Vaelorian)',
        school: 'Fire',
        severity: 'critical',
        castInfo: '8sn Yanık + Fel Kindling (5 Magic) · Meta Splash (~1.300)',
        damageNote: 'Tank Swap + Ateşi Kuzeye Taşı',
        telegraph: 'Tank üstünde Chaos Brand ateşi ve etrafa sıçrayan iblis dönüşümü',
        dispellable: 'magic',
        description:
          'Vaelorian aktif tanka 8 saniyelik Chaos Brand atar (yakını yakar); Metamorphosis ~1.300 splash vurur, Fel Kindling 5 hedefe Magic bırakır. Yanında 2 Archer ve 1 Huntress doğar.',
        counter:
          'Chaos Brand gelince OT anında taunt-swap yapar; yanmalı tank ateşi KUZEYE taşır. Meta’da raid yayılır, Archerlar boss yanında cleave ile kesilir, Huntress ekstra tanklanır.',
      },
      {
        name: 'Avalanche Wave & Boulder Toss (Basaltus)',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Avalanche 4sn Cast · Boulder ~1.900 Yuvarlanma',
        damageNote: '~650 / ~950 Raid + ~1.900 Kaya Hattı',
        telegraph: 'Basaltus’un baktığı yöne doğru yuvarlanan dev kaya ve sarsıntı',
        dispellable: 'curse',
        description:
          'Avalanche Wave 4 saniye cast sonrası tüm raide ~650 (enrage/yakın ~950) vurur; Curse of the Mountain atar; Boulder Toss baktığı yönde düz hat ~1.900 ezer. Druid of the Claw + Saplingler doğar.',
        counter:
          'MT Basaltus’un sırtını veya yönünü raidden boşluğa çevirir; kaya hattından çıkılır. Druid + Saplingler OT tarafından alınıp temizlenir; Curse decurse edilir.',
      },
      {
        name: 'Arcane Bloom & Prismatic Aegis (Astraea)',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Arcane Bloom 5sn · Prismatic Aegis 60.000 HP (5sn)',
        damageNote: 'Bloom ~3.000 + 1dk ~650/sn Havuz · Aegis ~2.200/2sn',
        telegraph: 'Parlayan Arcane Bloom debuffı ve Astraea üstünde 60k mor kalkan',
        dispellable: 'magic',
        description:
          'Phasic Rend (~850) vurur; Arcane Bloom 5 saniye içinde silinmezse ~3.000 patlar ve 1 dakikalık ~650/sn havuz bırakır. Prismatic Aegis 60.000 HP emilim açar ve 5sn sonra kırılmazsa her 2sn’de ~2.200 vurur.',
        counter:
          'Healerlar Arcane Bloom’u ANINDA dispeller; Aegis açılınca tüm DPS yayılıp 5 saniyede 60.000 kalkanı patlatır. Dryad’ın Poison Spear zehri hızlıca silinir.',
      },
      {
        name: 'Batı Boşluğu & 2 Turlu %45 Rotasyonu',
        school: 'Physical',
        severity: 'high',
        castInfo: 'Round 1 %45 HP (12sn geçiş) → Round 2 Tek Tek Ölüm',
        damageNote: 'Dakikada ~1 Birlik Dalgası',
        telegraph: 'Boss %45’e inince yerini 12 saniye içinde sıradaki bossa devreder',
        dispellable: 'none',
        description:
          'Vaelorian → Basaltus → Astraea sırasıyla %45’e inince rotasyon döner (eski boss ~12sn sahada kalır). 2. Turda üçü de tekrar katılır.',
        counter:
          'Üçü de Batı Boşluğu’nda (okçuların durduğu yerde) sabitlenir. 2. Turda önce Astraea %45’e indirilir, sonra Vaelorian ve diğerleri tek tek öldürülür.',
      },
    ],
    fightLoop: {
      title: 'Batı Boşluğu · 2 Turlu Konsey Akışı',
      subtitle: 'Üç bossu da Batı Boşluğu’nda tutup 1. turda %45’e çekin, 2. turda tek tek bitirin.',
      steps: [
        {
          step: 1,
          title: 'Vaelorian (%45) → Kuzeye Ateş Koşusu',
          detail: 'Batı Boşluğu’nda Chaos Brand gelince swap at, yanmalı tank kuzeye koşsun; 2 Archer cleave edilir.',
          badge: '1. Tur',
        },
        {
          step: 2,
          title: 'Basaltus (%45) → Kaya Hattı & Claw Add',
          detail: '12sn Vaelorian geçişiyle Basaltus gelir; Boulder Toss yönünden kaç, OT Claw + Saplingleri toplar.',
          badge: '1. Tur',
        },
        {
          step: 3,
          title: 'Astraea (%45) → 2. Tur Bitiriş',
          detail: 'Bloom’u 5sn dolmadan dispelle, 60k Aegis kalkanını yak. 2. Turda Astraea %45 → Vaelorian odak → tek tek kes.',
          badge: '2. Tur Finish',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Üç bossu da Batı Boşluğu’nda (okçuların durduğu nokta) tanklayın; Vaelorian Chaos Brand atınca anında swap yapıp ateşle KUZEYE koşun.',
        'Basaltus’u Avalanche/Boulder sırasında raidden yana çevirin; spawn olan Huntress ve Druid of the Claw’ı OT tutar.',
      ],
      healer: [
        'Astraea’daki Arcane Bloom’u 5sn dolmadan ANINDA dispelle (1 dakikalık ~650/sn havuz önlenir); Fel Kindling, Curse ve Dryad Poison temizleyin.',
        '25 yard doğudaki güvenli hatta durun; Basaltus Avalanche Wave ve Astraea Aegis sırasında raid HP’yi hızla toparlayın.',
      ],
      melee: [
        'Boss arkasından vurun ve doğan 2 Archer + Saplingleri boss yanında cleave ile eritin; Metamorphosis’te biraz açılın.',
        'Basaltus’un baktığı yönden (Boulder Toss) hemen kenara çekilin ve Astraea 60k Prismatic Aegis açtığında burste girin.',
      ],
      ranged: [
        'Batı Boşluğu’ndan ~25 yard doğuda yayılı durun; Basaltus kayası ve Huntress/Dryad hedeflerini önceliklendirin.',
        'Astraea’nın 60.000 HP’lik Prismatic Aegis kalkanını 5 saniyede kırmak için tüm cooldownları buraya saklayın.',
      ],
    },
    faq: [
      {
        question: 'Bossları neden özellikle Batı Boşluğu’nda (West Gap) tanklıyoruz?',
        answer:
          'Spawn olan Archer birlikleri doğal olarak Batı Boşluğu’na kadar gelip orada durur; bossu orada tankladığınızda Archerları ekstra koşturmadan doğrudan boss üstünde cleave ile eritirsiniz.',
      },
      {
        question: '2. Turda (üçü birden inince) kesme sırası nasıl olmalı?',
        answer:
          'Önce Astraea %45’e çekilip kalkan/bloom baskısı kontrol altına alınır, ardından odak Vaelorian’a döner ve her boss sırayla tamamen öldürülür.',
      },
    ],
    notableLoot: {
      summary: 'Zaman Yolcusu Konsey: Yüksek tek hedef & çoklu direnç progression dropları.',
      items: [
        {
          name: 'Battalion Council Epics',
          slot: 'Konsey Boss Loot',
          stats: 'Arcane/Fire direnç parçaları ve DPS silahları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Time-Lost Battalion', sublabel: 'Batı Boşluğu · 2 Turlu Rotasyon', x: 35, y: 48, tone: 'boss' },
    ],
    zones: [
      { kind: 'cone', x: 35, y: 48, angleDeg: 18, spreadDeg: 24, length: 30, tone: 'danger', label: 'Boulder Toss Hattı' },
      { kind: 'circle', x: 35, y: 20, r: 7, tone: 'danger', label: 'Chaos Brand (Kuzey Koş)', dashed: true },
    ],
    arrows: [
      { fromX: 35, fromY: 42, toX: 35, toY: 22, tone: 'gold', label: 'Chaos Brand → Kuzeye Kaç' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Batı Boşluğu Ana Boss', x: 30, y: 48 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Chaos Swap & Huntress/Claw', x: 33, y: 40 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka + Archer Cleave', x: 40, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka + Archer Cleave', x: 40, y: 51 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: '25yd Doğu · Bloom Dispel', x: 64, y: 42 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: '25yd Doğu · Magic/Curse', x: 65, y: 48 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: '25yd Doğu · Raid Heal', x: 64, y: 54 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: '25yd Doğu Spread', x: 58, y: 36 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: '25yd Doğu Spread', x: 58, y: 48 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: '25yd Doğu Spread', x: 58, y: 60 },
    ],
  },
  {
    id: 'hyjal-sylvestris',
    order: 4,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Sylvestris Dusksong',
    subtitle: 'Verdant Labyrinth · 4. Boss · %80 Stormwraith · %60 Binek Fazı',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Verdant Labyrinth Güneydoğu Harabesi',
    difficulty: 'Zor',
    damageSchools: ['Physical', 'Nature', 'Shadow'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Shadow Protection Potion', 'Restorative Potion'],
    quickMeta: [
      { label: 'Tank', value: 'P1–P2: 1 Tank · %60 Binek Fazı: 2 Ayrı Threat (Stormwraith + Sylvestris)' },
      { label: 'Faz Yapısı', value: 'Ortak Can · %100–80 → %80–60 Harabe (-%99 DR) → %60–0 Binek' },
      { label: 'Lanet Kuralı', value: 'Ruination 5 Kişiye Curse · 15sn Sonra ~10.000 Ölümcül!' },
      { label: 'Dizilim', value: 'Ranged 25yd Geri & Aralarında 10yd Spread' },
    ],
    wipeCondition:
      '%80–%60 ve %60–%0 fazlarında Stormwraith’in 5 kişiye attığı Ruination lanetinin 15 saniye içinde decurse edilmemesi (~10.000 Shadow ölümcül patlama) veya Charged Shot yönünün melee üstüne dönmesidir.',
    summary:
      'Ortak can havuzuyla 3 fazlı karşılaşma. %100–80 arasında sadece Sylvestris vardır: Ranged 25 yard geride 10’ar yard ayrık durur, Rain of Arrows’tan çıkılır ve Charged Shot (4sn · ~9.300 armor öncesi + 10yd geri itme) karşılanır. %80’de Sylvestris güneydoğu harabesine sıçrayıp Elune’s Grace (-%99 hasar) alır; raid Stormwraith’e döner ve 32–34 saniyede gelen Ruination lanetlerini anında decurse eder. %60’ta bineğine biner; iki tank ayrı threat tutar, raid Stormwraith/cleave vurur.',
    abilitiesIntro:
      'Sylvestris & Stormwraith’in 3 HP fazındaki birebir mekanikleri:',
    mapPin: { x: 42, y: 60 },
    arenaImage: '/images/raids/hyjal-summit/boss-sylvestris.svg?v=2',
    arenaLegend: '%100–80 Sylvestris (Ranged 25yd/10yd Spread) · %80–60 Stormwraith (Ruination Decurse!) · %60–0 Binek 2 Tank Threat',
    abilities: [
      {
        name: 'Charged Shot & Ricochet (%100–80)',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Ricochet 11sn (~850) · Charged Shot 17sn (4sn Cast)',
        damageNote: '~9.300 Zırh Öncesi + 10yd Geri İtme',
        telegraph: 'Rastgele oyuncuya/tanka uzun 4 saniyelik odaklanmış ok nişanı',
        dispellable: 'none',
        description:
          'Ricochet her 11 saniyede ~850 seker (bu yüzden ranged 10 yard açık durur). Charged Shot 17 saniyede bir 4sn cast sonrası zırh öncesi ~9.300 vurup 10 yard geri iter.',
        counter:
          '1 tank bossu raid’den uzağa çevirir; ranged ve healerlar 25 yard geride aralarında 10 yard boşluk bırakır.',
      },
      {
        name: 'Rain of Arrows',
        school: 'Physical',
        severity: 'high',
        castInfo: 'Her ~20sn · Alan Yağmuru · <80% Melee’ye de İner',
        damageNote: '~2.000 / sn',
        telegraph: 'Zeminde ok yağmuru halkası',
        dispellable: 'none',
        description:
          'Hedeflenen noktaya saniyede ~2.000 hasar veren ok yağmuru indirir; %80 altındaki fazlarda melee grubunu da hedefler.',
        counter:
          'Ok halkası belirdiği an yürüyerek dışına çıkın.',
      },
      {
        name: 'Elune’s Grace & Ruination (%80–60 Stormwraith)',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '32–34sn CD · 5 Oyuncuya Curse · 15sn Geri Sayım',
        damageNote: '15sn Sonunda ~10.000 Shadow (Ölümcül!)',
        telegraph: 'Sylvestris GD harabesinde -%99 DR alır · 5 kişide mor Ruination laneti',
        dispellable: 'curse',
        description:
          '%80’de Sylvestris GD harabesine zıplayıp %99 hasar azaltma alır. İnen Stormwraith ise 11sn’de Rupture, 16sn’de Storm Leap (~2.000 Nature + %30 slow) ve 32–34sn’de 5 kişiye Ruination atar.',
        counter:
          'Tüm Mage ve Druidler gözü kapalı şekilde Ruination curse’lerini 15 saniye dolmadan ANINDA decurse etmelidir! Ayrıca Storm Leap alanının etrafı iyileştirilir.',
      },
      {
        name: 'Mounted Dual Threat (%60–0 Binek Fazı)',
        school: 'Nature',
        severity: 'high',
        castInfo: '%60 HP · Ortak Can Havuzu',
        damageNote: 'Lightning Aura ~190/2.5sn · Rain of Arrows Devam',
        telegraph: 'Sylvestris Stormwraith’in sırtına biner; iki ayrı threat tablosu aktif olur',
        dispellable: 'curse',
        description:
          '%60 HP’de Sylvestris bineğe oturur. Hem Stormwraith hem Sylvestris ayrı threat taşır ve önceki tüm yetenekler (Ruination + Rain of Arrows + Storm Leap) devam eder.',
        counter:
          'Bir tank Stormwraith’i, ikinci tank Sylvestris’i tutar; DPS Stormwraith’e ve cleave’e yüklenir. Storm Leap sonrası 4sn yüksek heal verilir.',
      },
    ],
    fightLoop: {
      title: '3 HP Fazlı Ortak Can Akışı (%100 → %80 → %60 → %0)',
      subtitle: 'Ranged 10yd yayılımı kurup %80 altında Ruination lanetlerini anında silin.',
      steps: [
        {
          step: 1,
          title: 'Faz 1 (%100–80) · Sylvestris Tek Başına',
          detail: '1 tank bossu çevirir, ranged 25yd geride 10yd spread olur; Rain of Arrows’tan çıkılır.',
          badge: '%100–80',
        },
        {
          step: 2,
          title: 'Faz 2 (%80–60) · GD Harabesi & Stormwraith',
          detail: 'Sylvestris GD harabesinde -%99 DR alır; raid Stormwraith’i keser. 32sn Ruination 15sn içinde DECURSE edilir!',
          badge: '%80–60',
        },
        {
          step: 3,
          title: 'Faz 3 (%60–0) · Binek Fazı (2 Tank Threat)',
          detail: 'Bir tank Stormwraith, ikinci tank Sylvestris threati tutar; DPS Stormwraith + cleave ile bitirir.',
          badge: '%60–0',
        },
      ],
    },
    roleDirectives: {
      tank: [
        '%100–80 arası 1 tank Sylvestris’i dışa çevirir; %80’de inen Stormwraith’i alır. %60 binek fazında 1 tank Stormwraith, 2. tank Sylvestris threatini tutar.',
      ],
      healer: [
        'Druid ve Mage destekli tüm decurselar %80’den itibaren Ruination (5 hedef · 15sn sonunda ~10.000 öldürücü!) temizliğine odaklanır.',
        'Ranged 10yd spread içinde Charged Shot alanları ve Storm Leap inişindeki oyuncuları (~4sn) hızla toparlayın; Lightning Aura’ya karşı raid HoT tutun.',
      ],
      melee: [
        '%80–60 arası Stormwraith’e odaklanın, Rain of Arrows halkası altınıza inince anında yan adım atın.',
        '%60 binek fazında hem Stormwraith hem biniciye cleave vururken tankların iki ayrı threat kurmasına saygı gösterin.',
      ],
      ranged: [
        'Başlangıçtan itibaren 25 yard geride, diğer oyunculardan mutlaka 10+ yard ayrık durun (Ricochet & Charged Shot).',
        'Mage ve Druidler: DPS’ten önce Ruination lanetlerini (15sn = ~10.000 ölüm) temizlemek birincil görevinizdir!',
      ],
    },
    faq: [
      {
        question: 'Sylvestris güneydoğu harabesine atlayınca (80–60%) neden ona vurulmaz?',
        answer:
          'Elune’s Grace buffı aldığı için hasarı %99 oranında azaltılır. Tüm raid vakit kaybetmeden alana inen Stormwraith’e dönmelidir; ikisinin can havuzu ortaktır.',
      },
    ],
    notableLoot: {
      summary: 'Verdant Labyrinth finali: Hunter / Caster / Nature & Shadow temalı droplar.',
      items: [
        {
          name: 'Dusksong Bow / Quiver',
          slot: 'Ranged & Agility Loot',
          stats: 'Sylvestris Dusksong boss eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Sylvestris & Stormwraith', sublabel: '%80 Harabe · %60 Binek (2 Tank)', x: 46, y: 46, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 74, y: 74, r: 9, tone: 'frost', label: '%80 GD Harabesi (-%99 DR)', dashed: true },
      { kind: 'circle', x: 42, y: 50, r: 7.5, tone: 'danger', label: 'Rain of Arrows (~2k/sn)', dashed: true },
    ],
    arrows: [
      { fromX: 50, fromY: 50, toX: 70, toY: 70, tone: 'neon', label: '%80 → GD Harabesine Sıçrar' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Sylvestris / Stormwraith Tank', x: 52, y: 44 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: '%60 Sylvestris 2. Threat', x: 44, y: 40 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Stormwraith Arka', x: 41, y: 49 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Rain of Arrows Dikkat', x: 46, y: 53 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: '25yd Geri + Decurse', x: 24, y: 36 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: '25yd Geri + Leap Heal', x: 24, y: 50 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: '25yd Geri + Tank Heal', x: 26, y: 62 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: '10yd Spread + Decurse', x: 28, y: 24 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: '10yd Spread + Decurse', x: 20, y: 44 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: '10yd Spread + Decurse', x: 28, y: 70 },
    ],
  },
  {
    id: 'hyjal-gloomlurker',
    order: 5,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Old Gloomlurker',
    subtitle: '2. Bölge (Undergrove) · 5. Boss · Sis İçi Sıkı Stack & 44sn Horror',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'Undergrove Kuzeybatı Dağ Yamacı',
    difficulty: 'Orta',
    damageSchools: ['Shadow', 'Nature'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Greater Nature Protection Potion', 'Major Healing Potion'],
    quickMeta: [
      { label: 'Tank', value: '2 Tank · MT Sırtı KB Duvara · OT Foglurker + Horror İşaret' },
      { label: 'Ritim', value: 'Gruesome 18sn · Mournful 35sn · Horror 44sn · Enrage Yok' },
      { label: 'Disiplin', value: 'Tüm Raid Sıkı Stack · Foglurker’a DPS YASAK' },
      { label: 'Kritik Kural', value: 'Mournful Blow Threat Sıfırlamaz · Renewing Fog 30yd Uzak' },
    ],
    wipeCondition:
      'Oyuncuların sis içinde dağılıp healer menzilinden çıkması, Beseech the Mists Horror’ının bossa 30 yard yakın durup ~5.600/sn Renewing Fog ile iyileşmesi veya MT üstünde yeterince healer kalmamasıdır.',
    summary:
      '2 tanklı ve enrage’siz bir karşılaşmadır. Ana Tank sırtını kuzeybatıdaki dağ yamacına dayayarak bossu güneydoğuya çevirir (Mournful Blow geri itmesini duvar keser ve threat sıfırlamaz!). Tüm melee, healer ve ranged sis içinde kaybolmamak için bossun hemen arkasında sıkı bir kare oluşturur. Off-Tank Foglurker’ı tüm savaş boyu tutar (DPS vurmaz) ve her 44 saniyede doğan Mist-Forgotten Horror’ı arayıp işaretler; 2 healer MT ile kalırken geri kalan tüm raid Horror’ı keser.',
    abilitiesIntro:
      'Old Gloomlurker’ın 5 temel mekaniği ve 44 saniyelik Horror zamanlamaları:',
    mapPin: { x: 18, y: 36 },
    arenaImage: '/images/raids/hyjal-summit/boss-gloomlurker.svg?v=2',
    arenaLegend: 'MT Sırtı KB Dağ Yamacına · Raid Arka Kare Stack · OT Foglurker + Horror İşaret (30yd Dışında Kes)',
    abilities: [
      {
        name: 'The Foglurker (Off-Tank Görevi)',
        school: 'Physical',
        severity: 'medium',
        castInfo: 'Erken Spawn · Savaş Boyu Kalır',
        damageNote: 'OT Tutar · DPS Vurmaz',
        telegraph: 'Sis içinden çıkan küçük Lurker add’i',
        dispellable: 'none',
        description:
          'Savaş başında ortaya çıkar ve Off-Tank tarafından karşılaşma bitene kadar tutulur.',
        counter:
          'DPS oyuncuları Foglurker’a asla vurmaz; Off-Tank bir yandan Foglurker’ı tanklarken sis içinde doğan Horrorları arayıp işaretler.',
      },
      {
        name: 'Gruesome Wail',
        school: 'Shadow',
        severity: 'high',
        castInfo: '0:18 & Her 18sn · 30yd Yarıçap',
        damageNote: '~1.000 Raid AoE',
        telegraph: 'Her 18 saniyede bir 30 yard içindeki raide vuran çığlık',
        dispellable: 'none',
        description:
          '18. saniyeden itibaren her 18 saniyede 30 yard içindeki tüm oyunculara ~1.000 hasar vurur.',
        counter:
          'Sisten kaçılamadığı için tüm raid boss arkasında sıkı yığın halinde durur ve grup healing ile bir sonraki 18sn öncesi toparlanır.',
      },
      {
        name: 'Beseech the Mists (Mist-Forgotten Horror)',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '0:33 · 1:17 · 2:01 · 2:44 (44sn Döngü)',
        damageNote: 'Writhing Agony (3sn’de bir tüm raid)',
        telegraph: 'Sisin içinde rastgele noktada sabit doğan Horror add’i',
        dispellable: 'none',
        description:
          'Her 44 saniyede rastgele noktada Mist-Forgotten Horror doğar ve yaşadığı sürece her 3 saniyede tüm raide Writhing Agony vurur.',
        counter:
          'OT hızla bulup raid işareti/ping koyar. 2 healer MT üzerinde kalır; diğer tüm raid koşup Horror’ı hızlıca keser ve yığına döner.',
      },
      {
        name: 'Renewing Fog & Mournful Blow',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Renewing Fog (30yd) · Mournful Blow (0:35 & 35sn · 40yd İtme)',
        damageNote: 'Horror’a ~5.600/sn İyileştirme · Threat Sıfırlamaz!',
        telegraph: 'Horror bossa 30yd yakınsa yeşil yenileme · MT’ye 40yd knockback',
        dispellable: 'none',
        description:
          'Horror, Gloomlurker’ın 30 yardı içindeyken Renewing Fog onu saniyede ~5.600 iyileştirir! Mournful Blow ise tankı 40 yard geri iter ama threat sıfırlamaz.',
        counter:
          'Horror bossa yakınsa MT bossu 30 yard uzağa çeker. MT sırtını KB dağ duvarına dayadığı için Mournful Blow itmesini duvar durdurur (taunt gerekmez).',
      },
    ],
    fightLoop: {
      title: 'KB Duvar Stack & 44sn Horror Avı',
      subtitle: 'Enrage yoktur; 2 healer MT’yi tutarken raid birlikte Horror kesip döner.',
      steps: [
        {
          step: 1,
          title: 'KB Dağ Yamacı & Sıkı Stack (0:00)',
          detail: 'MT sırtını KB duvara dayar ve bossu GD’ye çevirir; raid arkasında tek kare halinde toplanır.',
          badge: 'Sis İçi Disiplin',
        },
        {
          step: 2,
          title: 'Foglurker OT & Gruesome Wail (0:18)',
          detail: 'OT Foglurker’ı tutar (DPS vurmaz); her 18sn’de ~1.000 raid hasarı grup heal ile kapatılır.',
          badge: '18sn AoE',
        },
        {
          step: 3,
          title: 'Horror Doğuşu (0:33 · 1:17 · 2:01 · 2:44)',
          detail: 'OT Horror’ı işaretler; bossa <30yd ise MT uzağa çeker. 2 healer kalır, raid Horror’ı kesip hemen arkaya döner.',
          badge: '44sn Horror',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'MT: Sırtını mutlaka kuzeybatı dağ yamacına daya ve üzerine raid işareti al; Mournful Blow (0:35 · 35sn) threat sıfırlamaz. Horror <30yd doğarsa bossu hemen 30yd öteye çek.',
        'OT: Savaş boyunca Foglurker’ı tut ve her 44sn’de (0:33, 1:17, 2:01, 2:44) sisin içinden Mist-Forgotten Horror’ı bulup işaret/ping at.',
      ],
      healer: [
        'Horror çıktığında 2 atanmış healer mutlaka MT yanında kalır; diğerleri raid ile koşup Writhing Agony hasarını iyileştirir.',
        'Her 18 saniyedeki Gruesome Wail (~1.000 30yd) arasında grubun canını dolu tutun.',
      ],
      melee: [
        'Yoğun siste kaybolmamak için daima boss arkasındaki sıkı karede kalın; Foglurker’a asla vurmayın.',
        'OT Horror’ı işaretlediği an topluca koşup eritin ve vakit kaybetmeden tekrar boss arkasına dönün.',
      ],
      ranged: [
        'Siz de sis içinde ayrılmadan aynı arka yığın içinde durun; Horror pingi geldiği an hızlıca hedef değiştirip indirin.',
      ],
    },
    faq: [
      {
        question: 'Mournful Blow tankta threat sıfırlıyor mu, off-tank taunt atmalı mı?',
        answer:
          'Hayır! Mournful Blow (0:35 ve her 35sn) 40 yard geri iter ama kesinlikle bir threat wipe değildir. MT sırtını dağ duvarına yasladığında geri itme duvarla kesilir ve boss sabit kalır.',
      },
      {
        question: 'Horror neden bazen canı hiç inmiyormuş gibi iyileşiyor?',
        answer:
          'Horror bossun 30 yard yakınındaysa Renewing Fog onu saniyede ~5.600 HP iyileştirir. Böyle bir durumda MT bossu hemen 30 yard uzağa çekmelidir.',
      },
    ],
    notableLoot: {
      summary: 'The Undergrove açılış bossu: Sis & Shadow/Nature progression dropları.',
      items: [
        {
          name: 'Undergrove Mist Epics',
          slot: '20-Man Boss Loot',
          stats: 'Tank/Healer/Shadow gear parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Old Gloomlurker', sublabel: 'MT Sırtı KB Duvar · 35sn Knockback', x: 30, y: 26, tone: 'boss' },
      { label: 'Horror (44sn)', sublabel: '>30yd Uzakta Kes', x: 66, y: 60, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 30, y: 26, r: 18, tone: 'poison', label: '30yd Renewing Fog', dashed: true },
      { kind: 'circle', x: 40, y: 37, r: 8, tone: 'safe', label: 'Sıkı Arka Stack', dashed: true },
    ],
    arrows: [
      { fromX: 43, fromY: 40, toX: 62, toY: 57, tone: 'gold', label: 'Horror Ping (2 Heal Kalır, Raid Koşar)' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'KB Duvara Yaslı Boss Tank', x: 24, y: 20 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Foglurker + Horror İşaret', x: 36, y: 24 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka Stack + Horror Rush', x: 36, y: 33 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka Stack + Horror Rush', x: 40, y: 31 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Horror’da MT ile Kalır', x: 44, y: 36 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Horror’da MT ile Kalır', x: 38, y: 40 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Raid + Horror Grubuyla Koşar', x: 43, y: 41 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Arka Kare + Horror Burn', x: 47, y: 37 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Arka Kare + Horror Burn', x: 46, y: 43 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Arka Kare + Horror Burn', x: 41, y: 44 },
    ],
  },
  {
    id: 'hyjal-gharalis',
    order: 6,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Gharalis the Abyssal',
    subtitle: '2. Bölge (Undergrove) · 6. Boss · Su Kenarı Yıkama & <10% Kathris',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'Undergrove Yeraltı Gölü Kıyısı',
    difficulty: 'Zor',
    damageSchools: ['Poison', 'Nature', 'Shadow'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Shadow Protection Potion', 'Elixir of Poison Resistance'],
    quickMeta: [
      { label: 'Tank', value: '2 Tank · Kıyı Boyunca Tankla · Vicious Bite Swap (20sn)' },
      { label: 'Su Kuralı', value: 'Miasma Suda Yıka → Boiling Scream Öncesi Çık (~2k/0.5sn!)' },
      { label: 'Faz Geçişi', value: '<%10 HP Ortaya Çek · Kathris ~30sn (Hedef %40 HP)' },
      { label: 'Uyarı', value: 'Kathris %40’a İnmezse Gharalis %100 Can (+%20 Hasar Alır) Döner!' },
    ],
    wipeCondition:
      'Reeking Miasma yıkamak için girilen suda Boiling Scream varken kalmak (su her 0.5sn ~2.000 kaynatır!), Rotting Spit asitlerinin iç içe düşmesi veya <%10’da çıkan Kathris’i öldürücü agro ile raid üstüne bırakıp %40’a indirememektir.',
    summary:
      'Gharalis göl kıyısı boyunca tanklanır; melee suya yakın arkasında, ranged ve healerlar kıyıdan içeride yayılı durur. 0:15’ten itibaren her ~18sn’de 3 kişi Reeking Miasma alır; suya girip debuffı yıkayarak Boiling Scream (0:14 ve 20–35sn arası · suya ~2.000/0.5sn kaynama!) öncesi sudan çıkmalıdır. <%10 HP kaldığında boss ortaya çekilir; Kathris ~30sn boyunca iner (tank tutar, başkasına tek atar). Kathris %40 HP’ye inerse Piercing Wail atıp kaçar ve savaş kazanılır.',
    abilitiesIntro:
      'Gharalis’in göl kenarı mekanikleri ve <%10 Kathris bitirişi:',
    mapPin: { x: 31, y: 20 },
    arenaImage: '/images/raids/hyjal-summit/boss-gharalis.svg?v=2',
    arenaLegend: 'Kıyı Boyunca Tankla · Miasma Suda Yıka → Scream Öncesi Çık · <%10 Ortada Kathris’i %40’a İndir!',
    abilities: [
      {
        name: 'Rotting Spit & Vicious Bite',
        school: 'Poison',
        severity: 'high',
        castInfo: 'Spit 0:11 (~18sn) · Bite 0:20 (~20sn Kanama)',
        damageNote: 'Asit Havuzları + 20sn Tank Kanaması',
        telegraph: 'Kıyıya atılan yeşil asit havuzu ve aktif tankta ağır kanama',
        dispellable: 'none',
        description:
          'Rotting Spit (0:11 ve her ~18sn) oyuncuların altına kalıcı asit havuzları bırakır. Vicious Bite (0:20 ve her ~20sn) 20 saniyelik tank kanaması açar.',
        counter:
          'Ranged kıyı içinden yayılı durarak havuzları dağılır; her Vicious Bite sonrasında iki tank swap yapar.',
      },
      {
        name: 'Boiling Scream (Su Kaynatma)',
        school: 'Nature',
        severity: 'critical',
        castInfo: '0:14 & 20–35sn CD · 30sn Süreli',
        damageNote: 'Raid ~600 + ~100/2sn · SUDA ~2.000 / 0.5sn!',
        telegraph: 'Göl suyunun fokurdamaya başlaması ve raid çığlığı',
        dispellable: 'none',
        description:
          'Tüm raide ~600 vurup 30sn boyunca 2sn’de bir ~100 yakar; daha önemlisi göl suyunu kaynatarak suyun içindeki herkese 0.5 saniyede bir ~2.000 vurur!',
        counter:
          'Kimse Boiling Scream aktifken veya zamanı yaklaşmışken suyun içinde kalmaz; sadece Miasma temizleyip derhal karaya çıkılır.',
      },
      {
        name: 'Reeking Miasma',
        school: 'Poison',
        severity: 'critical',
        castInfo: '0:15 & Her ~18sn · 3 Hedef',
        damageNote: 'Suda Yıkanır · Tank Alırsa OT Taunt Atar',
        telegraph: '3 oyuncunun üzerinde zehir bulutu (suya girince silinir)',
        dispellable: 'none',
        description:
          'Her ~18 saniyede 3 oyuncuya bulaşır; temizlemenin tek yolu göl suyuna adım atmaktır.',
        counter:
          'İşaretlenen 3 kişi suya girip debuffı yıkar ve Boiling Scream gelmeden karaya döner. Aktif tank alırsa OT hemen tauntlar ki tank gidip yıkanabilsin.',
      },
      {
        name: '<%10 Kathris Spawn & Unstable Possession',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Gharalis <%10 HP · ~30sn Pencere · Hedef %40 HP',
        damageNote: 'Başarısız = Gharalis %100 Can (+%20 Alınan Hasar)',
        telegraph: 'Bossu ortaya çekince Kathris belirir; tank dışı herkese ölümcül vurur',
        dispellable: 'none',
        description:
          'Gharalis %10 altına düşünce ortaya çekilir ve Kathris ~30 saniyeliğine ortaya çıkar. Bu sürede %40 HP’ye indirilemezse Unstable Possession ile Gharalis’e %100 canla geri girer (+%20 daha fazla hasar alır hale gelir).',
        counter:
          'Tüm cooldownlar saklanır; MT Kathris’i hızla yakalar (diğerlerine ölümcüldür). %40’a düştüğü an Piercing Wail (8sn stun) atıp kaçar ve zafer gelir!',
      },
    ],
    fightLoop: {
      title: 'Kıyı Temizliği & <%10 Kathris %40 Sprinti',
      subtitle: 'Suyun kaynama ritmini takip edip <%10 fazında tüm burstu Kathris’e verin.',
      steps: [
        {
          step: 1,
          title: 'Kıyı Hattı & Asit / Bite Kontrolü',
          detail: 'Boss kıyı boyunca tanklanır, Vicious Bite’ta swap atılır; ranged karada yayılıp Spit asitlerini dağıtır.',
          badge: '0:00–<%10',
        },
        {
          step: 2,
          title: 'Miasma Yıka & Boiling Scream Öncesi Çık',
          detail: '0:15 ve 18sn’de Miasma alan 3 kişi suya girip yıkar, Scream başlamadan (<2k/0.5sn!) hemen kıyıya çıkar.',
          badge: 'Su Kuralları',
        },
        {
          step: 3,
          title: '<%10 Orta Çekiş → Kathris %40 HP',
          detail: 'Gharalis <%10’da ortaya çekilir; tank Kathris’i tutar, tüm DPS ~30sn içinde Kathris’i %40’a düşürür!',
          badge: 'Zafer / %40',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Gharalis’i göl kıyısı boyunca yüzü kıyıya paralel tutun; her Vicious Bite (0:20, ~20sn) sonrası swap yapın ve Miasma alan tank suyunu yıkarken OT tauntlasın.',
        'Gharalis <%10’a inince ortaya çekin; çıkan Kathris’i derhal tanklayın — başkasına dokunursa tek atar!',
      ],
      healer: [
        'Karada yayılı durun (Rotting Spit). Suya Miasma yıkamaya giren oyuncular çıkana kadar anlık heal atın ve Boiling Scream (~600 + ~100/2sn) yükünü dengeleyin.',
        '<%10 Kathris fazında (tank hasarı yüksektir) ve olası Piercing Wail 8sn stun öncesi tüm grubu ayakta tutun.',
      ],
      melee: [
        'Bossun arkasında suya yakın konumlanın; Miasma gelirse bir adım suya girip yıkayın ve Boiling Scream öncesi çıkın.',
        '<%10’da bossla ortaya yürüyün; Kathris %40 olana kadar elinizdeki tüm DPS cooldownlarını basın.',
      ],
      ranged: [
        'Kıyıdan içeride, birbirinizden ayrı durun ki Rotting Spit asitleri tek noktaya birikmesin.',
        '<%10 Kathris indiğinde tank threat’ini bekleyip tam burst ile 30 saniye dolmadan %40’a indirin.',
      ],
    },
    faq: [
      {
        question: 'İlk <%10 denemesinde Kathris’i %40’a indiremezsek wipe mı oluyoruz?',
        answer:
          'Hayır! Unstable Possession ile Kathris tekrar Gharalis’e döner, Gharalis %100 canla uyanır ama artık %20 daha fazla hasar alır. Tekrar kıyıya çekip <%10’a indirerek Kathris’i (%40’tan) tamamlayabilirsiniz.',
      },
    ],
    notableLoot: {
      summary: 'Yeraltı Gölü bossu: Poison/Shadow direnci ve Progression dropları.',
      items: [
        {
          name: 'Abyssal Shore Epics',
          slot: '20-Man Boss Loot',
          stats: 'Caster, Healer ve Tank eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Gharalis', sublabel: 'Kıyı Boyu · <%10 Ortada Kathris', x: 54, y: 36, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 46, y: 20, r: 8, tone: 'frost', label: 'Miasma Yıkama (Scream=2k/0.5sn!)', dashed: true },
      { kind: 'circle', x: 52, y: 58, r: 10, tone: 'arcane', label: '<%10 Orta: Kathris %40 HP', dashed: true },
    ],
    arrows: [
      { fromX: 54, fromY: 38, toX: 52, toY: 56, tone: 'gold', label: '<%10 HP → Ortaya Çek' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Kıyı Paralel & <%10 Kathris', x: 60, y: 34 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Vicious Bite & Miasma Swap', x: 48, y: 34 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Kıyı Yakın Arka', x: 50, y: 39 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Kıyı Yakın Arka', x: 57, y: 40 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Karada Spread', x: 40, y: 54 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Karada Spread', x: 52, y: 55 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Karada Spread', x: 64, y: 54 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Rotting Spit Ayrı', x: 34, y: 64 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Rotting Spit Ayrı', x: 52, y: 68 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Rotting Spit Ayrı', x: 70, y: 64 },
    ],
  },
  {
    id: 'hyjal-kathris',
    order: 7,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Kathris the Haunted',
    subtitle: '2. Bölge (Undergrove) · 7. Boss · %40 Başlangıç & %30/%20/%10 Soul Tether',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'Undergrove Taş Çember Merkezi',
    difficulty: 'Çok Zor',
    damageSchools: ['Shadow'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Living Action Potion', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Tank', value: '1 Tank Yeterli (Shrouding 15sn Biter) · Merkezde Sabit' },
      { label: 'Başlangıç & Tether', value: '%40 HP Başlar · %30 Sağ · %20 Orta · %10 Sol' },
      { label: 'Zorunlu Kontrol', value: 'Shriek 2 Kick Ekibi · Tortured Mind MC Decurse!' },
      { label: 'Ruh Dalgaları', value: 'Yavaşlatma İşlemez — Stun & Paladin Holy Wrath!' },
    ],
    wipeCondition:
      'Shriek’in kesilmemesi (~3.000 + 6sn lockout), Tortured Mind lanetinin 12sn MC yapması, veya %30/%20/%10 Soul Tether ruhlarının yürüyüp bossa değmesi / 30 saniye sonunda hala hayatta kalmasıdır (Malady ~550/sn wipe).',
    summary:
      'Kathris doğrudan %40 HP ile başlar ve savaş boyu ortada TEK tankla tutulur (Shrouding Bolt 15sn sürdüğü ve cooldown >=23sn olduğu için tek tank tümünü karşılar). Melee maks menzilden vurur; ranged ve healerlar kuzeyde kemere doğru durur. Shriek (~20sn) 2 kick ekibiyle kesilir; Tortured Mind (~16sn, dakikada bir) 12sn MC önlemek için decurse edilir. %30 (5 ruh · Sağ), %20 (8 ruh · Orta) ve %10’da (10 ruh · Sol) ruhu kopanlar raid arkasındaki taş halkanın dışına yan yana koşup burste girer; Fragmented Soullar Paladin Holy Wrath ve stunlarla durdurulur.',
    abilitiesIntro:
      'Kathris the Haunted’ın %40’tan %0’a birebir oyun içi mekanikleri:',
    mapPin: { x: 42, y: 35 },
    arenaImage: '/images/raids/hyjal-summit/boss-kathris.svg?v=2',
    arenaLegend: '1 Tank Ortada · Shriek 2 Kick Ekibi · Tortured Mind Decurse · Tether: %30 Sağ · %20 Orta · %10 Sol (Holy Wrath Stun!)',
    abilities: [
      {
        name: 'Shriek & Shrouding Bolt',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Bolt 0:06 (>=23sn CD) · Shriek 0:07 (~20sn CD · 2sn Cast)',
        damageNote: 'Bolt 15sn Debuff · Shriek ~3.000 + 6sn Lockout',
        telegraph: '2 saniyelik Shriek cast barı; tankta 15sn 2x Shadow debuffı',
        dispellable: 'none',
        description:
          'Shrouding Bolt (0:06, >=23sn CD) tanka 15 saniyelik 2x hasar debuffı atar — bir sonraki Bolt’a kadar debuff silindiği için 1 tank yeterlidir. Shriek (0:07, ~20sn CD) kesilmezse tüm raide ~3.000 vurur ve 6sn kilitler.',
        counter:
          'İki ayrı interrupt (kick) ekibi belirlenir ve her Shriek dönüşümlü sıfır kaçırmayla kesilir.',
      },
      {
        name: 'Tortured Mind & Haunt',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Tortured ~0:16 (1dk) · Haunt ~0:22 (1dk & Tether Sonrası)',
        damageNote: '12sn Cause Insanity MC! · Haunt ~600/sn (5sn)',
        telegraph: '5 kişide Tortured Mind Curse · Haunt 5 saniyelik ağır raid DoT',
        dispellable: 'curse',
        description:
          'Tortured Mind 5 oyuncuya bulaşır ve temizlenmezse 12 saniyelik Cause Insanity Mind Control’e dönüşür. Haunt ise 5 saniye boyunca saniyede ~600 vurur.',
        counter:
          'Mage/Druid her Tortured Mind dalgasını ANINDA decurse eder; her Haunt (%30/20/10 sonrası dahil) önceden belirlenen healer cooldownuyla kapatılır.',
      },
      {
        name: 'Soul Tether (%30 · %20 · %10 HP)',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '%30 (5 Hedef) · %20 (8 Hedef) · %10 (10 Hedef) · 30sn',
        damageNote: 'Ruh Başı +%30 HP + Void Pool + +%2 Boss Hasarı',
        telegraph: 'İç çemberde korku (fear) ve hedeflerin arkasından fırlayan Fragmented Souls',
        dispellable: 'none',
        description:
          '%30, %20 ve %10 HP eşiklerinde tetiklenir: Boss %30 HP burst yapıp altında kalıcı void pool ve +%2 hasar stacki alır; seçilen hedefler ruh çıkarır.',
        counter:
          'Melee iç fear halkasına yaklaşmaz (maks menzil). Ruhu kopanlar raid arkasındaki taş çemberin dışına yan yana koşar: %30 Sağ · %20 Orta · %10 Sol!',
      },
      {
        name: 'Fragmented Souls (Holy Wrath / Stun)',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '30sn İmkansız Süre Sınırı (Malady ~550/sn)',
        damageNote: 'Slow/Root İşlemez · Bossa Ulaşma = Wipe',
        telegraph: 'Taş çember dışından Kathris’e doğru yürüyen ruhlar',
        dispellable: 'none',
        description:
          'Yavaşlatma veya köklenme ruhları etkilemez. Herhangi biri Kathris’e ulaşırsa veya 30 saniye dolduğunda hala hayattaysa Malady (~550/sn) ile raid düşer.',
        counter:
          'En öndeki ruhlara tekil stunlar atılır; tüm Paladinler pack halinde Holy Wrath zinciri kurar ve ranged ruhları hızla yakar.',
      },
    ],
    fightLoop: {
      title: '%40’tan %0’a Tether & Holy Wrath Sprinti',
      subtitle: 'Tek tankla Shriek’i kes, lanetleri sil ve %30 / %20 / %10 ruhlarını durdur.',
      steps: [
        {
          step: 1,
          title: 'Ortada 1 Tank & Maks Menzil (0:00)',
          detail: 'Boss ortada 1 tankla sabit; melee maks menzilde, ranged/healer kuzey kemer önünde durur. 2 kick ekibi Shrieki keser.',
          badge: '%40 Başlangıç',
        },
        {
          step: 2,
          title: 'Tortured Mind Decurse & Haunt CD',
          detail: '~0:16’da 5 Curse anında decurse edilir (12sn MC önlenir); ~0:22 Haunt için Heal CD açılır.',
          badge: 'Dakikalık Kontrol',
        },
        {
          step: 3,
          title: 'Soul Tether: %30 Sağ · %20 Orta · %10 Sol',
          detail: 'Melee fear halkasından kaçar; Tetherlılar taş halkanın arkasına yan yana koşar (Sağ/Orta/Sol). Paladinler Holy Wrath ile ruhları stunlocklayıp keser!',
          badge: '30sn Ruh Kilidi',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Tek tank Kathris’i tüm savaş boyunca tam merkezde sabit tutar (Shrouding Bolt 15sn sürdüğü ve CD >=23sn olduğu için tank swap gerekmez). Shriek kick ekibine destek ver.',
      ],
      healer: [
        'Kuzeyde taş kemer yönünde kalın; ~0:22 ve her Soul Tether sonrasındaki Haunt (~600/sn 5sn) için grup heal cooldownları sırayla açılır.',
        'Druidlerle birlikte her Tortured Mind (5 hedef · 12sn MC) lanetini saniyesinde temizleyin; Holy Wrath stun zincirini destekleyin.',
      ],
      melee: [
        'İç fear halkasına girmemek için Kathris’in tam arkasında maksimum melee menzilinden vurun.',
        '2 kick ekibinden birinde yer alıp her Shriek (~20sn) castini kesin. Soul Tether yerseniz arka taş halkanın ötesine (%30 Sağ · %20 Orta · %10 Sol) koşun.',
      ],
      ranged: [
        'Kuzey kemere doğru yayılıp Mage/Druid Tortured Mind decurse atın; ruhu kopanlar taş çember ötesine Sağ (%30) / Orta (%20) / Sol (%10) yan yana dizilir.',
        'Paladin Holy Wrath stunları altındaki ruhları 30 saniye dolmadan öncelikli olarak yakın!',
      ],
    },
    faq: [
      {
        question: 'Neden ikinci bir tanka gerek yok?',
        answer:
          'Shrouding Bolt (0:06) 15 saniyelik 2x debuff bırakır ancak en erken 23+ saniyede bir tekrarlandığı için ikinci vuruşta debuff zaten düşmüş olur. Tek tank tümünü güvenle alır.',
      },
      {
        question: 'Soul Tether yüzdelerinde oyuncular tam nereye koşmalı?',
        answer:
          'Healer ve ranged arkasındaki taş halkanın dışına yan yana geçilir: %30’da (5 hedef) SAĞ tarafa, %20’de (8 hedef) ORTA alana, %10’da (10 hedef) SOL tarafa dizilerek kalıcı void poolların yerini ayırırsınız.',
      },
    ],
    notableLoot: {
      summary: 'The Undergrove final bossu: Tier / Chase Shadow & Healing dropları.',
      items: [
        {
          name: 'Haunted Crown / Regalia',
          slot: '20-Man Wing End Loot',
          stats: 'Yüksek Shadow, Spell & Healing Progression parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Kathris (%40 Başlar)', sublabel: '1 Tank Merkez · Shriek Kick', x: 50, y: 50, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 9, tone: 'danger', label: 'İç Fear Halkası (Maks Melee)', dashed: true },
      { kind: 'circle', x: 68, y: 20, r: 6, tone: 'arcane', label: '%30 Sağ', dashed: true },
      { kind: 'circle', x: 50, y: 16, r: 6, tone: 'arcane', label: '%20 Orta', dashed: true },
      { kind: 'circle', x: 32, y: 20, r: 6, tone: 'arcane', label: '%10 Sol', dashed: true },
    ],
    arrows: [
      { fromX: 55, fromY: 42, toX: 67, toY: 22, tone: 'gold', label: '%30 Tether → Sağ' },
      { fromX: 50, fromY: 40, toX: 50, toY: 18, tone: 'neon', label: '%20 Tether → Orta' },
      { fromX: 45, fromY: 42, toX: 33, toY: 22, tone: 'danger', label: '%10 Tether → Sol' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Tek Tank Merkez Sabit', x: 50, y: 55 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Maks Melee · Kick Ekip 1', x: 46, y: 42 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Maks Melee · Kick Ekip 2', x: 54, y: 42 },
      { slotId: 'm3', preferredRole: 'MELEE', shortLabel: 'M3', duty: 'Maks Melee · Holy Wrath', x: 50, y: 40 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Kuzey Kemer · Haunt CD #1', x: 43, y: 29 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Kuzey Kemer · Haunt CD #2', x: 50, y: 28 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Kuzey Kemer · Decurse', x: 57, y: 29 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Kuzey · Decurse & Ruh Burn', x: 38, y: 26 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Kuzey · Decurse & Ruh Burn', x: 50, y: 23 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Kuzey · Decurse & Ruh Burn', x: 62, y: 26 },
    ],
  },
  {
    id: 'hyjal-anara',
    order: 8,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Anara Chillwind',
    subtitle: '3. Bölge (Southern Peaks) · 8. Boss · Lunar → Umbral → Singularity Döngüsü',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Southern Peaks Buz Çemberi',
    difficulty: 'Zor',
    damageSchools: ['Frost', 'Arcane', 'Shadow'],
    recommendedPotions: ['Greater Arcane Protection Potion', 'Greater Frost Protection Potion', 'Greater Shadow Protection Potion'],
    quickMeta: [
      { label: 'Tank', value: '2 Tank · Lunar/Umbral Fire Taunt-Swap · Kenarda Saat Yönü' },
      { label: 'Döngü', value: 'Lunar (0:00) → Cascade (1:03) → Umbral → Singularity (~2:20) → Tekrar!' },
      { label: 'Yıldız & Delik', value: 'Lunar Mark Kenarda Dispel · Umbral Mark Çizgisel Yayıl (Kara Delik Çeker)' },
      { label: 'Enrage', value: 'Sabit Hard Wipe Enrage Yok · Tekrarlayan ~2:20 Döngüsü' },
    ],
    wipeCondition:
      'Lunar/Umbral Mark hedeflerini kenara koşmadan grup ortasında dispellemek (Collapsing Star veya çeken Black Hole ortada kalır), Astral Bulwark’ta boss ortasında Umbral tarafa geçmemek veya Starfall yürüyüşünü geç yapmaktır.',
    summary:
      'Lunar → Umbral → Singularity → tekrar döngüsüyle kenar boyunca saat yönünde ilerlenir. Lunar fazında Mark alan 3 kişi birbirine yakın ama üst üste binmeden düz kenara koşup orada dispel yer; Fire’da tank dışa çıkıp OT’ye devreder; Starfall bitişinde saat yönünde yürünür. ~1:03’te Astral Bulwark + Lunar Cascade sırasında raid ortaya girip vurmaya devam eder ve Umbral tarafta toplanarak birlikte itilir. Umbral fazında dispel sonrası Black Hole (~3.000 + çekme) oluştuğu için kenarda düz hat halinde yayılınır. ~2:20’de 15sn Singularity çekimi yaşanır ve döngü tekrarlanır.',
    abilitiesIntro:
      'Anara Chillwind’in Lunar, Umbral ve tekrarlayan Singularity mekanikleri:',
    mapPin: { x: 62, y: 76 },
    arenaImage: '/images/raids/hyjal-summit/boss-anara.svg?v=2',
    arenaLegend: 'Lunar: Mark Kenarda Yakın ama Ayrık · ~1:03 Ortada Umbral Taraf · Umbral: Mark Düz Çizgi (Black Hole) · ~2:20 Singularity Tekrar',
    abilities: [
      {
        name: 'Lunar Fire & Umbral Fire (Tank Swap)',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Lunar 0:10 & 0:42 · Umbral 1:33 & 2:05',
        damageNote: 'Lunar ~1.200/4sn Havalandırma · Umbral ~2.200 · Dispel <=4sn (~2.400)',
        telegraph: 'Aktif tankta debuff ve altından çıkacak havalandırma halkası',
        dispellable: 'magic',
        description:
          'Lunar Fire (0:10, 0:42) ~1.200/4sn vent oluşturur; 4sn içinde dispel edilmezse ~2.400 patlar. Umbral Fire (1:33, 2:05) aynı mekaniğin ~2.200 vuran gölge sürümüdür.',
        counter:
          'İşaretli tank kenardan dışa doğru yürürken Off-Tank anında taunt atar ve tanktaki Fire <=4sn içinde dispellenir.',
      },
      {
        name: 'Lunar Mark & Starfall (Lunar Fazı)',
        school: 'Frost',
        severity: 'critical',
        castInfo: 'Mark 0:14, 0:36, 1:00 · Starfall 0:21, 0:40, 0:58',
        damageNote: 'Collapsing Star · Starfall ~2.500 (3sn sonra)',
        telegraph: '3 oyuncuda Lunar Mark + gökyüzünden düşen Starfall ışıkları',
        dispellable: 'magic',
        description:
          'Lunar Mark dispellendiği yere Collapsing Star bırakır. Starfall ise cast bitiminden 3 saniye sonra ~2.500 vurur.',
        counter:
          'Mark alan 3 kişi dümdüz kenara koşup birbirine yakın ama üst üste binmeden durur; SADECE kenarda dispellenirler. Starfall casti biterken tüm ekip saat yönünde kayar.',
      },
      {
        name: 'Astral Bulwark & Lunar Cascade (~1:03)',
        school: 'Arcane',
        severity: 'high',
        castInfo: 'Yaklaşık 1:03 · Faz Geçişi',
        damageNote: 'Kalkan + Umbral Tarafa Birlikte İtilme',
        telegraph: 'Boss ortaya geçip Astral Bulwark açar',
        dispellable: 'none',
        description:
          '~1:03’te Anara faz değiştirir ve Astral Bulwark kalkanıyla birlikte raid’i fırlatan Lunar Cascade gelir.',
        counter:
          'Raid bossa ortada DPS atmaya devam eder ve bossun Umbral tarafında (mor yarımküre yönü) sıkı stack olarak tüm ekip aynı anda güvenli kenara itilir.',
      },
      {
        name: 'Umbral Mark (Black Hole) & Singularity (~2:20)',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Umbral Mark 1:24 & 1:55 · Singularity ~2:20 (15sn Çekim)',
        damageNote: 'Black Hole ~3.000 + Çekim · 15sn Sonra Döngü Tekrarı',
        telegraph: 'Gölge izi bırakan Black Hole noktası ve 2:20’de merkeze çeken girdap',
        dispellable: 'magic',
        description:
          'Umbral Mark (1:24, 1:55) dispellenince oyuncuları içine çeken bir Black Hole (~3.000) doğurur. ~2:20’de 15 saniyelik Singularity başlar ve ardından savaş tekrar Lunar fazına döner.',
        counter:
          'Umbral Mark alanlar kenar boyunca düz bir çizgi halinde aralı yayılıp dispel ister (çekime kapılmamak için). 2:20 Singularity 15sn dayanılınca döngü başa sarar!',
      },
    ],
    fightLoop: {
      title: 'Lunar → ~1:03 Cascade → Umbral → ~2:20 Singularity → Tekrar',
      subtitle: 'Sabit 2:25 hard enrage yoktur; 2 dakika 20 saniyelik döngüyü temiz tekrarlayın.',
      steps: [
        {
          step: 1,
          title: 'Lunar Fazı (0:00–1:03) · Kenar Starları & Starfall',
          detail: 'Fire’da tank dışa çıkıp swaplar; 3 Lunar Mark kenarda yan yana dispellenir; Starfall bitiminde saat yönü yürünür.',
          badge: 'Lunar',
        },
        {
          step: 2,
          title: 'Astral Bulwark & Cascade (~1:03) · Umbral Geçiş',
          detail: 'Ortada DPS devam ederken tüm raid Umbral tarafta toplanıp birlikte güvenli tarafa fırlatılır.',
          badge: 'Geçiş',
        },
        {
          step: 3,
          title: 'Umbral (1:24–2:20) & Singularity (15sn)',
          detail: 'Umbral Mark kenarda çizgisel yayılır (Black Hole); 2:20’de 15sn Singularity çekimi atlatılır ve Lunar tekrar başlar.',
          badge: 'Tekrarlayan Döngü',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Kenar boyunca saat yönünde ilerleyin. Lunar Fire (0:10, 0:42) ve Umbral Fire (1:33, 2:05) alınca kenar dışına çıkın ve OT anında tauntlasın.',
      ],
      healer: [
        'Fire dispellerini 4 saniye dolmadan yapın (~2.400 patlamasın). Lunar Mark’ı yalnızca kenara ulaşınca, Umbral Mark’ı kenarda düz çizgi açıldığında dispelle.',
        '2:20 Singularity 15sn boyunca yüksek raid healing tutun.',
      ],
      melee: [
        'Starfall casti bitişinde bossla beraber saat yönünde kayın; ~1:03 Cascade’de ortada Umbral tarafta durup beraber itilin.',
      ],
      ranged: [
        'Lunar Mark (0:14, 0:36, 1:00) gelirse birbirinize yakın ama üst üste binmeden kenara koşun; Umbral Mark (1:24, 1:55) gelirse Black Hole çekmemesi için kenarda düz hat halinde ayrılın.',
      ],
    },
    faq: [
      {
        question: '2:20 Singularity sonrası savaş wipe mı oluyor yoksa devam mı ediyor?',
        answer:
          'Wipe olmaz! Singularity 15 saniyelik bir çekim fazıdır; bu 15 saniyeyi atlattıktan sonra karşılaşma doğrudan başa (Lunar fazına) döner.',
      },
    ],
    notableLoot: {
      summary: 'Southern Peaks açılışı: Frost / Arcane / Shadow Spell & Weapon dropları.',
      items: [
        {
          name: 'Chillwind Astral Epics',
          slot: '20-Man Boss Loot',
          stats: 'Caster, Healer ve Haste/Crit eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Anara Chillwind', sublabel: 'Saat Yönü Kenar · ~1:03 Ortaya', x: 34, y: 34, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 20, y: 26, r: 7, tone: 'frost', label: 'Lunar Mark Kenar', dashed: true },
      { kind: 'circle', x: 50, y: 50, r: 10, tone: 'arcane', label: '1:03 Cascade (Umbral Taraf)', dashed: true },
      { kind: 'circle', x: 78, y: 32, r: 7, tone: 'arcane', label: 'Umbral Black Hole Çizgisi', dashed: true },
    ],
    arrows: [
      { fromX: 38, fromY: 32, toX: 60, toY: 28, tone: 'neon', label: 'Starfall Saat Yönü' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Kenar Tank (Fire Dışa)', x: 30, y: 28 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Fire Swap Tank', x: 38, y: 31 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka + Saat Yönü', x: 32, y: 41 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka + Saat Yönü', x: 37, y: 41 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Fire <=4sn & Kenar Mark', x: 42, y: 48 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Singularity & Raid Heal', x: 48, y: 52 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Tank Heal & Umbral Dispel', x: 36, y: 52 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Mark → Kenara Koş', x: 24, y: 48 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Mark → Kenara Koş', x: 46, y: 60 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Black Hole Çizgisi', x: 60, y: 54 },
    ],
  },
  {
    id: 'hyjal-minderel',
    order: 9,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Elder Minderel',
    subtitle: '3. Bölge (Southern Peaks) · 9. Boss · Ala’ro %100 Heal Fazı & Buz Kırağı',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Southern Peaks Buz Göleti & Buz Adaları',
    difficulty: 'Çok Zor',
    damageSchools: ['Arcane', 'Nature', 'Frost'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Elixir of Poison Resistance'],
    quickMeta: [
      { label: 'Faz 1 Hedef', value: 'Sylandris → Aelandra (%50 Lunar Rage Swap) + Ala’ro %100 Heal' },
      { label: 'Buz Adaları', value: '0:24 Sentinels (Doğu) · 0:37 Talons (KB/KD Ada) · 1:07 Claw (Kite!)' },
      { label: 'Faz 2 (Minderel)', value: 'Crystallize (+%25 Fire Dmg!) · Faerie Fire Swap · 3lü Prismatic' },
      { label: 'Temizlik', value: 'Bloom (Poison) · Enfeeble (Curse 10sn=~3.7k!) · Wither (%30 Slow)' },
    ],
    wipeCondition:
      'Faz 1’de Druid of the Claw’ın (1:07 Berserk) tanka değmesi, Lunar Rage %50’de Aelandra’ya geçiş yapılmaması veya Faz 2’de Enfeeble lanetinin 10 saniyede decurse edilmeyip ~3.700 vurmasıdır.',
    summary:
      'Faz 1’de önce Sylandris, %50 Lunar Rage (5sn cast -> AoE) gelince Aelandra kesilirken healerlar güneydeki Ala’ro’yu %100 HP’ye doldurur. 2 tank ikiliyi biraz ayrık tutar; Glaivelere karşı yayılınır ve 3sn Lucent Beam (~900 + ~1.600) dışına çıkılır. 0:24 doğudan Sentineller (MT cleave’e toplar), 0:37 KB/KD buz adalarında 2 Druid of the Talon (ranged veya Water Walking melee keser) ve 1:07 tanka 2 atan Druid of the Claw (Hunter slow/kite!) çıkar. Ala’ro %100 olunca Elder Minderel iner: Crystallize (+%25 Fire dmg!), Cyclone sidestep, Faerie Fire swap ve 47sn’de Prismatic Affliction (Poison/Curse/Magic) temizlenir.',
    abilitiesIntro:
      'Faz 1 Add Yönetimi + Ala’ro İyileştirme ve Faz 2 Elder Minderel Yetenekleri:',
    mapPin: { x: 75, y: 82 },
    arenaImage: '/images/raids/hyjal-summit/boss-minderel.svg?v=2',
    arenaLegend: 'Faz 1: Sylandris → Aelandra (%50 Swap) & Ala’ro %100 Heal · KB/KD Adalarda Talons · Faz 2: Crystallize Fire Burn & Enfeeble Decurse',
    abilities: [
      {
        name: 'Sylandris / Aelandra & Lunar Rage (Faz 1)',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Lucent Beam 3sn · Lunar Rage %50 HP (5sn Cast)',
        damageNote: 'Beam ~900 + ~1.600 · Ala’ro %100’e İyileşince P2',
        telegraph: 'Glaive sekmesi + yerde 3sn ışık sütunu + %50’de Lunar Rage parlaması',
        dispellable: 'none',
        description:
          '2 boss biraz ayrık tutulur; ranged/healer 15–20 yard kuzeyde yayılır. Önce Sylandris vurulur; %50’de Lunar Rage (5sn AoE) başlayınca Aelandra’ya dönülür.',
        counter:
          'Healerlar bu sırada güneydeki Ala’ro’yu %100 cana ulaştırır. Lucent Beam alanından 3sn dolmadan çıkılır.',
      },
      {
        name: 'Sentinels (0:24) · Talons (0:37) · Claw (1:07)',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Sentinels 0:24 Doğu · Talons 0:37 (30sn) KB/KD · Claw 1:07 (60sn)',
        damageNote: 'Claw Berserk = Tanka 2 Vuruş!',
        telegraph: 'Doğudan gelen Sentineller, KB/KD buz adalarında Talonlar ve dev Claw ayısı',
        dispellable: 'none',
        description:
          '0:24 Sentineller doğudan gelir (MT boss üstünde cleave’ler). 0:37’de KB/KD buz adalarında 2 Druid of the Talon belirir. 1:07’de inen Druid of the Claw tanklara 2 vuruşta tek atar.',
        counter:
          'Ranged (veya Water Walking melee) adalardaki Talonları hemen keser. Claw çıktığında asla tanklanmaz — Hunter Frost Trap/Concussive Shot ile yavaşlatıp kite’lar!',
      },
      {
        name: 'Crystallize, Cyclone & Faerie Fire (Faz 2)',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Crystallize Giriş & 45sn · Faerie Fire 25sn Swap',
        damageNote: '10sn Donma + +%25 Fire Hasarı Alır!',
        telegraph: 'Ala’ro %100’de Minderel donar ve etrafa Cyclone fırtınaları çıkar',
        dispellable: 'none',
        description:
          'Faz 2 başında ve her 45 saniyede Minderel 10 saniyeliğine Crystallize olur ve +%25 fazla Fire hasarı alır! Cyclone 6sn stun atar; Faerie Fire 25sn zırh kırar.',
        counter:
          'Crystallize boyunca tüm DPS (özellikle Fire büyüleri) burn basar. Tanklar her Faerie Fire’da swap yapar; herkes Cyclone’dan yan adım atar.',
      },
      {
        name: 'Prismatic Affliction & Moonfire (Faz 2)',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Her 47sn · Bloom (Poison) · Enfeeble (Curse) · Wither (Slow)',
        damageNote: 'Enfeeble 10sn Sonra ~3.700! · Moonfire 7 Hedef 12sn',
        telegraph: '4–5’er kişide farklı renkte Poison, Curse ve Magic simgeleri',
        dispellable: 'curse',
        description:
          'Her 47 saniyede 4–5 kişiye üçlü affliksyon gelir: Bloom (Poison), Enfeeble (10sn içinde silinmezse ~3.700 Curse) ve Wither (%30 Magic slow). Ayrıca 7 hedefe 12sn Moonfire atar.',
        counter:
          'Birinci öncelik Enfeeble Curse temizliğidir; ardından Poison ve Magic Wither temizlenir.',
      },
    ],
    fightLoop: {
      title: 'Ala’ro %100 İyileştirme → Minderel Faz 2',
      subtitle: 'Add dalgalarını boğulmadan eritip Ala’ro dolduğunda Crystallize pencerelerini yakalayın.',
      steps: [
        {
          step: 1,
          title: 'Faz 1 · Sylandris → Aelandra & Ala’ro Heal',
          detail: 'Sylandris %50 Lunar Rage’de Aelandra’ya dön; güneydeki Ala’ro %100’e iyileştirilene kadar Sentinels/Talons/Claw (kite!) yönet.',
          badge: 'Faz 1',
        },
        {
          step: 2,
          title: 'Buz Adaları (0:37 Talons) & 1:07 Claw Kite',
          detail: 'Ranged veya Water Walking melee KB/KD adalarındaki Talonları keser; Claw’ı tank yerine Hunter slow ile kite’lar.',
          badge: 'Add Kontrol',
        },
        {
          step: 3,
          title: 'Faz 2 · Minderel Crystallize Burn & Prismatic',
          detail: 'Giriş & 45sn Crystallize (+%25 Fire dmg) anında burst aç; Faerie Fire swap at, Cyclone kaç, Enfeeble Curse ilk temizle!',
          badge: 'Faz 2',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Faz 1: 2 tank Sylandris ve Aelandra’yı biraz ayrık tutar; MT doğudan gelen Sentinelleri cleave’e çeker. 1:07 Claw’ı ASLA tanklamayın (2-shot)!',
        'Faz 2: Her Faerie Fire (25sn armor debuff) sonrası Minderel’de taunt-swap yapın ve Cyclone’dan kenara çekilin.',
      ],
      healer: [
        'Faz 1’de 15–20 yard kuzeyde yayılı durup güneydeki Ala’ro’yu %100 HP’ye doldurun (Faz 2’yi başlatan koşul budur!).',
        'Faz 2’de her 47sn Prismatic Affliction içinde EN ÖNCE Enfeeble Curse (10sn=~3.700) silin, sonra Bloom (Poison) ve Wither (Magic) + 7x Moonfire’ı kapatın.',
      ],
      melee: [
        'Faz 1: Sylandris %50 Lunar Rage casti başlatınca Aelandra’ya geçin; Water Walking varsa KB/KD buz adalarındaki Talonlara destek olun.',
        'Faz 2: Cyclone hortumundan yan adım atın; Crystallize (+%25 Fire dmg) 10sn boyunca tam hasar verin.',
      ],
      ranged: [
        'Kuzeyde Glaive sekmemesi için yayılıp Lucent Beam’den çıkın; 0:37’deki KB/KD Talonlarını ve 1:07 Claw kite’ını (Hunter) önceliklendirin.',
        'Faz 2’de Mage/Druid Enfeeble decurse yaparken Fire büyüleri Crystallize pencerelerini tam değerlendirir.',
      ],
    },
    faq: [
      {
        question: 'Druid of the Claw (1:07) neden tanklanmıyor?',
        answer:
          'Claw, Berserk halinde tanklara 2 vuruşta tek atar. Tank üstüne çekmek yerine bir Hunter (veya Frost destekli ranged) yavaşlatma etkileriyle buz göleti çevresinde kite’lamalıdır.',
      },
      {
        question: 'Crystallize sırasında Fire neden özellikle güçlü?',
        answer:
          'Crystallize 10 saniye boyunca Minderel’i dondurur ve aldığı Fire hasarını %25 artırır (girişte ve her 45 saniyede bir). Fire Mage ve Fire tabanlı hasarlar bu pencerede zirve yapar.',
      },
    ],
    notableLoot: {
      summary: 'Southern Peaks 2. boss: Healing, Arcane/Frost & Nature direnci dropları.',
      items: [
        {
          name: 'Minderel Crystal Epics',
          slot: '20-Man Boss Loot',
          stats: 'Healer, Caster ve Hybrid eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Minderel / İkili', sublabel: 'Faz 1 İkili + Ala’ro · Faz 2 +25% Fire', x: 50, y: 48, tone: 'boss' },
      { label: 'KB Talon Adası', sublabel: '0:37 & 30sn (Water Walk/Ranged)', x: 24, y: 24, tone: 'add' },
      { label: 'KD Talon Adası', sublabel: '0:37 & 30sn', x: 76, y: 24, tone: 'add' },
      { label: 'Ala’ro (Güney)', sublabel: '%100’e İyileştir → P2', x: 50, y: 78, tone: 'object' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 48, r: 9, tone: 'frost', label: 'Crystallize (+%25 Fire Dmg)', dashed: true },
    ],
    arrows: [
      { fromX: 74, fromY: 50, toX: 54, toY: 48, tone: 'gold', label: '0:24 Sentinels (Doğu)' },
      { fromX: 30, fromY: 64, toX: 70, toY: 64, tone: 'neon', label: '1:07 Claw (Hunter Kite!)' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Sylandris / Sentinels / Faerie', x: 46, y: 44 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Aelandra / Faerie Swap', x: 54, y: 44 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'İkili → Minderel', x: 47, y: 53 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Water Walk Talon / Minderel', x: 53, y: 53 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Güney Ala’ro %100 Heal', x: 43, y: 66 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Ala’ro + Enfeeble Decurse', x: 50, y: 68 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Tank Heal + Poison', x: 57, y: 66 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: '15–20yd Kuzey · KB Talon', x: 35, y: 31 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: '15–20yd Kuzey · Claw Kite', x: 50, y: 28 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: '15–20yd Kuzey · KD Talon', x: 65, y: 31 },
    ],
  },
  {
    id: 'hyjal-stillwind',
    order: 10,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Tracker Stillwind',
    subtitle: '3. Bölge (Southern Peaks) · 10. Boss · 46sn Fire / Frost & 4:30 Enrage',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Southern Peaks Uçurum Kenarı',
    difficulty: 'Zor',
    damageSchools: ['Fire', 'Frost', 'Physical'],
    recommendedPotions: ['Greater Fire Protection Potion', 'Greater Frost Protection Potion', 'Haste / Mongoose Potion'],
    quickMeta: [
      { label: 'Tank', value: '2 Tank · Frost Fazında Pierce Armor (~23sn) veya 2x Chilling Swap' },
      { label: 'Zamanlama', value: '46sn Fire/Frost: 0:00 F → 0:46 Fr → 1:32 F → 2:18 Fr → 3:04 F' },
      { label: 'Hard Enrage', value: '~4:30 Berserk (%15 Enrage) — Temiz DPS Race!' },
      { label: 'Rüzgar Kuralı', value: 'Howling Wind (1:00 / 1:29): Rüzgara Yürü + Orta Frost Tuzak!' },
    ],
    wipeCondition:
      '1:00 ve 1:29’daki Howling Wind’in ikinci ağır itmesinde (~+7sn) raid’i buz uçurumundan aşağı fırlatması, Pierce Armor sonrası tank swap yapılmaması veya ~4:30 Berserk süresine kadar bossun düşmemesidir.',
    summary:
      'Southern Peaks uçurum kenarında ~4:30 hard enrage’li (~%15) sıkı bir DPS yarışıdır! Her 46 saniyede Fire ve Frost yarıları değişir: 0:00 Fire → 0:46 Frost → 1:32 Fire → 2:18 Frost → 3:04 Fire. Melee arkada, healerlar ortada, ranged 12–18 yard güneydoğuda konumlanır. Fire fazında melee Burning Blade 5yd alanından kaçınır ve Multi-Shot konisinden (4sn ~850/sn) yana kayılır. Frost fazında tanklar Pierce Armor’da swap yapar; Freezing Arrow’da 3sn kurulma sırasında uzaklaşılıp ortadaki bir frost tuzağı bilinçli tetiklenir ve 1:00 / 1:29 Howling Wind rüzgarında buz yamasına girilip rüzgara doğru yürünür.',
    abilitiesIntro:
      'Tracker Stillwind’in 46 saniyelik Fire & Frost rotasyonu:',
    mapPin: { x: 84, y: 64 },
    arenaImage: '/images/raids/hyjal-summit/boss-stillwind.svg?v=2',
    arenaLegend: '46sn Fire ↔ Frost Döngüsü (~4:30 Enrage) · Multi-Shot Yan Adım · Howling Wind = Rüzgara Yürü & Frost Yama Tut!',
    abilities: [
      {
        name: 'Burning Blade, Serrated Barb & Multi-Shot (Fire · 0:00)',
        school: 'Fire',
        severity: 'high',
        castInfo: '0:00 · 1:32 · 3:04 (46sn) · Multi-Shot 0:11 & 0:32',
        damageNote: 'Burning ~3.000 (5yd Tank) · Barb ~2.100 + ~840/3sn (15sn) · Multi ~850/sn (4sn)',
        telegraph: 'Kırmızı alevli ok yağmuru ve tank çevresi 5yd patlama',
        dispellable: 'none',
        description:
          'Fire yarılarında Burning Blade tank çevresindeki 5 yarda ~3.000 vurur; Serrated Barb 5 oyuncuya ~2.100 + 15sn kanama açar; Multi-Shot her Fire fazında 2 kez 4 saniyelik ~850/sn koni tarar.',
        counter:
          'Melee tanktan 5+ yard geride boss arkasında durur; Multi-Shot başladığı an yana doğru adım atılır.',
      },
      {
        name: 'Chilling Blade & Pierce Armor (Frost · 0:46)',
        school: 'Frost',
        severity: 'critical',
        castInfo: '0:46 & 2:18 (46sn) · Pierce ~1:02 (+23sn)',
        damageNote: 'Chilling Stack + Pierce Zırh Kırma → Tank Swap',
        telegraph: 'Buz kılıcı stackleri ve 1:02’de tank zırhının kırılması',
        dispellable: 'none',
        description:
          'Frost yarılarında Chilling Blade aktif tankta birikir ve ~1:02 (+23sn) civarında Pierce Armor vurur.',
        counter:
          'Tanklar her Pierce Armor geldiğinde (veya 2 Chilling Blade stackte) temiz taunt-swap yapar.',
      },
      {
        name: 'Freezing Arrow & Howling Wind (Frost · 0:55 / 1:00 / 1:29)',
        school: 'Frost',
        severity: 'critical',
        castInfo: 'Arrow 0:55 & ~17sn (3sn Kurulma) · Wind 1:00 & 1:29 (K/D/B)',
        damageNote: '6sn Donma · +7sn Ağır Fırtına Uçurumdan Atar!',
        telegraph: 'Yerde 3sn sonra aktifleşen frost tuzağı ve K/D/B yönünden esen rüzgar',
        dispellable: 'none',
        description:
          'Freezing Arrow 3 saniye sonra 6 saniyelik donma tuzağına döner ve yerde kaygan/tutunmalı buz yaması bırakır. 1:00 ve 1:29’daki Howling Wind (Kuzey, Doğu veya Batıdan) hafif itmeyle başlar, 7 saniye sonra herkesi uçurumdan fırlatacak kadar sert eser!',
        counter:
          'Görevli bir oyuncu en ortadaki tuzağı bilinçli patlatıp güvenli buz yaması açar; tüm ekip ilk rüzgarda rüzgara doğru yürüyerek 7sn ağır fırlatmada o buz yamasının içinde sabit kalır!',
      },
      {
        name: '4:30 Berserk (DPS Yarışı)',
        school: 'Physical',
        severity: 'critical',
        castInfo: '~4:30 Hard Enrage (~%15 HP)',
        damageNote: 'Anında Wipe Tek Atışı',
        telegraph: '3:04 son Fire fazı sonrası kritik bitiriş penceresi',
        dispellable: 'none',
        description:
          'Yaklaşık 4 dakika 30 saniyede (%15 Enrage eşiğinde) Stillwind çıldırıp raid’i düşürür.',
        counter:
          'DPS hiç kayıp vermeden uçurum rüzgarını atlatır, Bloodlust/Heroism ve iksir rotasyonunu tam uygular.',
      },
    ],
    fightLoop: {
      title: '46sn Fire ↔ Frost & Rüzgar Hayatta Kalma',
      subtitle: '0:00 Fire → 0:46 Frost → 1:32 Fire → 2:18 Frost → 3:04 Fire → <4:30 Kill!',
      steps: [
        {
          step: 1,
          title: 'Fire Fazı (0:00 · 1:32 · 3:04) · 5yd Tank & Multi-Shot',
          detail: 'Melee tanktan 5yd uzak arka açıda vurur; 0:11 & 0:32 Multi-Shot konisinden yana kaçılır. Serrated Barblar iyileştirilir.',
          badge: '46sn Fire',
        },
        {
          step: 2,
          title: 'Frost Fazı (0:46 · 2:18) · Swap & Orta Tuzak Tetikle',
          detail: 'Pierce Armor (~1:02/+23sn) veya 2x Chilling’de tank swap yap. Görevli oyuncu orta Freezing Arrow tuzağını patlatıp yama açar.',
          badge: '46sn Frost',
        },
        {
          step: 3,
          title: 'Howling Wind (1:00 & 1:29) · Rüzgara Yürü',
          detail: 'Rüzgar K/D/B’den hangisindense içine doğru yürü ve +7sn sert fırlatmada buz yamasında kal; ~4:30’dan önce bossu bitir!',
          badge: 'Uçurum Savunması',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Fire’da (0:00, 1:32, 3:04) melee’yi yakmamak için Burning Blade 5yd çevresini boş tutun; Frost’ta (0:46, 2:18) Pierce Armor veya 2 Chilling stackte taunt-swap yapın.',
        'Howling Wind (1:00 & 1:29) sırasında uçurum kenarına dikkat edip rüzgara doğru yürüyün ve orta frost yamasında tutunun.',
      ],
      healer: [
        'Orta alanda kalın; Fire’da 5 kişiye binen Serrated Barb (~2.100 + ~840/3sn) kanamalarını ve Multi-Shot sıyrıklarını kapatın.',
        'Howling Wind boyunca anlık HoT/kalkanları rüzgar yürüyüşü sırasında atın; herkesin ~4:30 DPS yarışında ayakta kalmasını sağlayın.',
      ],
      melee: [
        'Tankın 5yd Burning Blade alanına girmeden arkada vurun; Multi-Shot (0:11, 0:32) başladığı an yana kayın. Howling Wind’de rüzgara yürüyüp buz yamasına girin.',
      ],
      ranged: [
        '12–18 yard güneydoğuda konumlanın. Freezing Arrow 3sn kurulmadan önce içinden çıkın; atanmış oyuncu orta tuzağı tetiklesin ki fırtınada buz yamanız hazır olsun!',
      ],
    },
    faq: [
      {
        question: 'Freezing Arrow tuzağını neden bilinçli olarak bir kişi tetikliyor?',
        answer:
          'Howling Wind’in ikinci fırlatması (+7sn) normal zemindeki oyuncuları uçurumdan aşağı atar. Freezing Arrow tetiklendikten sonra yerde kalan frost yaması üzerinde duranlar rüzgara direnebilir.',
      },
    ],
    notableLoot: {
      summary: 'Southern Peaks final bossu: Hunter / Physical & Frost/Fire DPS dropları.',
      items: [
        {
          name: 'Stillwind Hunter / Ranged Epics',
          slot: '20-Man Wing End Loot',
          stats: 'Physical DPS, Crit & Attack Power eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Tracker Stillwind', sublabel: '46sn Fire/Frost · ~4:30 Berserk', x: 46, y: 42, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 7.5, tone: 'frost', label: 'Orta Frost Yaması (Rüzgar Tutun)', dashed: true },
      { kind: 'cone', x: 46, y: 42, angleDeg: 135, spreadDeg: 55, length: 24, tone: 'danger', label: 'Multi-Shot (4sn Yan Adım)' },
    ],
    arrows: [
      { fromX: 54, fromY: 54, toX: 44, toY: 36, tone: 'neon', label: 'Howling Wind → Rüzgara Doğru Yürü!' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (5yd Boşluk)', x: 42, y: 36 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Pierce / 2x Chilling Swap', x: 49, y: 35 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS (Multi-Shot Dikkat)', x: 46, y: 49 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS + Tuzak Yaması', x: 51, y: 48 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Orta · Serrated Barb Heal', x: 54, y: 55 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Orta · Tank & Raid Heal', x: 58, y: 57 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Orta · Raid HoT', x: 50, y: 58 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: '12–18yd GD + Tuzak Tetik', x: 60, y: 63 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: '12–18yd GD DPS', x: 65, y: 66 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: '12–18yd GD DPS', x: 57, y: 68 },
    ],
  },
  {
    id: 'hyjal-council-of-thorns',
    order: 11,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Council of Thorns',
    subtitle: '4. Bölge (The Pinnacle) · 11. Boss · 4 Druid Konsey & Sendariel Batı Kite',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle',
    locationLabel: 'The Pinnacle Çift Platform (Batı / Doğu + GD Sütun)',
    difficulty: 'Çok Zor',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Elixir of Poison Resistance'],
    quickMeta: [
      { label: 'Tank', value: '4 Tank · Batı: Sendariel (+2H + Frost/Hunter) · Doğu: Mave + Baelin + Starsong' },
      { label: 'Batı Platform', value: 'Treantları ÖLDÜRME! Frost Trap Altında Sürekli Kite' },
      { label: 'Doğu (~60yd)', value: 'Mave Tranquility 1.5sn KICK! · Starsong GD Sütun LOS!' },
      { label: 'Baelin Ayı', value: '30sn Cat → 30sn Bear (4x Maul = Tank CD) · Roar Stun!' },
    ],
    wipeCondition:
      'Mave’in 1.5 saniyelik Tranquility iyileştirmesinin kaçırılması (~350k tüm konseyi iyileştirir!), Baelin Bear formundaki Empowering Roar veya 4x Maul’un tankı düşürmesi ya da Sendariel Treantlarının kesilip yeni sorunlar çıkarmasıdır.',
    summary:
      'Ortak can havuzlu 4 Druid konseyidir ve 4 tankla iki cephede oynanır: Batı platformda Sendariel (1 tank + 2 healer + 1–2 Hunter/Frost Mage) durur; 0:16 ve ~35sn’de çıkan Force of Nature Treantları ÖLDÜRÜLMEZ, Frost Trap altında platform çevresinde sürekli kite’lanır (Hurricane 0:33 / 49sn alanından çıkılır). ~60 yard doğuda ise ana grup Mave, Baelin ve GD sütun yanındaki Lady Starsong’u keser: Mave’in 1.5sn Tranquility’si (0:21, ~22sn) sıfır hatayla kesilir; Baelin’in 30sn Bear formunda (her 6sn 4x Maul) tank CD basılır; Lady Starsong Starsurge (3sn) atarken tank GD sütun arkasına LOS alır!',
    abilitiesIntro:
      '4 Druid’in iki platforma ayrılmış birebir mekanikleri:',
    mapPin: { x: 63, y: 38 },
    arenaImage: '/images/raids/hyjal-summit/boss-council-of-thorns.svg?v=2',
    arenaLegend: 'Batı: Sendariel + Treant Frost Kite (Öldürme!) · Doğu (60yd): Mave Tranquility KICK! · Baelin Bear CD · Starsong GD Sütun LOS',
    abilities: [
      {
        name: 'Force of Nature & Hurricane (Sendariel · Batı)',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Treants 0:16 & ~35sn · Hurricane 0:33 & 49sn',
        damageNote: 'Treantlar ÖLDÜRÜLMEZ! · Hurricane ~1.050/3sn + %25 Slow',
        telegraph: 'Batı platforma inen Treant dalgaları ve dönen doğa fırtınası',
        dispellable: 'none',
        description:
          'Sendariel batı platformda 1 tank + 2 healer + 1–2 Hunter/Frost Mage ile tutulur. Her ~35sn’de Treant doğurur; Hurricane ise ~1.050/3sn vurup %25 yavaşlatır.',
        counter:
          'Hunter ve Frost Mage doğan Treantları Frost Trap/Blizzard altında platform çevresinde sürekli kite’lar — Treantları KESMEYİN! Hurricane çıktığında dışına yürün.',
      },
      {
        name: 'Tranquility (Mave · Doğu)',
        school: 'Nature',
        severity: 'critical',
        castInfo: '0:21 & Her ~22sn · 1.5sn Cast',
        damageNote: 'Kaçarsa ~350.000 Healing (Tüm Konsey!)',
        telegraph: 'Mave’de 1.5 saniyelik çok hızlı Tranquility casti',
        dispellable: 'none',
        description:
          '0:21’de ve ardından her ~22 saniyede 1.5 saniyelik Tranquility cast eder; kesilmezse 4 bossun ortak canını ~350k birden doldurur.',
        counter:
          'Doğu grubundaki Warrior, Rogue, Shaman ve Mage kick sırasını eksiksiz döndürerek 1.5sn castlerin TAMAMINI kesmelidir!',
      },
      {
        name: 'Cat ↔ Bear Form & Empowering Roar (Baelin · Doğu)',
        school: 'Physical',
        severity: 'critical',
        castInfo: '30sn Cat → 30sn Bear (Her 6sn 4x Maul)',
        damageNote: 'Roar = Kalıcı +%5 Boss/Treant Hasarı! · 10sn Stun',
        telegraph: 'Baelin Ayı formuna dönüp kükremeye hazırlanır',
        dispellable: 'none',
        description:
          '30sn Kedi ve 30sn Ayı formu arasında döner. Ayı formunda her 6 saniyede 4x Maul vurur ve Empowering Roar ile tüm boss/Treant hasarını kalıcı +%5 artırır (+10sn stun).',
        counter:
          'Bear formunda tank büyük savunma CD’lerini kullanır; Empowering Roar stunları ve Frenzy temizlikleri (Tranq Shot / Soothe) aksatılmaz.',
      },
      {
        name: 'Starsurge, Moonfire & Mass Insect Swarm (Starsong · GD Sütun)',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Starsurge 3sn Cast · Swarm 0:47 & 47sn (~1.100/3sn)',
        damageNote: 'Moonfire 3yd Mor Halka · Swarm 5 Kişi Poison',
        telegraph: 'GD sütun yanındaki Starsong’da 3sn Starsurge ve 3yd mor çember',
        dispellable: 'magic',
        description:
          'Lady Starsong 3 saniyede ağır Starsurge atar; Moonfire 3 yardlık mor patlama halkası bırakır; 0:47 ve her 47sn’de 5 oyuncuya Mass Insect Swarm (~1.100/3sn Poison) vurur.',
        counter:
          'Starsong’u tutan tank GD sütunun hemen yanında durur ve Starsurge (3sn) başlarken SÜTUN ARKASINA adım atarak LOS bozar! Moonfire dispellenip 3yd mor halkadan çıkılır, Swarm poisonları silinir.',
      },
    ],
    fightLoop: {
      title: 'Batı Platform Kite + Doğu 3’lü Konsey Kontrolü',
      subtitle: 'Batıda kite ekibini, doğuda kick + tank CD + sütun LOS’unu ayırarak ortak canı eritin.',
      steps: [
        {
          step: 1,
          title: '2 Cephe Kurulumu (~60yd Aralık)',
          detail: 'Batı Platform: 1 Tank + 2 Heal + 1–2 Hunter/Frost Mage (Sendariel). Doğu: 3 Tank + Raid kalanı (Mave, Baelin, Starsong).',
          badge: '4 Tank Dağılım',
        },
        {
          step: 2,
          title: 'Batı: Treant Kite · Doğu: Tranquility 1.5sn Kick!',
          detail: 'Batıda 0:16 / 35sn Treantlar Frost Trap ile kesintisiz kite’lanır (öldürülmez!). Doğuda 0:21 / 22sn Mave Tranquility kesin kesilir.',
          badge: 'Kritik Görevler',
        },
        {
          step: 3,
          title: 'Baelin Ayı CD & Starsong GD Sütun LOS',
          detail: 'Baelin Ayı formunda tank CD basılır; Starsong 3sn Starsurge açarken tank GD sütunun arkasına geçer. Poison + Moonfire hızla silinir.',
          badge: 'Ortak Can İner',
        },
      ],
    },
    roleDirectives: {
      tank: [
        '4 Tank şarttır: T1 Batı’da Sendariel’i (Hurricane’den çıkararak) tutar; T2 doğuda Mave’i, T3 Baelin’i (30sn Ayı formunda 4x Maul için büyük CD!), T4 ise GD sütun yanındaki Lady Starsong’u tutar (3sn Starsurge’de sütun arkasına LOS!).',
      ],
      healer: [
        '2 Healer Batı platformda Sendariel tankını + kite ekibini ayakta tutar. Doğudaki healerlar Baelin Ayı tankını ağır destekler, Moonfire (Magic) + 3yd mor çember dışına çıkar ve 0:47/47sn Mass Insect Swarm (Poison) temizler.',
      ],
      melee: [
        'Tümü Doğu cephede kalır: Mave’in 1.5sn Tranquility (0:21, ~22sn) castini sıfır kaçırmayla kesin! Moonfire mor çemberlerinde ayaklarınıza bakın.',
      ],
      ranged: [
        'Atanan 1–2 Hunter/Frost Mage Batı platformda Frost Trap/Blizzard kurup Sendariel Treantlarını öldürmeden sürekli kite’lar. Doğudaki ranged hem Mave/Baelin cleave yapar hem Swarm poisonları temizler.',
      ],
    },
    faq: [
      {
        question: 'Batıdaki Sendariel Treantlarını neden öldürmüyoruz?',
        answer:
          '35 saniyede bir doğan Treantlara DPS harcamak ana konsey hasarını böler; Frost Trap ve yavaşlatmalarla platform çevresinde kolayca kite’lanabilirler.',
      },
      {
        question: 'Lady Starsong’un Starsurge vuruşundan nasıl kaçılır?',
        answer:
          'Starsong mutlaka güneydoğu sütunun hemen yanında tanklanır. 3 saniyelik Starsurge castini gördüğü an tank sütunun arkasına geçerek büyünün görüş açısını (LOS) keser.',
      },
    ],
    notableLoot: {
      summary: 'The Pinnacle 1. boss: 4 Druid konsey dropları ve yüksek ilvl Progression eşyaları.',
      items: [
        {
          name: 'Council of Thorns Epics',
          slot: '20-Man Pinnacle Loot',
          stats: 'Hybrid/Druid/Healer/Tank progression parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Sendariel (Batı)', sublabel: '1T + 2H + 1–2 Kite', x: 24, y: 48, tone: 'add' },
      { label: 'Mave & Baelin (Doğu)', sublabel: 'Tranquility Kick + Bear CD', x: 64, y: 44, tone: 'boss' },
      { label: 'Lady Starsong (GD)', sublabel: 'Sütun Arkası Starsurge LOS', x: 74, y: 66, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 24, y: 48, r: 12, tone: 'frost', label: 'Batı Frost Trap Kite (Öldürme!)', dashed: true },
      { kind: 'circle', x: 74, y: 66, r: 7.5, tone: 'arcane', label: 'GD Sütun LOS Alanı', dashed: true },
    ],
    arrows: [
      { fromX: 16, fromY: 48, toX: 32, toY: 38, tone: 'neon', label: 'Treant Sürekli Kite Rotası' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'T1', duty: 'Batı: Sendariel Tank', x: 22, y: 44 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'T2', duty: 'Doğu: Mave + Baelin Tank', x: 62, y: 40 },
      { slotId: 't3', preferredRole: 'TANK', shortLabel: 'T3', duty: 'Doğu GD: Starsong (Sütun LOS)', x: 72, y: 62 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Doğu: Mave Tranquility Kick 1', x: 64, y: 50 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Doğu: Mave Tranquility Kick 2', x: 68, y: 48 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Batı: Sendariel + Kite Heal', x: 28, y: 55 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Doğu: Baelin Bear + Swarm', x: 66, y: 57 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Batı: Treant Kite (Frost/Trap)', x: 26, y: 38 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Doğu: Swarm Poison & DPS', x: 70, y: 38 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Doğu: Moonfire + Cleave', x: 60, y: 58 },
    ],
  },
  {
    id: 'hyjal-nythus',
    order: 12,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'Nythus the Dreambound',
    subtitle: '4. Bölge (The Pinnacle) · 12. Boss · %10 Bitiş & Dreamless Waking 2x Burst',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle',
    locationLabel: 'The Pinnacle Kuzeybatı Rüya Yatağı',
    difficulty: 'Zor',
    damageSchools: ['Nature'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Major Mana Potion', 'Haste / Destruction Potion'],
    quickMeta: [
      { label: 'Tank', value: '2 Tank Güney (~25yd) · Breath of Decay (18sn) Taunt-Swap' },
      { label: 'Yem & Yığın', value: 'Raid Doğu (~20yd) Tek Stack · 1–2 Ranged GD’de >=13yd Tek Yem' },
      { label: 'Köklenme', value: '0:30 & 51sn Crushing Brambles (25sn Ölüm!) · Stack’te Cleavelenip Kır' },
      { label: 'Bitiş Fazı', value: '~0:51 Unstable Dream (Mana Doldur) → ~1:26 2x Hasar → %10 HP Zafer!' },
    ],
    wipeCondition:
      'Breath of Decay (+%60 Nature 30sn) sonrası tank swap yapılmaması, GD’deki yem oyuncularının ana gruba 12 yard yaklaşarak Emerald Lightning’i tüm raide sıçratması veya 25 saniye dolmadan Crushing Brambles köklerinin kırılmamasıdır.',
    summary:
      'Nythus kuzeybatıda sabit uyur ve savaş %10 HP’de biter! 2 tank güneyinde (~25yd), raid + healerlar doğusunda (~20yd) TEK YIĞIN halinde durur; 1–2 ranged ise en uzak güneydoğuda (>=13yd yalnız) Emerald Lightning yemi olur. Her 18 saniyelik Breath of Decay (~3.700 + +%60 Nature) sonrası tank swap yapılır. 0:30 ve her 51 saniyede 5 kişiye gelen Crushing Brambles (~1.600/1.5sn, 25sn sonunda öldürür!) raid yığınında hızla cleave’lenir, uzak yeminkini ranged kırar. ~0:51’de 30sn Unstable Dream (+%15 haste & dev mana yenileme) ile healerlar mana doldurur; ~1:26’da 10sn Dreamless Waking (stun + 2x hasar) açılınca boss %10’a yakılır!',
    abilitiesIntro:
      'Nythus the Dreambound’un ~1:26 Dreamless Waking bitirişli 5 mekaniği:',
    mapPin: { x: 73, y: 24 },
    arenaImage: '/images/raids/hyjal-summit/boss-nythus.svg?v=2',
    arenaLegend: 'Nythus KB Sabit · Tanklar Güney · Raid Doğu Tek Stack (Brambles Cleave) · 1–2 Ranged GD >=13yd Yem · ~1:26 2x Hasar → %10 Zafer',
    abilities: [
      {
        name: 'Emerald Lightning & Rootbound Agony',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Lightning ~16sn (2sn Cast · 12yd Sıçrama) · Agony ~140/2sn Pasif',
        damageNote: 'En Uzak Hedefe ~1.500 (12yd Zincir)',
        telegraph: 'En uzaktaki oyuncuya giden 2 saniyelik yeşil şimşek casti',
        dispellable: 'none',
        description:
          'Rootbound Agony tüm raide her 2 saniyede ~140 pasif vurur. Emerald Lightning her ~16 saniyede en uzaktaki oyuncuyu hedefleyip 12 yard içine zincirler.',
        counter:
          'Güneydoğudaki 1–2 atanmış ranged ana doğu yığından en az 13+ yard uzakta (ve birbirinden ayrı) durarak şimşekleri tek başına emer.',
      },
      {
        name: 'Breath of Decay (Tank Swap)',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Her 18sn · 3sn Cast · Ön Koni',
        damageNote: '~3.700 Nature + +%60 Alınan Nature Hasarı (30sn)',
        telegraph: 'Güneydeki tanklara doğru 3 saniyelik nefes casti',
        dispellable: 'none',
        description:
          'Her 18 saniyede aktif tanka ~3.700 vurur ve 30 saniyeliğine aldığı Nature hasarını %60 artırır.',
        counter:
          'İki tank güney açısında durur ve her Breath of Decay sonrasında anında taunt-swap yapar.',
      },
      {
        name: 'Crushing Brambles (25sn Ölüm Kökleri)',
        school: 'Nature',
        severity: 'critical',
        castInfo: '0:30 & Her 51sn · 5 Hedef',
        damageNote: '~1.600 / 1.5sn · 25sn Kırılmazsa Öldürür!',
        telegraph: '5 oyuncuyu saran yüksek hasarlı diken kökleri',
        dispellable: 'none',
        description:
          '0:30 ve ardından her 51 saniyede 5 oyuncuyu kökler (~1.600 / 1.5sn). 25 saniye içinde kırılmazsa kurbanı öldürür!',
        counter:
          'Doğu tarafındaki tek stack sayesinde grubun kökleri anında AoE/cleave ile kırılır; GD’deki yemlerden biri köklenirse ranged hızlıca oraya dönüp kırar.',
      },
      {
        name: 'Unstable Dream (~0:51) & Dreamless Waking (~1:26 · %10 Win)',
        school: 'Nature',
        severity: 'critical',
        castInfo: '~0:51 Dream (30sn) → ~1:26 Waking (10sn Stun + 2x Hasar)',
        damageNote: '+%15 Haste & Dev Mana Regen → 2x Hasarla %10 HP',
        telegraph: '0:51 rüya yenilenmesi ve 1:26’da ejderhanın 10 saniye sersemlemesi',
        dispellable: 'none',
        description:
          '~0:51’de Unstable Dream raide 30sn boyunca +%15 haste, dev mana yenilenmesi (+%15 alınan hasar) verir. ~1:26’da Dreamless Waking ile boss 10sn sersemler ve İKİ KAT HASAR alır; %10 HP’de savaş kazanılır!',
        counter:
          'Healerlar Unstable Dream’de manayı fulleyip ağır hasarı dengeler; 1:26 Dreamless Waking açıldığı an tüm DPS cooldownlarıyla Nythus %10 HP’ye indirilir!',
      },
    ],
    fightLoop: {
      title: 'KB Sabit Ejderha & ~1:26 Çift Hasar Bitirişi (%10 HP)',
      subtitle: 'Doğu tek yığında Brambles’ı cleave’leyin, GD’de 13+ yard şimşek yemini koruyun.',
      steps: [
        {
          step: 1,
          title: 'Üçgen Kurulum & 18sn Breath Swap',
          detail: 'Nythus KB sabit: 2 Tank Güney (~25yd), Raid Doğu (~20yd) tek stack, 1–2 Yem GD’de >=13yd yalnız. Her Breath’te tank swap at.',
          badge: '0:00–0:51',
        },
        {
          step: 2,
          title: '0:30 & 51sn Crushing Brambles (25sn Cleave)',
          detail: 'Raid yığınının kökleri melee/ranged AoE ile saniyesinde kırılır; GD yemi köklenirse ranged hızlıca kırar.',
          badge: 'Kök Kırımı',
        },
        {
          step: 3,
          title: '~0:51 Mana Doldur → ~1:26 2x Hasar (%10 Zafer)',
          detail: 'Unstable Dream’de (+%15 haste/mana regen) healerlar dolar; ~1:26 Dreamless Waking’de boss 2x hasar alırken %10’a yakılır!',
          badge: '%10 Bitiş',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Nythus’un güneyinde (~25yd) durup yüzünü raid’den ayrı tutun; her 18 saniyelik Breath of Decay (~3.700 + +%60 Nature) casti sonrası mutlaka swap yapın.',
      ],
      healer: [
        'Doğudaki tek stack içinde durun; Rootbound Agony ve Crushing Brambles alanlarını toparlayın. GD’deki >=13yd şimşek yem(ler)ini menzil içinde iyileştirin.',
        '~0:51 Unstable Dream’de (+%15 dmg taken) mananızı tamamen doldurup grubu ~1:26 Dreamless Waking sprintine hazırlayın.',
      ],
      melee: [
        'Doğudaki tek yığında durup bossu dövün; 0:30 ve 51sn’de inen Crushing Brambles köklerini cleave ile anında kırın. ~1:26’da 2x hasarla %10’a bitirin!',
      ],
      ranged: [
        'Ana grup doğuda tek yığında durup GD’deki >=13yd şimşek yemi köklenirse derhal kırar. Atanmış 1–2 ranged GD köşesinde grubun 13+ yard uzağında tek başına Emerald Lightning yemi olur.',
      ],
    },
    faq: [
      {
        question: 'Güneydoğudaki şimşek yemi neden mutlaka >=13 yard ayrı durmalı?',
        answer:
          'Emerald Lightning en uzaktaki oyuncuya vurur ve 12 yard yakınındaki herkese ~1.500 zincirler. Yem 13+ yard uzakta ve tek durursa zincir sadece kendini etkiler.',
      },
      {
        question: 'Boss %0’a kadar mı kesiliyor?',
        answer:
          'Hayır! Nythus the Dreambound %10 HP’ye indirildiğinde karşılaşma temiz şekilde kazanılır; özellikle ~1:26’daki 10 saniyelik 2x hasar penceresi (%10 hedefi) bunun için ana fırsattır.',
      },
    ],
    notableLoot: {
      summary: 'The Pinnacle yarı finali: Yeşil Ejderha temalı Chase & Nature/Healing eşyaları.',
      items: [
        {
          name: 'Dreambound Emerald Epics',
          slot: '20-Man Pinnacle Loot',
          stats: 'High-end Caster, Healer & Tank dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Nythus (KB Sabit)', sublabel: '18sn Breath Swap · %10 HP Bitiş', x: 25, y: 25, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 36, r: 9.5, tone: 'safe', label: 'Doğu Tek Stack (Brambles Cleave)', dashed: true },
      { kind: 'circle', x: 76, y: 66, r: 7, tone: 'frost', label: 'GD Yem (>=13yd · Şimşek)', dashed: true },
    ],
    arrows: [
      { fromX: 29, fromY: 29, toX: 74, toY: 64, tone: 'neon', label: 'Emerald Lightning → Uzak Yem' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Güney Tank (18sn Swap)', x: 22, y: 42 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Güney Swap Tank', x: 30, y: 42 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Doğu Stack (Brambles Cleave)', x: 46, y: 34 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Doğu Stack (Brambles Cleave)', x: 48, y: 39 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Doğu Stack · Tank & Yem Heal', x: 53, y: 34 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Doğu Stack · Brambles Heal', x: 55, y: 39 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Doğu Stack · Dream Mana', x: 51, y: 42 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Doğu Stack (Yem Kök Kır)', x: 46, y: 43 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Doğu Stack + Waking Burn', x: 56, y: 32 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'GD Yem (>=13yd Yalnız)', x: 76, y: 66 },
    ],
  },
  {
    id: 'hyjal-wild-king',
    order: 13,
    published: true,
    updatedDate: '18 Ara 2026 · 3D Video Referans Uyumlu',
    name: 'The Wild King',
    subtitle: '4. Bölge (The Pinnacle) · Final Boss · 3 Rastgele Form + %85/%65/%44 Fazlar',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle',
    locationLabel: 'The Pinnacle Girdap Merkezi',
    difficulty: 'Final',
    damageSchools: ['Nature', 'Physical', 'Shadow'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Goblin Sapper Charge', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Tank', value: '2 Tank Merkez · Cosmic Wrath (Grounding!) · Raven Dire Laceration Swap' },
      { label: '3 Rastgele Form (~40sn)', value: 'Spider (10yd + Koza) · Thunder Lizard (Spread + Slam) · Dread Raven (Swap + Fear)' },
      { label: 'HP Eşikleri', value: '%85 Dreamfall · %65 Wild Spirits (~14k Kite + Cleave!) · %44 Wild Form!' },
      { label: 'Final (%44)', value: '15sn Dönüşüm + Assimilation (~1.700 + Boss Heal!) + Tüm Mekanikler' },
    ],
    wipeCondition:
      '%65 altında doğan Wild Spiritslerin hedeflediği oyuncuya değip ~3.400 patlatması, Tank grubunda Grounding Totem dönmeyip ~6.400 Cosmic Wrath yenmesi, Dread Raven Dire Laceration (-%50 heal) swapı kaçması veya %44 Wild Form’da Assimilation havuzlarının bossa heal atmasıdır.',
    summary:
      'Hyjal Summit final karşılaşmasında boss kuzey girdabından merkeze çekilir (MT kuzeyde, raid güneyde). Formlar arasında tank grubundaki Grounding Totem ~6.400 Cosmic Wrath’ı yutar. Her ~40 saniyede 30 saniyelik rastgele bir form gelir: Spider (10yd toplan, 2x Poison Malignancy temizle, 5x 11k HP kozayı — özellikle %65 sonrası Sapper ile — kır), Thunder Lizard (22yd/5yd yayıl, 3x Chain Lightning’de Grounding döndür, 2x 15yd Savage Slam sıçramasından kaç) ve Dread Raven (Dire Laceration -%50 heal’da anında tank swap, 5x Magic Screech korkusunu dispel/Tremor ile aç). %85’te Dreamfall (~110/2sn), %65’te Wild Spirits (~14k HP, boss içinden kite’layıp cleave ile kes, 10yd patlamadan kaç) ve %44’te 15sn Wild Form açılır.',
    abilitiesIntro:
      'The Wild King’in Form Araları, 3 Rastgele Biçimi ve %85 / %65 / %44 Eşik Mekanikleri:',
    mapPin: { x: 82, y: 18 },
    arenaImage: '/images/raids/hyjal-summit/boss-wild-king.svg?v=2',
    arenaLegend: 'Merkezde Tankla · Grounding Totem! · Spider (10yd+Koza) · Lizard (22yd/5yd Spread) · Raven (Laceration Swap+Fear) · %65 Spirit Boss Üstünde Kite · %44 Wild Form',
    abilities: [
      {
        name: 'Cosmic Wrath & Rastgele Beast Formları (~40sn · 30sn Süre)',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Wrath Form Arası (~6.400 Nature) · Rastgele Spider / Lizard / Raven',
        damageNote: 'Tank Grubunda Grounding Totem · 30sn Süreli Biçimler',
        telegraph: 'Kuzeyden merkeze çekim; form aralarında Grounding gerektiren Cosmic Wrath',
        dispellable: 'none',
        description:
          'Formlar arasında ~6.400 Cosmic Wrath atar. Her ~40 saniyede 30 saniyelik 3 formdan biri rastgele açılır: Spider (Malignancy 2x poison, 5x 11k HP Silken Tomb kozası), Thunder Lizard (3x Chain Lightning, 2x Savage Slam 15yd ~3.350+4sn stun) veya Dread Raven (Dire Laceration -%50 heal 30sn, 5x Screech Magic fear).',
        counter:
          'Spider’da 10yd stack & kozalara Sapper/cleave; Lizard’da ranged 22yd/5yd & melee/OT 10+yd spread + Grounding + Slam çıkış; Raven’da her Laceration’da tank swap + Screech dispel/Tremor!',
      },
      {
        name: '%85 Dreamfall (Kalıcı Raid Baskısı)',
        school: 'Nature',
        severity: 'high',
        castInfo: '%85 HP Eşiği · Savaş Sonuna Kadar',
        damageNote: '~110 / 2sn Tüm Raid (20 Kişi)',
        telegraph: 'Tüm oyuncularda yeşil Dreamfall doğa debuffı',
        dispellable: 'none',
        description:
          '%85 HP’de aktif olur ve karşılaşma bitene kadar 20 oyuncunun tamamına 2 saniyede bir ~110 Nature vurur.',
        counter:
          'Nature Resistance Totem/Aspect açık tutulur; healerlar grup HoT, Dark Rune ve Major Mana Potion döngüsü kurar.',
      },
      {
        name: '%65 Wild Spirits (Boss Üstünden Kite!)',
        school: 'Nature',
        severity: 'critical',
        castInfo: '%65 HP Eşiği · Her 8sn (~14k HP)',
        damageNote: 'Temas Halinde 10yd ~3.400 Patlama',
        telegraph: 'Rastgele oyuncuya kitlenen ruh (~14k HP)',
        dispellable: 'none',
        description:
          '%65 HP’den sonra her 8 saniyede bir ~14k HP’li Wild Spirit doğup rastgele bir oyuncuya kitlenir; yetişirse 10 yarda ~3.400 patlar.',
        counter:
          'Hedeflenen oyuncu ruhu durmadan yürüyerek bossun içinden geçirir (melee cleave yesin!) ve asla temas etmeden yürümeye devam ederken ranged/melee hızlıca eritir.',
      },
      {
        name: '%44 Wild Form & Assimilation Havuzları',
        school: 'Nature',
        severity: 'critical',
        castInfo: '%44 HP (15sn Cast) · Chain 13sn · Laceration/Malignancy 20sn',
        damageNote: 'Assimilation Havuzu 10sn (~1.700 + Bossu İyileştirir!)',
        telegraph: '15 saniyelik nihai dönüşüm ve zemine düşen Assimilation emilim havuzları',
        dispellable: 'poison',
        description:
          '%44’te 15sn cast sonrası Wild Form başlar: Chain Lightning (13sn), Malignancy & Dire Laceration (20sn), Screech, Wild Spirits, Dreamfall ve yeni gelen Assimilation (10sn ~1.700 + bossu iyileştiren havuz) aynı anda devreye girer.',
        counter:
          '15sn cast sırasında hasar zorlanır. Havuzlardan derhal boss ve raid çıkarılır; tanklar her 20sn Laceration’da swap atar, Shamanlar Grounding/Tremor döndürür ve son sprintle boss düşürülür!',
      },
    ],
    fightLoop: {
      title: 'Kuzey Girdaptan Merkeze: Formlar → %85 → %65 Spirits → %44 Wild Form',
      subtitle: 'Grounding Totem, koza kırma, spirit cleave-kite ve %44 havuz temizliği.',
      steps: [
        {
          step: 1,
          title: 'Merkez Açılış & 3 Rastgele Form (~40sn)',
          detail: 'Boss kuzeyden merkeze çekilir (MT kuzey, raid güney). Form arasında Grounding (~6.4k Wrath). Spider=10yd+Koza · Lizard=Spread+Slam Kaç · Raven=Laceration Swap+Fear Dispel.',
          badge: '%100–65',
        },
        {
          step: 2,
          title: '%85 Dreamfall & %65 Wild Spirits (8sn)',
          detail: '%85’te sürekli raid DoT başlar. %65’te her 8sn çıkan 14k Spiriti hedef oyuncu bossun üstünden yürüterek cleave’letir!',
          badge: '%85 / %65',
        },
        {
          step: 3,
          title: '%44 Wild Form (15sn Dönüşüm + Assimilation)',
          detail: 'Tüm form yetenekleri birleşir ve Assimilation havuzları (~1.700 + boss heal) çıkar — havuzdan hemen çek, Grounding & Laceration swapla bitir!',
          badge: '%44 Final',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Kuzey girdabından merkeze çekin (MT kuzeyde, raid güneyde). Tank grubunda Grounding Totem olduğundan emin olun (~6.400 Cosmic Wrath).',
        'Dread Raven formunda ve %44 Wild Form’da (20sn) gelen her Dire Laceration (-%50 heal) sonrası anında swap yapın; Assimilation havuzlarından bossu hemen çıkarın!',
      ],
      healer: [
        '%85 Dreamfall (~110/2sn x 20 kişi) sonrası mana/HoT temposunu kurun; Spider Malignancy (2x poison), Raven Screech (Magic fear) hızla silin.',
        'Thunder Lizard’da 22yd/5yd spread ve 15yd Savage Slam stun + %65 Spirit patlamalarında ani can düşüşlerini kapatın.',
      ],
      melee: [
        'Thunder Lizard formunda OT ile birlikte tanktan 10+ yard uzakta durun (Savage Slam 15yd sıçramasında dışa kaç!).',
        '%65 sonrası goblin Sapper Charge ile 5x 11k Spider kozalarını patlatın ve bossun üstünden kite’lanan Wild Spiritleri anında cleave’leyin.',
      ],
      ranged: [
        'Lizard formunda 22 yard uzakta 5 yard ayrık yayılın (3x Chain Lightning Grounding ile emilir).',
        '%65 Wild Spirit size kitlenirse asla durup değmesine izin vermeyin (~3.400 10yd): Sürekli yürüyerek bossun içinden geçirin ki cleave’lensin!',
      ],
    },
    faq: [
      {
        question: '%65 sonrasında Silken Tomb kozalarını ve Wild Spiritleri en hızlı nasıl çözeriz?',
        answer:
          '5 adet 11k HP’li koza Spider formunda çıktığında yığın içindeki oyuncuların Goblin Sapper Charge kullanması çok etkilidir. Wild Spirits (~14k HP) ise hedef oyuncunun boss içinden yürüyerek cleave aldırması sayesinde saniyeler içinde eritilir.',
      },
      {
        question: '%44 Wild Form’da Assimilation neden en tehlikeli havuzdur?',
        answer:
          '10 saniye boyunca ~1.700 vurmasının yanı sıra bossu da iyileştirir. Tanklar Assimilation indiği an bossu havuzun dışına çekmeli ve raid de üzerinden çıkmış olmalıdır.',
      },
    ],
    notableLoot: {
      summary: 'Hyjal Summit End-Boss: Phase 1 Chase Weapon, Ring, Trinket & Prestige dropları.',
      items: [
        {
          name: 'Wild King Endgame Epics',
          slot: 'Phase 1 End-Boss Loot',
          stats: 'En yüksek Phase 1 silah, trinket ve set-dışı BiS dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'The Wild King', sublabel: 'Merkez · 3 Form · %85/%65/%44', x: 50, y: 46, tone: 'boss' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 46, r: 12, tone: 'danger', label: 'Lizard: 15yd Savage Slam / 10yd Spirit', dashed: true },
      { kind: 'circle', x: 50, y: 16, r: 7, tone: 'arcane', label: 'Kuzey Girdap (Pull Yönü)', dashed: true },
    ],
    arrows: [
      { fromX: 50, fromY: 18, toX: 50, toY: 42, tone: 'gold', label: 'Açılış: Merkez Çekimi' },
      { fromX: 66, fromY: 64, toX: 50, toY: 50, tone: 'emerald', label: '%65 Spirit → Boss İçinden Kite!' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Merkez Kuzey · Grounding', x: 50, y: 36 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Laceration Swap (10+yd Lizard)', x: 38, y: 44 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Güney + Spirit Cleave', x: 46, y: 54 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Güney + Koza Sapper', x: 54, y: 54 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Dreamfall + Malignancy Poison', x: 42, y: 63 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Laceration Tank Heal + Fear', x: 50, y: 65 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Raid HoT + Assimilation', x: 58, y: 63 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: '22yd/5yd Spread · Spirit Kite', x: 30, y: 64 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: '22yd/5yd Spread · Koza Burn', x: 50, y: 74 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: '22yd/5yd Spread · Spirit Kite', x: 70, y: 64 },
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
  teamSizeLabel: '20 Kişi · Tam Kadro Yerleşimi',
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
