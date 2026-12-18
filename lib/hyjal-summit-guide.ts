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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Ancient of Decay',
    subtitle: 'Verdant Labyrinth · Rotting Breath, Breath of Decay & Kenar Mycosis',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Verdant Labyrinth Orta Alan',
    difficulty: 'Orta',
    damageSchools: ['Nature', 'Poison'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Elixir of Poison Resistance', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2–3T / 5H / 12D' },
      { label: 'Hasar Tipi', value: 'Nature & Disease' },
      { label: 'Tank Swap', value: 'Breath of Decay (+%60 Nature)' },
      { label: 'Dispel Kuralı', value: 'Mycosis Sadece Dış Kenarda!' },
      { label: 'Pozisyon', value: 'Oda Çevresinde Kayma' },
    ],
    wipeCondition:
      'Mycosis alan oyuncuyu dış kenara yürümeden grubun içinde dispellemek (kalabalığın tam ortasına hasarlı mantar havuzu bırakır) veya Breath of Decay (+%60 Nature) debuffında tank swap yapmamaktır.',
    summary:
      'Önüne healing kesen Rotting Breath (-%25 iyileştirme) ve +60% Nature aldıran Breath of Decay (3.749 hasar, tank swap şart) atan dev çürümüş ağaç. Mycosis hastalığı alan oyuncular odanın EN DIŞ KENARINA yürür; healerlar ancak kenara ulaşınca sırayla dispel atar.',
    abilitiesIntro:
      'Verdant Labyrinth’in 2. bossu Ancient of Decay için oyun içi büyü adları, hasar verileri ve Türkçe çözümler:',
    mapPin: { x: 24, y: 65 },
    arenaImage: '/images/raids/hyjal-summit/boss-ancient-of-decay.svg',
    arenaLegend: 'Rotting Breath (Ön) YASAK · Mycosis’i 1 temsili dış kenara yürüyünce Dispel’le · Clean rotasyon',
    abilities: [
      {
        name: 'Breath of Decay',
        school: 'Nature',
        severity: 'critical',
        castInfo: '3.0s Cast · Ön Koni + Debuff',
        damageNote: '3.749 Nature + +%60 Nature Hasarı (30s)',
        telegraph: '3 saniyelik uzun nefes casti ve tank üzerinde yeşil çürüme debuffı',
        dispellable: 'none',
        description:
          'Aktif tanka 3.749 Nature vurur ve 30 saniye boyunca aldığı Nature hasarını %60 artırır; ikinci nefesi aynı tankın yemesi tek atabilir.',
        counter:
          'Her Breath of Decay sonrası OT anında taunt alıp tank swap yapar; Rotting Breath ise alınan healingi %25 (30s) kıstığı için kimse boss önüne geçmez.',
      },
      {
        name: 'Rotting Breath',
        school: 'Nature',
        severity: 'critical',
        castInfo: '15yd Ön Koni · 30s Debuff',
        damageNote: '-%25 Alınan İyileştirme (Mortal)',
        telegraph: 'Boss’un 15 yard ön konisinde çürük nefes bulutu',
        dispellable: 'none',
        description:
          'Önündeki 15 yardlık alana vurur ve isabet alanların 30 saniye aldığı iyileştirmeyi %25 düşürür.',
        counter:
          'Tank bossu raid’den uzağa çevirir; hiçbir Melee/Healer bossun 15yd ön açısına girmez.',
      },
      {
        name: 'Mycosis',
        school: 'Poison',
        severity: 'critical',
        castInfo: 'Hastalık (Disease) · 412/sn DoT',
        damageNote: 'Dispel Yere Mantar Havuzu Bırakır!',
        telegraph: 'Oyuncuda mor-yeşil hastalık simgesi ve periyodik 412/sn Nature hasarı',
        dispellable: 'disease',
        description:
          'Rastgele oyunculara saniyede 412 Nature vuran Disease bırakır. Dispel edildiği noktada zemine ağır hasar veren kalıcı bir mantar alanı (Fungus) düşer.',
        counter:
          'Debuff alan oyuncu hemen odanın EN DIŞ KENARINA yürür! Healerlar (Priest/Paladin) sadece oyuncu kenara ulaşınca dispel atar; mantar büyürken merkeze dönün.',
      },
      {
        name: 'Spore Explosion',
        school: 'Nature',
        severity: 'high',
        castInfo: '5.0s Uzun Cast · Alan Patlaması',
        damageNote: 'Geniş Raid Nature Burst',
        telegraph: '5 saniyelik cast barı ve açılan mantar spor bulutu',
        dispellable: 'none',
        description:
          '5 saniyelik cast sonrası çevredeki oyunculara yüksek Nature alan hasarı verir.',
        counter:
          'Greater Nature Protection Potion aktif tutulur; ranged 5s casti görünce maksimum menzile/güvenli alana açılarak healer AoE yükünü hafifletir.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Temiz Oda Rotasyonu)',
      subtitle: 'Dış çeperi mantar çöplüğü gibi düzenli doldurup temiz açıda kalın.',
      steps: [
        {
          step: 1,
          title: 'Kuzey Çekimi & 15yd Güvenli Açı',
          detail: 'MT bossu kuzeye çevirir; 15yd Rotting Breath önünden herkes uzak kalır.',
          badge: 'Açılış',
        },
        {
          step: 2,
          title: 'Breath of Decay Swap',
          detail: '3s cast bitip +%60 Nature debuffı geldiğinde OT beklemeden taunt alıp tankı değiştirir.',
          badge: 'Tank Swap',
        },
        {
          step: 3,
          title: 'Dış Kenar Mycosis Dispel',
          detail: '412/sn Disease alanlar en dış duvara koşar, oraya varınca Disease dispel edilir.',
          badge: 'Kenar Dispel',
        },
      ],
    },
    roleDirectives: {
      tank: [
        'Breath of Decay’den (+%60 Nature, 30s) hemen sonra temiz taunt swap yapın; odayı mantarlardan uzağa saat yönünde döndürün.',
      ],
      healer: [
        'ASLA grubun ortasında Mycosis dispellemeyin! Oyuncu dış kenara yürüyene kadar bekleyip sırayla Disease temizleyin.',
      ],
      melee: [
        'Boss arkasında 15yd Rotting Breath dışından vurun; Mycosis alırsanız saniyesinde dış kenara koşup dispel bekleyin.',
      ],
      ranged: [
        'Kenarlarda mantar bırakılacak şerit açın; Spore Explosion (5s cast) görününce maksimum mesafe koruyun.',
      ],
    },
    faq: [
      {
        question: 'Soru: Mycosis’i Paladin Cleanse ile mi Priest Cure Disease ile mi siliyoruz?',
        answer:
          'Her ikisi de Disease temizler. Önemli olan sınıf değil zamanlamadır: Oyuncu mutlaka odanın en dış kenarına ulaşmadan basmayın.',
      },
    ],
    notableLoot: {
      summary: 'Verdant Labyrinth 2. boss: Doğa/Disease temalı 20-man Progression eşyaları.',
      items: [
        {
          name: 'Labyrinth Decay Epics',
          slot: '20-Man Boss Loot',
          stats: 'Healing, Spell Power ve Nature/Tank mitigation dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [{ label: 'Ancient of Decay', sublabel: 'Breath Swap · 15yd Ön Yasak', x: 50, y: 30, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 30, angleDeg: -90, spreadDeg: 80, length: 16, tone: 'danger', label: 'Rotting Breath (15yd)' },
      { kind: 'circle', x: 23, y: 50, r: 7.5, tone: 'poison', label: 'Kenar Mantar (Dispel)', dashed: true },
    ],
    arrows: [
      { fromX: 37, fromY: 54, toX: 25, toY: 50, tone: 'emerald', label: 'Kenara Yürü -> Dispel' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Breath Swap)', x: 50, y: 17 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Breath Swap Tank', x: 41, y: 27 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS', x: 46, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS', x: 54, y: 45 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT/OT Heal + Disease #1', x: 41, y: 61 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Raid Heal + Disease #2', x: 50, y: 65 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Kenar Heal + Disease #3', x: 59, y: 61 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Orta-Sol DPS', x: 35, y: 72 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney DPS', x: 50, y: 78 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Orta-Sağ DPS', x: 65, y: 72 },
    ],
  },
  {
    id: 'hyjal-timelost-battalion',
    order: 3,
    published: true,
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Time-Lost Battalion',
    subtitle: '3 Komutan (Vaelorian, Basaltus, Astraea) + Ordu Dalgaları',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Doğu Avlusu (Labyrinth Courtyard)',
    difficulty: 'Zor',
    damageSchools: ['Physical', 'Arcane', 'Multi'],
    recommendedPotions: ['Stoneshield Potion (Tank)', 'Greater Fire Protection Potion', 'Major Healing Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 3T / 5H / 12D' },
      { label: '3 Komutan', value: 'Vaelorian · Basaltus · Astraea' },
      { label: '1-Shot Riski', value: 'Boulder Toss (Basaltus Önü!)' },
      { label: 'Dispel / Spread', value: 'Curse + Fel Kindling + Arcane' },
      { label: 'Finale', value: '3 Komutan Aynı Anda Burn' },
    ],
    wipeCondition:
      'Basaltus’un Boulder Toss önünde kalıp tek yemek, Fel Kindling/Arcane Bloom alanlarında kalabalık yığılmak veya finaldeki 3 komutan dönüşünde kontrol kaybedip tankların düşmesidir.',
    summary:
      'Üç komutanın (Vaelorian, Basaltus, Astraea) asker dalgalarıyla sırayla girdiği ve finalde birlikte döndüğü kanyon avlusu karşılaşması. Basaltus’un önüne fırlattığı Boulder Toss TEK ATAR! Fel Kindling ve Arcane Bloom için spread kalın, Curse of the Mountain temizleyin ve finalde 3 komutana tam burst açın.',
    abilitiesIntro:
      'Time-Lost Battalion komutanlarının (Basaltus, Vaelorian, Astraea) oyun içi büyüleri ve Türkçe hayatta kalma rehberi:',
    mapPin: { x: 34, y: 76 },
    arenaImage: '/images/raids/hyjal-summit/boss-timelost-battalion.svg',
    arenaLegend: 'Basaltus önü (Boulder Toss) TEK ATAR · Spread + Curse Dispel · Ordu add toplama',
    abilities: [
      {
        name: 'Boulder Toss',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Basaltus · Ön Hat Fırlatma',
        damageNote: 'Önündeki Herkese Tek Atar!',
        telegraph: 'Dev komutan Basaltus’un kayayı kaldırıp hedeflediği hat',
        dispellable: 'none',
        description:
          'Dev komutan Basaltus önüne doğru devasa kaya fırlatır ve ek olarak Avalanche Wave ile Curse of the Mountain bırakır.',
        counter:
          'Tank Basaltus’u kuzey/duvar açısına kilitler; ön çizgisinde kesinlikle oyuncu kalmaz. Mage/Druid Curse of the Mountain’ı anında temizler.',
      },
      {
        name: 'Metamorphosis & Fel Kindling',
        school: 'Multi',
        severity: 'critical',
        castInfo: 'Vaelorian · Chaos Brand + Ateş',
        damageNote: 'Yüksek Fel Fire / Büyü Baskısı',
        telegraph: 'Demon Hunter dönüşümü ve yerde yanan Fel ateşleri',
        dispellable: 'magic',
        description:
          'Vaelorian Metamorphosis açarak Fel Kindling ateşi ve Chaos Brand büyü zayıflatması uygular.',
        counter:
          'Fel Kindling hedefinden dışarı açılın; Magic dispel sınıfları Chaos Brand baskısını hızlı siler.',
      },
      {
        name: 'Arcane Bloom & Prismatic Aegis',
        school: 'Arcane',
        severity: 'high',
        castInfo: 'Astraea · Büyü & Kalkan',
        damageNote: 'Arcane Burst + Büyü Koruması',
        telegraph: 'Kalkan/Arcane çiçek patlaması uyarıları',
        dispellable: 'magic',
        description:
          'Astraea Prismatic Aegis korumasını ve oyunculara Arcane Bloom alan hasarını uygular.',
        counter:
          'Arcane Bloom ile spread kalın; kesilebilir castlere interrupt ve Prismatic bufflara Purge/Dispel Magic atın.',
      },
      {
        name: 'Battalion Finale (3 Commanders)',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Son Dalga · Üçlü Baskı',
        damageNote: 'Tüm Komutanlar Aynı Anda',
        telegraph: 'Kuzey kapısından üç komutanın birden inişi',
        dispellable: 'none',
        description:
          'Son fazda üç komutan ve artçı askerler birlikte savaşarak tank ve healerları test eder.',
        counter:
          '3 tank komutanları ayırır (Basaltus hep dışa dönük!); Heroism ve tüm büyük CD’ler basılarak Astraea/Vaelorian öncelikli eritilir.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Dalga -> Final Burn)',
      subtitle: 'Komutanları ve küçük askerleri düzenli ayırıp son fazda Heroism patlatın.',
      steps: [
        {
          step: 1,
          title: 'Tekil Komutan & Asker Kontrolü',
          detail: 'MT yeni inen komutanı alır, OT asker dalgasını avlunun sol-ortasında cleave için toplar.',
          badge: 'Dalga',
        },
        {
          step: 2,
          title: 'Basaltus Önü Açık & Spread',
          detail: 'Boulder Toss yönü hep boş tutulur; Fel Kindling ve Arcane Bloom için gevşek spread bozulmaz.',
          badge: 'Pozisyon',
        },
        {
          step: 3,
          title: '3 Komutan Finale (Heroism Burn)',
          detail: 'Son fazda üç komutan tanklara bölüşülür, defensive CD’ler dönülür ve burst açılır.',
          badge: 'Final Burn',
        },
      ],
    },
    roleDirectives: {
      tank: [
        '1–2 tank yeni gelen komutanı kapıdan alır; diğer tanklar ordu add’lerini sabit toplar.',
        'Dev komutan Basaltus’u ASLA raide doğru çevirmeyin (Boulder Toss 1-shot!).',
      ],
      healer: [
        'Curse of the Mountain, Chaos Brand ve Fel Fire etkilerini anında silin; 3 komutan dönüşünde çoklu tank heal’ı hazırlayın.',
      ],
      melee: [
        'Basaltus’un önünden kesinlikle uzak durun; küçük askerlere cleave atıp son 3 komutanda CD açın.',
      ],
      ranged: [
        'Avluda spread kalın, Fel Kindling/Arcane Bloom alanından hızla çıkın ve finalde burst verin.',
      ],
    },
    faq: [
      {
        question: 'Soru: Son fazda 3 komutan geldiğinde hangisine ilk odaklanmalıyız?',
        answer:
          'Astraea ve Vaelorian raid baskısını en hızlı düşüren hedeflerdir; Basaltus ayrı bir tank tarafından duvara dönük tutularak temizlenir.',
      },
    ],
    notableLoot: {
      summary: 'Time-Lost Battalion ödülleri: Çoklu komutan sandığından Melee, Tank ve Caster epikleri.',
      items: [
        {
          name: 'Battalion Commander Epics',
          slot: '20-Man Boss Loot',
          stats: 'Fiziksel DPS, Arcane/Fire direnci ve Tank parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Basaltus / Komutan', sublabel: 'Önü Tek Atar!', x: 50, y: 26, tone: 'boss' },
      { label: 'Ordu Add’leri', sublabel: 'OT Grubu', x: 33, y: 48, tone: 'add' },
    ],
    zones: [
      { kind: 'cone', x: 50, y: 26, angleDeg: -90, spreadDeg: 55, length: 16, tone: 'danger', label: 'Boulder Toss (1-Shot!)' },
      { kind: 'circle', x: 52, y: 63, r: 16, tone: 'safe', label: 'Spread Ranged Alanı', dashed: true },
    ],
    arrows: [{ fromX: 33, fromY: 54, toX: 44, toY: 42, tone: 'gold', label: 'Add Toplama' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Komutan / Basaltus Tank', x: 50, y: 15 },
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Sylvestris Dusksong',
    subtitle: 'Verdant Labyrinth Çıkışı · Ortak HP, 7.810 Charged Shot & Elune’s Grace',
    wing: 'labyrinth',
    wingLabel: '1. Bölge — Verdant Labyrinth',
    locationLabel: 'Ay Işığı Orman Tapınağı (Labyrinth Çıkışı)',
    difficulty: 'Orta',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Free Action Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 5H / 13D' },
      { label: 'Mekanik', value: 'Everlasting Bond (Ortak HP)' },
      { label: 'Tank Spike', value: 'Charged Shot (7.810 Fiziksel)' },
      { label: 'Swap Tetik', value: "Elune's Grace (%99 DR Kalkan)" },
      { label: 'Temizlik', value: '10yd Spread + Curse' },
    ],
    wipeCondition:
      'Elune’s Grace (%99 hasar azaltma kalkanı) varken hedef değiştirmemek veya 4s castlik 7.810 Charged Shot’ta tankın defensive/pre-shield almayıp tek yemesidir.',
    summary:
      'Sylvestris ve Stormwraith (Fırtına Kuşu) Everlasting Bond ile AYNI can havuzunu paylaşır. 4 saniyelik Charged Shot (7.810 fiziksel tank buster) anında tank CD/shield açar. Hangisi Elune’s Grace (%99 DR) açarsa tüm raid anında diğerine döner; Ricochet ve Rain of Arrows için 10 yard spread durulur.',
    abilitiesIntro:
      'Sylvestris Dusksong ve Stormwraith ikilisinin doğrulanmış oyun içi büyü değerleri ve Türkçe çözümleri:',
    mapPin: { x: 42, y: 60 },
    arenaImage: '/images/raids/hyjal-summit/boss-sylvestris.svg',
    arenaLegend: 'Ortak HP (Everlasting Bond) · Elune’s Grace açanı bırak -> Kuşa dön · Kuştan uzak dur',
    abilities: [
      {
        name: 'Everlasting Bond',
        school: 'Arcane',
        severity: 'high',
        castInfo: 'Pasif Ortak Can Bağlantısı',
        damageNote: 'Sylvestris & Stormwraith Tek HP',
        telegraph: 'İki hedef arasındaki gümüş Ay/Arcane yaşam bağı',
        dispellable: 'none',
        description:
          'Okçu Sylvestris ve yoldaşı Stormwraith aynı can havuzunu paylaşır; birine verilen hasar doğrudan ikisini birden indirir.',
        counter:
          'Her zaman kalkanı OLMAYAN hedefe vurun; ranged güvenli olan Sylvestris’te durup sadece Elune’s Grace anında kuş/okçu geçişi yapar.',
      },
      {
        name: 'Charged Shot',
        school: 'Physical',
        severity: 'critical',
        castInfo: '4.0s Cast · Hedef Tank Darbesi',
        damageNote: '7.810 Fiziksel Tank Buster',
        telegraph: 'Sylvestris’in 4 saniye parlayarak yay germesi',
        dispellable: 'none',
        description:
          '4 saniyelik uzun hazırlık sonrası aktif tanka yaklaşık 7.810 fiziksel ok darbesi vurur.',
        counter:
          'Tank cast sırasında Stoneshield + Shield Block/Defensive CD açar; MT healerları önceden Power Word: Shield ve büyük heal pre-cast ayarlar.',
      },
      {
        name: "Elune's Grace",
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Periyodik %99 Hasar Azaltma',
        damageNote: 'Hedef Değiştirme Zorunlu!',
        telegraph: 'Hedefin üzerinde parlayan beyaz-gümüş ay kalkanı',
        dispellable: 'none',
        description:
          'Sylvestris veya Stormwraith’in aldığı hasarı %99 oranında keser.',
        counter:
          'Kalkan çıkan boss’u anında bırakıp diğerine dönün! Kalkan bitince tekrar normal pozisyona geçebilirsiniz.',
      },
      {
        name: 'Ricochet & Rain of Arrows',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Sıçrayan Ok + Alan Yağmuru',
        damageNote: 'Sıçrayan Fiziksel/Nature + Curse',
        telegraph: 'Yerde ok yağmuru halkası ve seken ok izi',
        dispellable: 'curse',
        description:
          'Ricochet yakın oyunculara seker, Rain of Arrows zemin alanı açar ve Stormwraith yakınına elektrik/slow aura vurur.',
        counter:
          '10 yard spread durun, Rain of Arrows’tan çıkın ve Mage/Druid olarak Curse debuffını anında silin.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Ortak HP + Kalkan Takibi)',
      subtitle: 'Charged Shot’u karşılayın, Elune’s Grace’te hedef değiştirin ve spread kalın.',
      steps: [
        {
          step: 1,
          title: 'Ayrık Tanklama & 10yd Spread',
          detail: 'MT Sylvestris’i solda, OT Stormwraith’i sağda tutar; Ranged kuş aurasından uzak 10yd spread alır.',
          badge: 'Kurulum',
        },
        {
          step: 2,
          title: 'Charged Shot Önlemi (7.810)',
          detail: '4s cast görününce MT defensive CD + pre-shield ile büyük vuruşu yumuşatır.',
          badge: 'Tank Buster',
        },
        {
          step: 3,
          title: "Elune's Grace Geçişi",
          detail: '%99 DR açıldığı saniye tüm DPS öbür hedefe döner; Rain of Arrows & Curse temizlenir.',
          badge: 'Hedef Swap',
        },
      ],
    },
    roleDirectives: {
      tank: ['Bir tank Sylvestris’i, diğer tank Stormwraith’i ayrı tutar; Charged Shot (7.810) castinde mutlaka defensive CD açın.'],
      healer: ['10 yard spread durup Rain of Arrows’tan çıkın; Charged Shot castinde MT’ye ön-shield + pre-heal atın.'],
      melee: ['Elune’s Grace’i takip edip kalkansız hedefe vurun; Rain of Arrows içinden kenara kayın.'],
      ranged: ['Kuştan uzak kalın, Ricochet için 10 yd spread alın ve Curse’leri saniyesinde temizleyin.'],
    },
    faq: [
      {
        question: 'Soru: Melee kuşun yanında çok yavaşlıyor mu?',
        answer:
          'Evet, Stormwraith yakınında slow + yıldırım baskısı vardır; bu yüzden Ranged hep uzak kalmalı, melee ise sadece Elune’s Grace Sylvestris’e çıktığında kuşa geçmelidir.',
      },
    ],
    notableLoot: {
      summary: '1. Bölge son bossu: Hunter/Physical ve Lunar/Arcane temalı epik eşyalar.',
      items: [
        {
          name: 'Sylvestris Dusksong Epics',
          slot: '20-Man Boss Loot',
          stats: 'Agil/Attack Power okçu-melee parçaları ve Arcane/Healing eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Sylvestris (Okçu)', sublabel: '7.810 Charged Shot', x: 38, y: 34, tone: 'boss' },
      { label: 'Stormwraith (Kuş)', sublabel: 'Ortak HP · Slow Aura', x: 65, y: 36, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 65, y: 36, r: 11, tone: 'frost', label: 'Kuş Slow + Yıldırım', dashed: true },
      { kind: 'circle', x: 45, y: 66, r: 7.5, tone: 'danger', label: 'Rain of Arrows', dashed: true },
    ],
    arrows: [{ fromX: 43, fromY: 34, toX: 60, toY: 36, tone: 'neon', label: "Elune's Grace Swap" }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Sylvestris Tank (Charged CD)', x: 38, y: 20 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Stormwraith Tank', x: 65, y: 22 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Okçu / Swap DPS', x: 40, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Okçu / Swap DPS', x: 58, y: 46 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Charged Shot Heal', x: 36, y: 62 },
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Old Gloomlurker',
    subtitle: 'The Undergrove · Unnerving Mist, Mournful Blow & ~56k Horror',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'The Undergrove Sisli Ormanı',
    difficulty: 'Zor',
    damageSchools: ['Shadow', 'Physical'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Free Action Potion', 'Major Healing Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 5H / 13D' },
      { label: 'Görüş Mekaniği', value: 'Unnerving Mist (Raid Mark)' },
      { label: 'Threat Sıfırlama', value: 'Mournful Blow (~40s)' },
      { label: 'Menzil Kuralı', value: 'Gruesome Wail >30yd' },
      { label: 'Add Check', value: 'Mist-Forgotten Horror (~56k)' },
    ],
    wipeCondition:
      'Mist-Forgotten Horror’u bosstan ayırmamak (boss anında iyileştirir) veya ~40s Mournful Blow knockback + threat sıfırlamasından sonra OT’nin geç taunt atıp boss’u DPS’e çevirmesidir.',
    summary:
      'Unnerving Mist sisinin uzak oyuncuları gizlediği 2 tanklı savaş: Pull öncesi bossa ve çıkan Mist-Forgotten Horror’a (~56k HP) mutlaka Raid Marker koyun! Ranged ve Healerlar Gruesome Wail (1.874 Fiziksel 30yd) dışında >30yd kalır; ~40s Mournful Blow threat sıfırlayınca OT saniyesinde taunt atar.',
    abilitiesIntro:
      'Old Gloomlurker’ın oyun içi yetenek adları, kesin mesafe/HP sayıları ve Türkçe çözümleri:',
    mapPin: { x: 18, y: 36 },
    arenaImage: '/images/raids/hyjal-summit/boss-gloomlurker.svg',
    arenaLegend: 'Unnerving Mist = Raid Mark · >30yd Gruesome Wail Dışı · Horror’u ayır & <20s kes!',
    abilities: [
      {
        name: 'Unnerving Mist',
        school: 'Shadow',
        severity: 'high',
        castInfo: 'Sürekli Görüş Sisi',
        damageNote: 'Uzak Oyuncuları Gizler',
        telegraph: 'Orman adasını saran yoğun gölge-sis tabakası',
        dispellable: 'none',
        description:
          'Uzak mesafedeki oyuncuları ve hedefleri görünmez/zor seçilir kılar.',
        counter:
          'Pull öncesi tanklara, healerlara ve boss/add üzerine kalıcı Raid Marker (💀/❌/🔺) koyun.',
      },
      {
        name: 'Mournful Blow',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Her ~40 Saniyede Tank Swap',
        damageNote: 'Knockback + Tam Threat Wipe',
        telegraph: 'Boss’un tankı geri savurduğu ağır darbe',
        dispellable: 'none',
        description:
          'Yaklaşık her 40 saniyede bir aktif tankı geriye fırlatır ve threat listesini sıfırlar.',
        counter:
          '2. Tank yakın menzilde hazır bekler ve Mournful Blow vurduğu saniye Taunt basıp bossu sabit tutar.',
      },
      {
        name: 'Gruesome Wail',
        school: 'Physical',
        severity: 'high',
        castInfo: '30 Yard Alan Çığlığı',
        damageNote: '1.874 Fiziksel Hasar (30yd)',
        telegraph: 'Boss’tan yayılan 30 yard fiziksel şok dalgası',
        dispellable: 'none',
        description:
          '30 yard içindeki tüm oyunculara 1.874 fiziksel hasar vurur.',
        counter:
          'Ranged DPS ve Healerlar mümkün olduğunca 30+ yard dış sınırda durarak hasarı boşa çıkarır; sadece melee + tanklar yer.',
      },
      {
        name: 'Beseech the Mists',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Add Spawn (~56k HP) · Writhing Agony',
        damageNote: 'Bosstan Ayrılmazsa İyileşir!',
        telegraph: 'Sis içinden çıkan Mist-Forgotten Horror add’i',
        dispellable: 'none',
        description:
          'Yaklaşık 56k HP’li Mist-Forgotten Horror çağırır; Writhing Agony ile tüm raide hasar verir ve boss’un yanındaysa boss tarafından iyileştirilir.',
        counter:
          'OT Horror’u doğduğu an boss iyileştirme menzilinin dışına çeker; tüm DPS 20 saniye dolmadan eritir.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Sis & Horror Ayrımı)',
      subtitle: 'Mournful Blow’da OT taunt’u aksatmayın, çıkan Horror’u çekip 20 saniyede yakın.',
      steps: [
        {
          step: 1,
          title: 'Marker & >30yd Dizilim',
          detail: '💀/❌ işaretleri konur; Ranged ve Healer 30+ yard dışında Gruesome Wail menzilinden çıkar.',
          badge: 'Pozisyon',
        },
        {
          step: 2,
          title: '~40s Mournful Blow Swap',
          detail: 'Tank fırlatılıp threat sıfırlanınca OT anında taunt ile boss’u kilitler.',
          badge: 'Tank Swap',
        },
        {
          step: 3,
          title: 'Beseech the Mists (56k Horror)',
          detail: 'Horror bosstan uzağa çekilip Writhing Agony raidi eritmeden <20s’de kesilir.',
          badge: 'Add Burn',
        },
      ],
    },
    roleDirectives: {
      tank: ['Her ~40s Mournful Blow sonrası anında Taunt swap yapın; Horror çıkınca biri bosstan uzağa taşısın.'],
      healer: ['>30yd mesafeden Gruesome Wail yemeyin; Horror yaşarken Writhing Agony AoE hasarına hazır olun.'],
      melee: ['İşaretli hedeflere yapışın; Horror bosstan ayrılınca saniyesinde eritin.'],
      ranged: ['30+ yard dış sınırda pozisyon alıp sis yüzünden menzil koparmayın, Horror marker’ına anında dönün.'],
    },
    faq: [
      {
        question: 'Soru: Sis yüzünden healerlar oyuncuları göremiyorsa ne yapılmalı?',
        answer:
          'Grup ve bossun konumu sıkıştırılmadan 31–34 yard civarında kalmak hem Gruesome Wail’den kurtarır hem de Unnerving Mist görüş mesafesini korur.',
      },
    ],
    notableLoot: {
      summary: '2. Bölge (Undergrove) açılış bossu: Shadow/Physical 20-man eşyaları.',
      items: [
        {
          name: 'Undergrove Mist Epics',
          slot: '20-Man Boss Loot',
          stats: 'Caster Shadow Power ve Melee/Tank parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Old Gloomlurker', sublabel: '💀 ~40s Threat Swap', x: 42, y: 33, tone: 'boss' },
      { label: 'Mist-Forgotten Horror', sublabel: '❌ ~56k HP · Ayır!', x: 70, y: 50, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 42, y: 33, r: 12, tone: 'arcane', label: 'Boss İyileştirme Alanı', dashed: true },
      { kind: 'circle', x: 50, y: 65, r: 15, tone: 'safe', label: '>30yd Gruesome Wail Dışı', dashed: true },
    ],
    arrows: [{ fromX: 50, fromY: 42, toX: 68, toY: 50, tone: 'danger', label: 'Horror’u Ayır!' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Boss Tank #1 (Mournful)', x: 40, y: 20 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Swap Taunt / Horror Ayır', x: 64, y: 40 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Boss / Horror Switch', x: 44, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Boss / Horror Switch', x: 54, y: 45 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Swap Heal (>30yd)', x: 41, y: 63 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Writhing Agony Heal', x: 50, y: 67 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Siste Menzil Heal', x: 59, y: 63 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Horror Burst #1 (>30yd)', x: 35, y: 74 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Horror Burst #2 (>30yd)', x: 50, y: 80 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Horror Burst #3 (>30yd)', x: 66, y: 74 },
    ],
  },
  {
    id: 'hyjal-gharalis',
    order: 6,
    published: true,
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Gharalis the Abyssal',
    subtitle: 'The Undergrove Kıyısı · Timsah ↔ Hayalet, Vicious Bite & Batı Suyu Miasma',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'Undergrove Batı Su Kıyısı',
    difficulty: 'Zor',
    damageSchools: ['Nature', 'Shadow', 'Physical'],
    recommendedPotions: ['Stoneshield Potion (Tank)', 'Greater Shadow Protection Potion', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 5H / 13D' },
      { label: 'Başlatma', value: '3 İnci Aynı Anda' },
      { label: 'Batı Kıyı Suyu', value: 'Reeking Miasma Yıkama!' },
      { label: 'Tank Swap', value: 'Vicious Bite (20s Bleed)' },
      { label: '2. Timsah Buff', value: '+%5 Hasar / +%20 Alınan Hasar' },
    ],
    wipeCondition:
      'Su fokurdarken/kabarcıklanırken Miasma yıkamaya girip ölmek ya da Vicious Bite (20s ağır bleed) ve Unstable Possession (+%20 alınan hasar!) anlarında tank swap yapmamaktır.',
    summary:
      '3 oyuncunun aynı anda incileri stantlara yerleştirmesiyle başlar. İlk timsahı %0’a indirince Hayalet fazı çıkar; hayalet ölünce timsah Unstable Possession (+%5 vurduğu, +%20 yediği hasar) ile tam can döner! Vicious Bite (20s bleed) sonrası swap atın; Reeking Miasma’yı (-%30 hız + Nature aura) BATI SUYUNDA yıkayın (kabarcıklarda ÇIKIN!).',
    abilitiesIntro:
      'Gharalis the Abyssal’ın batı kıyısı savaşındaki oyun içi yetenekleri ve Türkçe çözümleri:',
    mapPin: { x: 31, y: 20 },
    arenaImage: '/images/raids/hyjal-summit/boss-gharalis.svg',
    arenaLegend: 'Sol/Batı Su Kıyısı = Miasma Yıka (Kabarcıkta ÇIK!) · Vicious Bite Swap · Rotting Spit asidinden kaç',
    abilities: [
      {
        name: 'Vicious Bite',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Ağır Fiziksel + 20s Bleed',
        damageNote: 'Tank Swap Zorunlu!',
        telegraph: 'Dev timsahın çene kilitleme ısırığı ve 20s kanama',
        dispellable: 'none',
        description:
          'Aktif tanka çok sert fiziksel hasar ve 20 saniye süren ağır kanama (Bleed) bırakır.',
        counter:
          'Her Vicious Bite sonrası tanklar temiz taunt swap uygular; healerlar kanayan tanka HoT/Shield verir.',
      },
      {
        name: 'Reeking Miasma',
        school: 'Nature',
        severity: 'critical',
        castInfo: '-%30 Hız + Nature Aura',
        damageNote: 'Batı Suyunda Yıkanır (Kabarcıkta Çık!)',
        telegraph: 'Oyuncunun altında yeşil kokulu bulut + hareket yavaşlaması',
        dispellable: 'none',
        description:
          'Hedefin hızını %30 düşürür ve çevresine Nature hasarı yayan aura açar.',
        counter:
          'Reeking Miasma alan oyuncu batı kıyıdaki suya basıp debuffı yıkar ve anında karaya döner; su kabarcıklandığında KESİNLİKLE suya girilmez.',
      },
      {
        name: 'Rotting Spit & Boiling Scream',
        school: 'Shadow',
        severity: 'high',
        castInfo: '3s Asit Havuzu · 2s 60yd Raid DoT',
        damageNote: 'Undispellable 30s Raid DoT',
        telegraph: '3s cast ile asit birikintisi, 2s çığlık casti',
        dispellable: 'none',
        description:
          'Rotting Spit (3s) zemine asit havuzları bırakır; Boiling Scream (2s) 60 yard menzilde temizlenemeyen 30s raid DoT’u vurur.',
        counter:
          'Asit havuzlarından anında yan tarafa çıkın; healerlar 30s Boiling Scream DoT’unu sabit AoE iyileştirme ile dengeler.',
      },
      {
        name: 'Unstable Possession (2. Timsah)',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '0% Timsah -> Hayalet -> 2. Timsah',
        damageNote: '+%5 Hasar / +%20 Alınan Hasar',
        telegraph: 'Hayalet ölünce timsahın gölge aurasıyla tekrar uyanması',
        dispellable: 'none',
        description:
          'Hayalet indirilince timsah Unstable Possession ile tam HP döner; +%5 daha sert vurur ama +%20 daha fazla hasar alır.',
        counter:
          '2. timsah +%20 fazla hasar aldığı için Heroism, potion ve tüm büyük DPS CD’lerini bu faza saklayıp hızla eritin.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Kıyı & Faz Akışı)',
      subtitle: 'Batı sahilinde Miasma yıkayın, hayaleti geçip +%20 kırılgan 2. timsaha CD patlatın.',
      steps: [
        {
          step: 1,
          title: '3 İnci & İlk Timsah',
          detail: '3 kişi incileri basar; Vicious Bite (20s bleed) tank swapı ile ilk timsah %0’a indirilir.',
          badge: 'Faz 1',
        },
        {
          step: 2,
          title: 'Batı Suyunda Miasma Temizliği',
          detail: 'Reeking Miasma alan batı sahile girip yıkar, kabarcıklar çıkınca kıyıdan çıkar.',
          badge: 'Yıkama',
        },
        {
          step: 3,
          title: 'Hayalet -> +%20 Hızlı Burn',
          detail: 'OT Hayaleti tutar; ölünce Unstable Possession açan 2. timsah CD’lerle hızla kesilir.',
          badge: 'Faz 2–3',
        },
      ],
    },
    roleDirectives: {
      tank: ['Vicious Bite (20s bleed) sonrası mutlaka tank swap yapın; Hayalet fazında boşta kalan tank devralır.'],
      healer: ['30s undispellable Boiling Scream DoT’unu ve batı suya yıkamaya gidenleri yakından izleyin.'],
      melee: ['Timsah arkasında durun, Rotting Spit asidine basmayın ve 2. timsaha CD saklayın.'],
      ranged: ['3 inci taşıyıcısını pull öncesi belirleyin; batı su kabarcıklandığında kıyıdan uzak durun.'],
    },
    faq: [
      {
        question: 'Soru: Büyük DPS CD’lerini ilk timsaha mı harcamalıyız?',
        answer:
          'Hayır. Hayalet ölünce çıkan 2. timsah Unstable Possession sayesinde +%20 daha fazla hasar alır; Heroism ve potionları orada açmak tüm Boiling Scream süresini kısaltır.',
      },
    ],
    notableLoot: {
      summary: 'Su kıyısı karşılaşması: Tank/Bleed/Nature temalı 20-man epikler.',
      items: [
        {
          name: 'Gharalis Abyssal Epics',
          slot: '20-Man Boss Loot',
          stats: 'Kıyı bossu zırh ve silah dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Gharalis (Timsah)', sublabel: 'Vicious Bite Swap', x: 56, y: 40, tone: 'boss' },
      { label: 'Hayalet Fazı (OT)', sublabel: '0% Sonrası Çıkar', x: 71, y: 48, tone: 'add' },
      { label: 'Batı Su Kıyısı', sublabel: 'Miasma Yıka (Kabarcıkta Çık!)', x: 24, y: 52, tone: 'object' },
    ],
    zones: [
      { kind: 'circle', x: 24, y: 52, r: 11, tone: 'frost', label: 'Batı Miasma Suyu', dashed: true },
    ],
    arrows: [{ fromX: 46, fromY: 56, toX: 29, toY: 52, tone: 'neon', label: 'Miasma Yıka' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Timsah Tank (Vicious Swap)', x: 56, y: 24 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Swap + Hayalet Tank', x: 70, y: 36 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS (İnci #1)', x: 52, y: 53 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS (İnci #2)', x: 60, y: 53 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Bleed Heal', x: 46, y: 68 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Boiling Scream Raid Heal', x: 56, y: 72 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Kıyı & Raid Heal', x: 65, y: 68 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol DPS (İnci #3)', x: 40, y: 78 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Alt DPS', x: 56, y: 84 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ DPS', x: 70, y: 78 },
    ],
  },
  {
    id: 'hyjal-kathris',
    order: 7,
    published: true,
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Kathris the Haunted',
    subtitle: 'Duvar Bossu (Tier Omuz) · Shriek Kick, Shrouding Bolt Swap & Holy Wrath',
    wing: 'undergrove',
    wingLabel: '2. Bölge — The Undergrove',
    locationLabel: 'Undergrove Tapınak Harabeleri',
    difficulty: 'Çok Zor',
    damageSchools: ['Shadow', 'Arcane'],
    recommendedPotions: ['Greater Shadow Protection Potion', 'Major Mana Potion', 'Dark Rune'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 5H / 13D' },
      { label: 'Interrupt', value: 'HER Shriek (2s · 6s Lockout)' },
      { label: 'Tank Swap', value: 'Shrouding Bolt (+%100 Hasar)' },
      { label: 'Hayalet Stun', value: 'Paladin Holy Wrath (~1.5s)' },
      { label: 'Özel Ödül', value: 'Tier Omuz Tokenları' },
    ],
    wipeCondition:
      'Tek bir Shriek’i kaçırıp grubun Tortured Mind + 6s büyü kilidi yemesi, Shrouding Bolt (+%100 sonraki darbe!) sonrası swap atmamak veya Marked Ghosts hayaletlerinin bossa ulaşmasıdır.',
    summary:
      'Orta kanadın en kritik duvar bossu (Tier Omuz tokenları düşürür). 2 tank her Shrouding Bolt (5.057–5.877 Shadow, +%100 sonraki vuruş) sonrasında swap yapar. HER Shriek (2s cast, 2.343 Shadow + 6s lockout + Tortured Mind Curse) mutlaka kesilir! İşaretlenen oyuncular en uzak sütun köşesine koşar; hayaletler Paladin Holy Wrath (~1.5s arayla) ile kilitlenip eritilir.',
    abilitiesIntro:
      'Kathris the Haunted karşılaşmasının doğrulanmış oyun içi büyü adları, hasar sayıları ve Türkçe çözümleri:',
    mapPin: { x: 42, y: 35 },
    arenaImage: '/images/raids/hyjal-summit/boss-kathris.svg',
    arenaLegend: 'Shrouding Bolt’ta Swap · HER Shriek (2s) KICK · İşaretliler Güneydoğu Köşeye · Holy Wrath Stun!',
    abilities: [
      {
        name: 'Shriek',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '2.0s Kesilebilir Cast',
        damageNote: '2.343 Shadow + 6s Lockout + Curse',
        telegraph: '2 saniyelik çığlık cast barı',
        dispellable: 'curse',
        description:
          'Kesilmezse raide 2.343 Shadow vurur, büyücüleri 6 saniye kilitler ve Tortured Mind Curse’ü bırakır.',
        counter:
          'Kesin 1-2-3 interrupt rotasyonu ile HER Shriek’i kesin! Kaçan olursa Mage/Druid Tortured Mind Curse’ünü anında siler.',
      },
      {
        name: 'Shrouding Bolt',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '1.5s Tank Cast · 25s Debuff',
        damageNote: '5.057–5.877 Shadow (+%100 Sonraki!)',
        telegraph: 'Boss’un aktif tanka yoğun gölge oku hazırlığı',
        dispellable: 'none',
        description:
          'Tanka 5.057–5.877 Shadow hasarı vurur ve 25 saniye boyunca bir sonraki Shrouding Bolt hasarını %100 artırır.',
        counter:
          'Her Shrouding Bolt isabetinden hemen sonra OT Taunt atarak zorunlu tank swap yapar.',
      },
      {
        name: 'Marked Ghosts',
        school: 'Shadow',
        severity: 'critical',
        castInfo: 'Uzak Köşe Spawn + Yürüyüş',
        damageNote: 'Bossa Ulaşırsa Wipe!',
        telegraph: 'İşaretli oyunculardan doğup Kathris’e yürüyen hayaletler',
        dispellable: 'none',
        description:
          'Her dalgada sayıları artan hayaletler işaretli hedeflerden doğar ve bossa doğru yürür; bossa temas ederlerse raid wipe olur.',
        counter:
          'İşaretliler BİRLİKTE en uzak sütun köşesine koşar; Paladinler ~1.5 sn arayla Holy Wrath stun zinciri kurar, Ranged AoE eritir.',
      },
      {
        name: 'Haunt & Aura of Fear',
        school: 'Shadow',
        severity: 'high',
        castInfo: '5s Raid DoT · 50yd 3s Fear',
        damageNote: 'Sürekli Gölge Baskısı',
        telegraph: 'Odayı kaplayan mor korku halkası ve 5s Haunt DoT',
        dispellable: 'magic',
        description:
          'Haunt 5 saniyelik raid Shadow DoT’u bırakır; Aura of Fear 50 yard içindekileri 3 saniye korkutabilir.',
        counter:
          'Shaman Tremor Totem / Dwarf Priest Fear Ward + Greater Shadow Protection aktif tutulur; healerlar Haunt’ta grubu yüksek tutar.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Interrupt + Köşe Kiting)',
      subtitle: 'Shriek sıfır kaçak, Shrouding Bolt’ta anında swap, hayaletlere uzak köşede Holy Wrath.',
      steps: [
        {
          step: 1,
          title: 'Sol Duvar Tank + Interrupt',
          detail: 'Kathris batı/sol bölgede tanklanır; 1-2-3 interrupt ekibi her Shriek (2s) castini keser.',
          badge: 'Interrupt',
        },
        {
          step: 2,
          title: 'Shrouding Bolt Tank Swap',
          detail: '5–5.8k Shadow Bolt vurduğu an OT taunt atar (%100 debufflı tank ikinci oku asla yemez).',
          badge: 'Tank Swap',
        },
        {
          step: 3,
          title: 'Köşede Marked Ghosts + Holy Wrath',
          detail: 'İşaretliler güneydoğu sütunun ötesine kaçar; Paladin Holy Wrath stunları altında AoE temizlenir.',
          badge: 'Stun & Burn',
        },
      ],
    },
    roleDirectives: {
      tank: ['Her Shrouding Bolt sonrasında anında Taunt swap yapın; Shriek rotasyonuna destek verin.'],
      healer: ['Tortured Mind Curse’leri ve Haunt Shadow hasarını öncelikleyin; köşeye koşan işaretlileri canlı tutun.'],
      melee: ['Sırayla HER Shriek’i kesinlikle interrupt edin; işaretlenirseniz en uzak sütun köşesine koşun.'],
      ranged: ['Doğan hayaletlere anında AoE/slow yüklenin; Paladinler Holy Wrath (~1.5s) stun zinciri kurar.'],
    },
    faq: [
      {
        question: 'Soru: 3. veya 4. hayalet dalgasında AoE yetişmezse ne yapmalıyız?',
        answer:
          'Paladin Holy Wrath rotasyonu hayaletleri yavaşlatıp bossa varışını geciktirir; boss <%15–20 bandındaysa son dalgada CC atıp doğrudan Kathris’e execute burn yapmak kazanmayı sağlar.',
      },
    ],
    notableLoot: {
      summary: '2. Bölge Final Duvar Bossu: Tier Omuz tokenları ve üst düzey Shadow/Caster parçaları.',
      items: [
        {
          name: 'Tier Shoulder Token (Hyjal)',
          slot: 'Tier Omuz Token',
          stats: 'Sınıf seti omuz tokenları (Kathris the Haunted)',
          rarity: 'epic',
        },
        {
          name: 'Haunted Sanctum Epics',
          slot: '20-Man Boss Loot',
          stats: 'Shadow Protection, Spell Crit ve Tank mitigation dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Kathris the Haunted', sublabel: 'Her Shriek KICK!', x: 35, y: 40, tone: 'boss' },
      { label: 'Marked Ghosts Köşesi', sublabel: 'İşaretliler En Uzağa!', x: 79, y: 66, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 79, y: 66, r: 9, tone: 'arcane', label: 'İşaretli Köşe', dashed: true },
    ],
    arrows: [
      { fromX: 52, fromY: 54, toX: 76, toY: 65, tone: 'neon', label: 'İşaretli Koş' },
      { fromX: 73, fromY: 59, toX: 43, toY: 42, tone: 'danger', label: 'Hayalet Yolu (KES!)' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Shrouding Swap #1', x: 34, y: 25 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Shrouding Swap #2', x: 43, y: 31 },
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Anara Chillwind',
    subtitle: 'Southern Peaks · Moon/Umbral Mark Kenar Dispel & 2:25 Singularity',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Astral Gözlemevi Platosu (Southern Peaks)',
    difficulty: 'Çok Zor',
    damageSchools: ['Arcane', 'Shadow', 'Frost'],
    recommendedPotions: ['Greater Arcane Protection Potion', 'Greater Shadow Protection Potion', 'Greater Frost Protection Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 5H / 13D' },
      { label: 'Hard Timer', value: 'Singularity ~2:25 (Sabit!)' },
      { label: 'Mark Kuralı', value: 'Kenarda Magic Dispel!' },
      { label: 'Tank Baskısı', value: 'Lunar/Umbral Fire (20yd Patlama)' },
      { label: 'Pozisyon', value: '3+ Yard Spread (Starfall)' },
    ],
    wipeCondition:
      'Lunar/Umbral Mark’ı merkezin ortasında dispelleyip grubu yıldız/kara delik içine çekmek ya da ~2:25 sabit Singularity zamanlayıcısı dolmadan yeterli DPS çıkaramamaktır.',
    summary:
      'Çok sıkı DPS yarışına sahip astral boss. Tanklar Lunar/Umbral Fire (2.589–2.722 + 20yd 3.046–3.202 bitiş patlaması) debuffını gruptan uzağa bırakır. Lunar/Umbral Mark (694–730/sn) alan oyuncular EN DIŞ KENARA koşunca dispel edilir. Kritik uyarı: Singularity HP’ye göre değil ~2:25 zamanlayıcıyla gelir — merkeze çekmeden önce bossu indirin!',
    abilitiesIntro:
      'Anara Chillwind karşılaşmasının doğrulanmış oyun içi büyü adları, sayısal değerleri ve Türkçe çözümleri:',
    ptrNote: 'Canlı İpucu: Singularity (~2:25) sabit zamanlayıcılıdır — % bazlı değil, katı bir DPS race sınavıdır!',
    mapPin: { x: 62, y: 76 },
    arenaImage: '/images/raids/hyjal-summit/boss-anara.svg',
    arenaLegend: '3+ yd Spread · Mark EN KENARDA Dispel (1 temsili nokta) · ~2:25 Singularity gelmeden KES!',
    abilities: [
      {
        name: 'Lunar Mark / Umbral Mark',
        school: 'Shadow',
        severity: 'critical',
        castInfo: '694–730/sn DoT · Magic Dispel',
        damageNote: 'Dispel Yerde 445–492/sn Yıldız / Kara Delik Bırakır!',
        telegraph: 'Oyuncuda Ay/Gölge işareti ve yüksek saniyelik hasar',
        dispellable: 'magic',
        description:
          'Saniyede 694–730 hasar vurur; dispel edildiği yerde 445–492/sn vuran yavaşlatıcı yıldız veya oyuncuları çeken kara delik bırakır.',
        counter:
          'Marklanan oyuncu anında platformun EN DIŞ KENARINA koşar. Healerlar oyuncu kenara varmadan ASLA erken dispel atmaz!',
      },
      {
        name: 'Lunar Fire / Umbral Fire',
        school: 'Arcane',
        severity: 'critical',
        castInfo: '1.5s Tank Cast · 20yd Bitiş Patlaması',
        damageNote: '2.589–2.722 + 2.343/4s + 3.046–3.202 Blast',
        telegraph: 'Tank üzerinde parlayan Ay/Gölge alevi ve patlama sayacı',
        dispellable: 'none',
        description:
          'Tanka 2.589–2.722 anlık, 2.343/4s DoT vurur ve süresi dolduğunda 20 yard çevresine 3.046–3.202 patlama yapar.',
        counter:
          'Debufflı tank süresi bitmeden raid’den 20+ yard uzağa kenara çıkar; 2 tank temiz swap yapar.',
      },
      {
        name: 'Starfall',
        school: 'Arcane',
        severity: 'high',
        castInfo: 'Alan Yağmuru · 3+ yd Spread',
        damageNote: 'Çakışan Arcane Hasarı',
        telegraph: 'Platformda parlayan yıldız düşüş halkaları',
        dispellable: 'none',
        description:
          'Oyuncuların üzerine Arcane yıldızlar yağdırır; üst üste duranlar katlı hasar alır.',
        counter:
          'Tüm raid en az 3+ yard spread durur ve Starfall altında dikilmez.',
      },
      {
        name: 'Singularity',
        school: 'Arcane',
        severity: 'critical',
        castInfo: '~2:25 Sabit Zamanlayıcı (Hard Check)',
        damageNote: 'Merkeze Çekip Wipe Eder!',
        telegraph: '2:25 dolduğunda açılan dev çekim tekilliği',
        dispellable: 'none',
        description:
          'Savaşın yaklaşık 2 dakika 25. saniyesinde tetiklenir ve tüm raidi merkeze çekip yok eder.',
        counter:
          'Pull anından itibaren Heroism + tüm offensive CD’ler + potionlarla maksimum DPS çıkıp ~2:25 dolmadan Anara’yı öldürün!',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (2:25 DPS Yarışı)',
      subtitle: 'Markları kenara atıp tam uptime ile Singularity öncesi infaz edin.',
      steps: [
        {
          step: 1,
          title: 'Heroism Açılışı & 3yd Spread',
          detail: 'Pull ile birlikte raid 3+ yard spread alır; tanklar Lunar/Umbral Fire’ı kenarda patlatır.',
          badge: 'Burst Açılış',
        },
        {
          step: 2,
          title: 'Kenarda Mark Dispel',
          detail: 'Lunar/Umbral Mark alan koşarak dış kenara gider; ancak orada Magic dispel edilir.',
          badge: 'Kenar Dispel',
        },
        {
          step: 3,
          title: '~2:25 Singularity Öncesi Kill',
          detail: 'İkinci iksir ve trinketlerle tempo hiç düşürülmeden boss zamanlayıcı dolmadan kesilir.',
          badge: 'DPS Check',
        },
      ],
    },
    roleDirectives: {
      tank: ['Lunar/Umbral Fire bitişinde 20 yard patlamayı gruptan uzağa (kenara) taşıyın; 2 tank temiz swap yapın.'],
      healer: ['Knockback sonrası raidi hızla doldurun; Lunar/Umbral Marklıları EN KENARA varınca dispellediğinizden emin olun.'],
      melee: ['En az 3+ yard mesafe bırakın; mark yerseniz DPS’i bırakıp kenara fırlayın.'],
      ranged: ['3+ yard spread durun, kara deliklerden uzak kalın ve ~2:25 Singularity’ye karşı tam DPS yarışı yapın.'],
    },
    faq: [
      {
        question: 'Soru: Singularity belli bir can yüzdesinde mi tetikleniyor?',
        answer:
          'Hayır! Sabit ~2:25 zamanlayıcıdır. Bu yüzden erken potion/Heroism basıp kesintisiz DPS çıkarmak zorunludur.',
      },
    ],
    notableLoot: {
      summary: 'Southern Peaks 1. boss: Arcane/Shadow Spell Power ve fiziksel Haste/Crit dropları.',
      items: [
        {
          name: 'Astral Observatory Epics',
          slot: '20-Man Boss Loot',
          stats: 'Caster, Healer ve Fiziksel DPS Southern Peaks eşyaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [{ label: 'Anara Chillwind', sublabel: '2:25 Timer DPS Yarışı!', x: 50, y: 42, tone: 'boss' }],
    zones: [
      { kind: 'circle', x: 50, y: 42, r: 9, tone: 'arcane', label: 'Singularity Çekim', dashed: true },
      { kind: 'circle', x: 82, y: 48, r: 7, tone: 'danger', label: 'Mark Yıldız / Kara Delik (Kenar)', dashed: true },
    ],
    arrows: [
      { fromX: 64, fromY: 54, toX: 79, toY: 49, tone: 'danger', label: 'Mark → Kenara -> Dispel' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Fire 20yd Kenar)', x: 50, y: 26 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Swap Tank', x: 40, y: 34 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: '3yd Arka DPS', x: 45, y: 54 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: '3yd Arka DPS', x: 55, y: 54 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'MT Heal + Kenar Dispel', x: 39, y: 66 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Starfall Raid Heal', x: 50, y: 70 },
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
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Elder Minderel',
    subtitle: "Ala'ro Koruması · Avcı Dalgaları, Prismatic Affliction & Crystallize",
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Güney Zirveleri Buzul Amfitiyatrosu',
    difficulty: 'Orta',
    damageSchools: ['Frost', 'Nature', 'Poison'],
    recommendedPotions: ['Greater Frost Protection Potion', 'Elixir of Poison Resistance', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 5H / 13D' },
      { label: 'Müttefik', value: "Ala'ro (Kutup Ayısı Heal!)" },
      { label: 'Dispel Önceliği', value: 'Prismatic Affliction (Curse)' },
      { label: 'Magic Dispel', value: 'Moonfire Anında Sil' },
      { label: 'Burst Penceresi', value: 'Crystallize (+%25 Fire Hasar!)' },
    ],
    wipeCondition:
      "Dost kutup ayısı Ala'ro'nun ölmesi, Prismatic Affliction Curse’ünün 10s patlaması (3.413–3.772 Shadow + -%25 hasar!) veya düşman ayının stun-lock’sız healer kesmesidir.",
    summary:
      "Çok aşamalı event bossu. Savaş boyunca dost kutup ayısı Ala'ro'yu healleyerek ayakta tutun. Önce Avcı Kızları tek tek ve dalga add’lerini zehir/beam temizleyerek kesin; düşman ayı çıkınca STUN-LOCK ile eritin. Elder’da Prismatic Affliction (Curse) ve Moonfire’ı (Magic) hemen silin, siklonlardan çıkın ve Crystallize (+%25 Fire hasar!) anında tüm Fire/Burst CD’lerini basın!",
    abilitiesIntro:
      "Elder Minderel ve Ala'ro event karşılaşmasının oyun içi büyü adları, hasar değerleri ve Türkçe çözümleri:",
    mapPin: { x: 75, y: 82 },
    arenaImage: '/images/raids/hyjal-summit/boss-minderel.svg',
    arenaLegend: "Ala'ro'yu (Dost Ayı) Heal'la! · Avcıları tek tek kes · Ayı Stun-Lock · Crystallize’da Burst",
    abilities: [
      {
        name: "Ala'ro & Hunter/Bear Add Waves",
        school: 'Poison',
        severity: 'critical',
        castInfo: 'Çok Aşamalı Event Dalgaları',
        damageNote: "Ala'ro Ölürse Fail + Stun-Lock Ayı",
        telegraph: "Sol kanatta savaşan dost kutup ayısı Ala'ro ve inen dalgalar",
        dispellable: 'poison',
        description:
          "Dost ayı Ala'ro hayatta kalmalıdır. Avcı dalgaları büyük alan halkaları, zehir ve büyü ışınları açar; ardından gelen düşman ayı ölümcül vurur.",
        counter:
          "H1 healerı Ala'ro'yu sürekli HoT/Heal ile korur. Zehirler temizlenir; düşman ayı çıkınca Rogue/Paladin/Warrior stun-lock ile kesilir.",
      },
      {
        name: 'Prismatic Affliction & Moonfire',
        school: 'Frost',
        severity: 'critical',
        castInfo: '4 Oyuncuda 10s Curse · Magic DoT',
        damageNote: '3.413–3.772 Shadow Patlama (-%25 Dmg)',
        telegraph: '4 hedefte biriken prizmatik lanet sayacı ve Moonfire DoT',
        dispellable: 'curse',
        description:
          'Prismatic Affliction 10 saniye sonunda temizlenmezse 3.413–3.772 Shadow hasarı vurup oyuncunun hasarını %25 düşürür; Moonfire yüksek büyü DoT’u bırakır.',
        counter:
          'Mage/Druid her 4 Prismatic Affliction Curse’ünü 10 saniye dolmadan anında temizler; Priest/Paladin Moonfire’ı (Magic) siler.',
      },
      {
        name: 'Lucent Beam, Lunar Rage & Cyclones',
        school: 'Frost',
        severity: 'high',
        castInfo: 'Hareketli Siklon + Işın Baskısı',
        damageNote: 'Frost / Arcane Alan Hasarı',
        telegraph: 'Arena içinde gezen buz/rüzgar siklonları',
        dispellable: 'none',
        description:
          'Arenada siklonlar dolaşır; Lucent Beam ve Lunar Rage yüksek büyü baskısı kurar.',
        counter:
          'Siklon yollarından kenara çekilin; Greater Frost Protection ile baskıyı azaltın.',
      },
      {
        name: 'Crystallize',
        school: 'Frost',
        severity: 'high',
        castInfo: '10s Boss Stun Penceresi',
        damageNote: '+%25 Fire Hasarı Alır!',
        telegraph: 'Elder Minderel’in 10 saniyeliğine buz kristaline kilitlenmesi',
        dispellable: 'none',
        description:
          'Elder 10 saniye boyunca sersemleyip (+%25 Fire hasarı alacak şekilde) savunmasız kalır.',
        counter:
          'Crystallize başladığı an tüm DPS (özellikle Fire Mage / Warlock / tüm CD’ler) burst açarak HP’sini eritir!',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Event → Elder Execute)',
      subtitle: "Ala'ro'yu koruyun, dalgaları temizleyin ve Crystallize penceresini kaçırmayın.",
      steps: [
        {
          step: 1,
          title: 'Avcılar & Dalgalar (Ala’ro Heal)',
          detail: "H1 dost ayı Ala'ro'yu canlı tutarken raid işaretli Avcı Kızları tek tek indirir.",
          badge: 'Dalgalar',
        },
        {
          step: 2,
          title: 'Curse / Magic Temizliği & Siklonlar',
          detail: '4 hedefteki Prismatic Affliction (Curse) ve Moonfire (Magic) anında silinir; siklonlardan çıkılır.',
          badge: 'Dispel',
        },
        {
          step: 3,
          title: 'Crystallize (+%25 Fire) Burst',
          detail: 'Elder 10sn donup Crystallize olduğunda tüm CD’lerle savaşı bitirin.',
          badge: 'Burst',
        },
      ],
    },
    roleDirectives: {
      tank: ['2 Avcı Kızı 1’er tank alır; düşman ayı add’ini hemen sabitleyip stun yemesini sağlayın.'],
      healer: ["Dost kutup ayısı Ala'ro'yu sürekli HoT/Heal ile ayakta tutun; Prismatic Curse & Moonfire/Poison temizleyin."],
      melee: ['Avcılarda büyük daireden çıkın; ayı add’inde stun rotasyonu uygulayın; Crystallize penceresinde burst açın.'],
      ranged: ['Önce işaretli Avcıyı tek tek düşürün; Decurse’leri (10s!) kaçırmayın ve Crystallize’da Fire/burst basın.'],
    },
    faq: [
      {
        question: 'Soru: Prismatic Affliction neden acil dispellenmeli?',
        answer:
          '10 saniye içinde Curse kaldırılmazsa 3.4k+ Shadow vurur ve DPS’inizin hasarını %25 düşürerek savaşı uzatır.',
      },
    ],
    notableLoot: {
      summary: 'Southern Peaks 2. boss: Frost/Druidic ve Caster/Physical epik eşyalar.',
      items: [
        {
          name: 'Glacial Druidic Epics',
          slot: '20-Man Boss Loot',
          stats: 'Healer, Mage/Warlock Fire/Spell Power ve Melee dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Elder Minderel', sublabel: 'Crystallize’da Burn!', x: 50, y: 26, tone: 'boss' },
      { label: "Ala'ro (Dost Ayı)", sublabel: "HEAL'LA!", x: 32, y: 48, tone: 'object' },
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
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: "ALA'RO AYI + Tank Heal", x: 34, y: 60 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Magic/Poison Dispel', x: 50, y: 66 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Raid Heal', x: 62, y: 62 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Avcı Focus + Decurse', x: 30, y: 74 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Crystallize Burst', x: 50, y: 80 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Siklon Kaçış + Decurse', x: 70, y: 74 },
    ],
  },
  {
    id: 'hyjal-stillwind',
    order: 10,
    published: true,
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Tracker Stillwind',
    subtitle: 'Uçurum Platosu · Armor Pierce (3–4 Stack), Wind Phase & 4:30 Enrage',
    wing: 'peaks',
    wingLabel: '3. Bölge — Southern Peaks',
    locationLabel: 'Zirve Rüzgarlı Uçurum Platosu',
    difficulty: 'Çok Zor',
    damageSchools: ['Physical', 'Frost'],
    recommendedPotions: ['Stoneshield Potion (Tank)', 'Elixir of the Mongoose', 'Major Healing Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 5H / 13D' },
      { label: 'Tank Swap', value: 'Armor Pierce (3–4 Stack)' },
      { label: 'Wind Phase', value: 'Boss İmmün -> İÇERİ YÜRÜ!' },
      { label: 'Kalıcı Tuzak', value: 'Freezing Arrow (İşaretle)' },
      { label: 'Hard Berserk', value: '4:30 Savaş Sınırı' },
    ],
    wipeCondition:
      '"The winds call to me!" Wind Phase sırasında merkeze doğru yürümemek (Batı/Kuzey/Doğu uçurumlarından düşmek ANINDA ÖLÜMDÜR) ya da kalıcı Freezing Arrow tuzaklarına basıp savrulmaktır.',
    summary:
      'Üç yanı uçurumla çevrili, kalıcı tuzaklı ve 4:30 hard berserk’li disiplin bossu (5 healer önerilir). Tank bossu kuzeye çevirir; 3–4 Armor Pierce stackinde OT swap yapar. Kalıcı Freezing Arrow tuzaklarına basmayın! Boss "The winds call to me!" dediğinde hasar almaz (immune) hale gelir ve tüm raidi uçuruma iter — TUZAKLARA BASMADAN İÇERİ YÜRÜYÜN!',
    abilitiesIntro:
      'Tracker Stillwind uçurum karşılaşmasının oyun içi büyü adları ve Türkçe çözümleri:',
    mapPin: { x: 84, y: 64 },
    arenaImage: '/images/raids/hyjal-summit/boss-stillwind.svg',
    arenaLegend: 'Ön Ok Konisi YASAK · 1 temsili Freezing Arrow tuzağı · Wind Phase’de Uçurumdan İÇERİ YÜRÜ!',
    abilities: [
      {
        name: 'Wind Phase',
        school: 'Physical',
        severity: 'critical',
        castInfo: '"The winds call to me!" · İmmün Faz',
        damageNote: 'Uçurumdan İtiş = Anında Ölüm!',
        telegraph: '"The winds call to me!" bağırışı + bossta bağışıklık + dışa rüzgar akımı',
        dispellable: 'none',
        description:
          'Boss hasar almaz olur ve şiddetli rüzgar tüm raidi Batı/Kuzey/Doğu uçurum kenarlarına sürükler; uçurumdan düşen oyuncu geri getirilemez.',
        counter:
          'Rüzgar başladığı an tuzağa basmadan KESİNTİSİZ MERKEZE (rüzgarın tersine) yürüyün; faz bitene kadar uçurum kenarından uzak kalın.',
      },
      {
        name: 'Armor Pierce',
        school: 'Physical',
        severity: 'critical',
        castInfo: '3–4 Stack Tank Swap',
        damageNote: 'Ağır Zırh Delme + Fiziksel Hasar',
        telegraph: 'Tank üzerinde biriken zırh kırma debuffı',
        dispellable: 'none',
        description:
          'Aktif tankın zırhını stacklenerek deler; 4 stack üzerine çıkmak ani tank ölümüne yol açar.',
        counter:
          '3–4 stack ulaşınca OT anında taunt swap yapar; boss bıçak çektiğinde aktif tank Stoneshield + Defensive CD basar.',
      },
      {
        name: 'Serrated Barbs & Biting Chill',
        school: 'Physical',
        severity: 'high',
        castInfo: 'Hedefli Kanama + Soğuk DoT',
        damageNote: 'Spot-Heal Önceliği',
        telegraph: 'Rastgele oyunculara saplanan dikenli ok ve soğuk DoT',
        dispellable: 'none',
        description:
          'Serrated Barbs ağır kanama, Biting Chill ise Frost hasarı bırakarak hedefi düşürür.',
        counter:
          '5 healer grubu Serrated Barbs yiyen oyuncuyu anında spot-heal + HoT ile stabilize eder.',
      },
      {
        name: 'Freezing Arrow',
        school: 'Frost',
        severity: 'high',
        castInfo: 'Kalıcı Buz Tuzakları (Savaş Boyu)',
        damageNote: 'Basanı Dondurur (Wind Phase Tehlikesi!)',
        telegraph: 'Zeminde savaş boyunca kalan buzlu tuzak halkası',
        dispellable: 'none',
        description:
          'Arenada savaş boyunca kalıcı buz tuzakları bırakır; içine basanı dondurup rüzgarda savrulmaya açık hale getirir.',
        counter:
          'Tuzak konumlarını önceden kenar bölgelere yönlendirin ve orta yürüyüş koridorunu temiz tutun.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (4:30 Berserk Yarışı)',
      subtitle: 'Tuzakları temiz bırakın, rüzgarda içeri yürüyün ve 4:30 dolmadan bitirin.',
      steps: [
        {
          step: 1,
          title: '3–4 Stack Swap & Ön Konisiz DPS',
          detail: 'MT kuzeye çevirir; 3–4 Armor Pierce’de OT devralır. Tüm DPS arka açıdadır.',
          badge: 'Tank Swap',
        },
        {
          step: 2,
          title: 'Wind Phase İçeri Yürüyüş',
          detail: '"The winds call to me!" anında herkes tuzaksız orta çembere doğru yürür.',
          badge: 'Uçurum Kontrolü',
        },
        {
          step: 3,
          title: '4:30 Berserk Execute',
          detail: 'Serrated Barbs spot-heal’ları altında son CD’lerle 4:30 öncesi kesilir.',
          badge: '4:30 Yarış',
        },
      ],
    },
    roleDirectives: {
      tank: ['Bossu orta-kuzeyde gruba sırtı dönük tutun; bıçaklarda CD, 3–4 Armor Pierce’de anında OT swap yapın.'],
      healer: ['Serrated Barbs & Biting Chill yiyen oyuncuya anında spot-heal atın; 5 healer rotasyonu ile tankları ayakta tutun.'],
      melee: ['Ön ok konisine ve yerdeki Freezing Arrow tuzaklarına girmeyin; Wind Phase’de içeri koşun.'],
      ranged: ['Uçurum kenarından uzak, orta bölgede pozisyon alın ve 4:30 berserk öncesi tam CD açın.'],
    },
    faq: [
      {
        question: 'Soru: Wind Phase sırasında bossu vurmaya çalışmalı mıyız?',
        answer:
          'Hayır, "The winds call to me!" fazında boss hasar almaz (immune). Tek göreviniz Freezing Arrow’a basmadan merkeze yürümek ve manayı korumaktır.',
      },
    ],
    notableLoot: {
      summary: 'Southern Peaks 3. boss: Physical/Hunter/Tank Mitigation odaklı yüksek seviye epikler.',
      items: [
        {
          name: 'Stillwind Cliff Epics',
          slot: '20-Man Boss Loot',
          stats: 'Hit/Crit fiziksel silahlar ve Armor/Stamina tank parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [{ label: 'Tracker Stillwind', sublabel: '4:30 Hard Berserk!', x: 50, y: 34, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 34, angleDeg: -90, spreadDeg: 70, length: 15, tone: 'danger', label: 'Ön Ok Konisi' },
      { kind: 'circle', x: 33, y: 61, r: 5.5, tone: 'frost', label: 'Freezing Arrow (Tuzak)', dashed: true },
    ],
    arrows: [{ fromX: 30, fromY: 74, toX: 50, toY: 54, tone: 'neon', label: 'Wind Phase → İçeri Yürü!' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Blades CD)', x: 50, y: 20 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: '3–4 Armor Pierce Swap', x: 40, y: 30 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Arka DPS', x: 46, y: 48 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Arka DPS', x: 54, y: 48 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Heal', x: 40, y: 60 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Barbed Spot-Heal', x: 50, y: 63 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Raid Heal', x: 60, y: 60 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'İç Güvenli Bölge', x: 36, y: 72 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Merkez Burst', x: 50, y: 76 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'İç Güvenli Bölge', x: 64, y: 72 },
    ],
  },
  {
    id: 'hyjal-council-of-thorns',
    order: 11,
    published: true,
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Council of Thorns',
    subtitle: '4 Druid (Ortak HP) · 20yd Köşe Ayrımı, Tranquility Kick & Hurricane',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle',
    locationLabel: 'Pinnacle Dört Köşe Korusu',
    difficulty: 'Çok Zor',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Greater Arcane Protection Potion', 'Stoneshield Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 4T / 5H / 11D' },
      { label: 'Mesafe Kuralı', value: '4 Druid 20+ yd Ayrı Köşe' },
      { label: 'Zorunlu Kick', value: 'Tranquility (1.5s · Maeve)' },
      { label: 'Aura Cezası', value: 'Emerald Influence (-%15 Heal)' },
      { label: 'Kalkan/Fırtına', value: 'Barkskin Swap · Hurricane Çık!' },
    ],
    wipeCondition:
      "Maeve Whisperwind'in 1.5s Tranquility iyileştirmesini kaçırmak, druidleri 20yd içinde tutup Elder Sendariel’in -%15 Emerald Influence aurasını yemek veya tankların Hurricane içinde kalmasıdır.",
    summary:
      'Aynı can havuzunu paylaşan 4 Druid konseyi. Haritadaki 4 taş köşe yuvasına EN AZ 20 yard aralıkla ayrılırlar (Emerald Influence -%15 healing aurası çakışmaz!). Maeve Whisperwind her Tranquility (1.5s cast) attığında KESİNLİKLE kesilir; Barkskin açan hedeften diğerine dönülür; yere Hurricane düştüğünde TANKLAR DAHİL herkes dışarı çıkar!',
    abilitiesIntro:
      'Council of Thorns üyesi 4 druidin oyun içi büyü adları ve Türkçe çözümleri:',
    mapPin: { x: 63, y: 38 },
    arenaImage: '/images/raids/hyjal-summit/boss-council-of-thorns.svg',
    arenaLegend: '4 Taş Köşeye 20+ yd AYIR · Tranquility (1.5s) KICK · Hurricane’den TANKLAR DAHİL çık!',
    abilities: [
      {
        name: 'Tranquility',
        school: 'Nature',
        severity: 'critical',
        castInfo: '1.5s Cast (Maeve Whisperwind)',
        damageNote: 'Dev Raid Heal · Kaçarsa Wipe!',
        telegraph: 'Maeve üzerindeki hızlı 1.5 saniyelik doğa iyileştirme casti',
        dispellable: 'none',
        description:
          'Ortak HP paylaşan konseyin canını devasa miktarda doldurur.',
        counter:
          'Maeve başında daimi 2+ interrupt görevlisi (Kick / Pummel / Earth Shock / Counterspell) nöbet tutar — sıfır kaçak!',
      },
      {
        name: 'Emerald Influence & Barkskin',
        school: 'Nature',
        severity: 'critical',
        castInfo: '20yd -%15 Heal Aura · Hasar Kalkanı',
        damageNote: '20+ yd Ayrım + Hedef Değişimi',
        telegraph: 'Elder Sendariel aurası ve Barkskin kabuk efekti',
        dispellable: 'none',
        description:
          'Elder Sendariel 20 yard çevrede alınan healingi %15 düşürür; Barkskin açan druid alınan hasarı büyük oranda keser.',
        counter:
          '4 druidi 4 köşe noktasına 20+ yard ayırın! Barkskin açan druidi anında bırakıp korumasız diğer druide vurun.',
      },
      {
        name: 'Hurricane',
        school: 'Arcane',
        severity: 'critical',
        castInfo: 'Ağır Zemin Fırtınası',
        damageNote: 'TANKLAR DAHİL Anında Çık!',
        telegraph: 'Zeminde dönen koyu fırtına alanı',
        dispellable: 'none',
        description:
          'Altında kalan herkesi saniyeler içinde eriten alan fırtınası yaratır.',
        counter:
          'Hurricane düştüğü saniye TANKLAR DAHİL herkes kenara yürür, ardından Moonfire (Magic) & Insect Swarm (Poison) temizlenir.',
      },
      {
        name: 'Moonfire / Insect Swarm & Frenzy',
        school: 'Physical',
        severity: 'high',
        castInfo: 'Magic/Poison DoT · Cat/Bear Frenzy',
        damageNote: 'Hızlı Dispel + Tranq Shot / Soothe',
        telegraph: 'Tankta ezici vuruş hızı + grupta DoT simgeleri',
        dispellable: 'poison',
        description:
          'Cat/Bear formları Frenzy ile tanka ezici fiziksel vurur; Moonfire (Magic) ve Insect Swarm (Poison) raidi eritir.',
        counter:
          'Hunter Tranquilizing Shot / Druid Soothe ile Frenzy silinir; Magic & Poison DoT’ları saniyesinde dispel edilir.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (4 Köşe Kontrolü)',
      subtitle: '20 yard ayrım, 1.5s Tranquility kick ve Hurricane’de tank adım kayması.',
      steps: [
        {
          step: 1,
          title: '4 Taş Köşeye Çekiş (20+ yd)',
          detail: '4 tank konseyi 4 köşe yuvasına ayırır; healerlar merkez halkadan tüm köşelere yetişir.',
          badge: 'Ayrım',
        },
        {
          step: 2,
          title: '1.5s Tranquility Kick & Frenzy Soothe',
          detail: 'Maeve castleri anlık kesilir; Cat/Bear Frenzy Tranq Shot/Soothe ile silinir, Barkskin hedefi değiştirilir.',
          badge: 'Kontrol',
        },
        {
          step: 3,
          title: 'Hurricane Kaçışı & Ortak HP Kill',
          detail: 'Hurricane altında asla durulmaz; ortak HP düştüğünde 4 konsey birlikte biter.',
          badge: 'Kill',
        },
      ],
    },
    roleDirectives: {
      tank: ['4 druidi dört köşe taşına 20+ yard ayırın; Hurricane altında ASLA beklemeyin, boss’u kenara kaydırın.'],
      healer: ['Merkez halkadan 4 tankı bölüşün; Moonfire (Magic) ve Insect Swarm (Poison) anında temizleyin.'],
      melee: ['Maeve’nin 1.5s Tranquility interrupt sıranızı kaçırmayın; Barkskin gören hedefi anında değiştirin.'],
      ranged: ['Orta çemberden 4 köşeye de ulaşacak şekilde durun; Hunter/Druid Frenzy siler, Hurricane’den çıkar.'],
    },
    faq: [
      {
        question: 'Soru: 4 gerçek tankımız yoksa kaç tankla kesebiliriz?',
        answer:
          '2–3 tam tank + 1 plate DPS (Warrior/Paladin) offtank veya dirençli Warlock/Moonkin tankı 4. köşeyi rahatlıkla tutabilir; önemli olan 20yd mesafeyi korumaktır.',
      },
    ],
    notableLoot: {
      summary: 'Pinnacle 1. boss: Druidic Nature/Arcane ve Konsey epik dropları.',
      items: [
        {
          name: 'Council of Thorns Epics',
          slot: '20-Man Boss Loot',
          stats: 'Healing, Spell Power ve Feral/Tank mitigation parçaları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'Bear / Sendariel', sublabel: 'KB Köşe (20yd+)', x: 31, y: 27, tone: 'boss' },
      { label: 'Cat Druid', sublabel: 'KD Köşe (Frenzy)', x: 69, y: 27, tone: 'boss' },
      { label: 'Moonkin', sublabel: 'GB Köşe (20yd+)', x: 31, y: 72, tone: 'add' },
      { label: 'Maeve (Resto)', sublabel: 'GD Köşe (1.5s KICK!)', x: 69, y: 72, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 50, y: 50, r: 10, tone: 'frost', label: 'Hurricane (ÇIK!)', dashed: true },
    ],
    arrows: [{ fromX: 38, fromY: 27, toX: 62, toY: 27, tone: 'gold', label: '20+ Yard Ayır!' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'T1', duty: 'Ayı Druid (KB Köşe)', x: 24, y: 18 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'T2', duty: 'Kedi Druid (KD Köşe)', x: 76, y: 18 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Maeve 1.5s Kick (GD)', x: 65, y: 65 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Moonkin Kick (GB)', x: 35, y: 65 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Üst Tanklar Heal', x: 50, y: 31 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Merkez Raid + Dispel', x: 43, y: 50 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Alt Grup Heal', x: 57, y: 50 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Merkez Swap / Tranq Shot', x: 39, y: 40 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Merkez Swap DPS', x: 50, y: 66 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Merkez Swap DPS', x: 61, y: 40 },
    ],
  },
  {
    id: 'hyjal-nythus',
    order: 12,
    published: true,
    updatedDate: '13 Ara 2026 · Post-Nerf',
    name: 'Nythus the Dreambound',
    subtitle: '%10 HP’de Biten Ejderha · Breath of Decay, Crushing Brambles & Dreamless Waking',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle',
    locationLabel: 'Zümrüt Rüya Kulesi (The Pinnacle)',
    difficulty: 'Çok Zor',
    damageSchools: ['Nature', 'Physical'],
    recommendedPotions: ['Greater Nature Protection Potion', 'Major Healing Potion', 'Major Mana Potion'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 6H / 12D' },
      { label: 'Savaş Bitişi', value: '%10 HP’de Otomatik Biter!' },
      { label: 'Tank Swap', value: 'Breath of Decay (2 Stack)' },
      { label: 'Kurtarma (20s)', value: 'Crushing Brambles (6 Oyuncu!)' },
      { label: 'Burst Penceresi', value: 'Dreamless Waking (+%100 Hasar!)' },
    ],
    wipeCondition:
      'Breath of Decay (+%60 Nature/stack) sonrası 2 stackte tank swap yapmamak, Crushing Brambles içinde kalan 6 oyuncuyu 20s içinde kırmamak veya sürekli Rootbound Agony sırasında healer manasının bitmesidir.',
    summary:
      'Karşılaşma boss %10 HP’ye inince biter! 2 tank bossu raidden uzağa çevirir ve Breath of Decay (+%60 Nature/stack) 2 stack olunca mutlaka swap yapar. Rootbound Agony (kalıcı 2sn Nature pulse) ve Emerald Lightning için geniş spread durun. 6 oyuncu Crushing Brambles’a (20s ölümcül!) yakalanınca anında kırın; boss Dreamless Waking (10s stun, +%100 hasar!) yediğinde tüm CD’lerle %10’a inin!',
    abilitiesIntro:
      'Nythus the Dreambound ejderha savaşının doğrulanmış oyun içi büyü adları ve Türkçe çözümleri:',
    mapPin: { x: 73, y: 24 },
    arenaImage: '/images/raids/hyjal-summit/boss-nythus.svg',
    arenaLegend: 'Breath of Decay 2 Stack Swap · Spread (Emerald Lightning) · Crushing Brambles Kır · %10 HP Biter!',
    abilities: [
      {
        name: 'Breath of Decay',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Ön Koni + Stacklenen Debuff',
        damageNote: '+%60 Nature Hasarı / Stack',
        telegraph: 'Ejderhanın kuzeye püskürttüğü zümrüt çürüme nefesi',
        dispellable: 'none',
        description:
          'Önündeki koniye ağır Nature nefesi vurur ve stack başına alınan Nature hasarını %60 artırır.',
        counter:
          'Bossu kuzeye çevirin; aktif tank 2 stacke ulaştığı an OT temiz taunt swap atar.',
      },
      {
        name: 'Crushing Brambles',
        school: 'Nature',
        severity: 'critical',
        castInfo: '6 Oyuncu · 20s Ölümcül Hapis',
        damageNote: '20 Saniyede Kırılmazsa Ölür!',
        telegraph: '6 oyuncuyu saran kalın dikenli kabus çalıları',
        dispellable: 'none',
        description:
          '6 oyuncuyu birden dikenli çalılara hapseder; 20 saniye içinde kırılmazsa hedefleri ezerek öldürür.',
        counter:
          'Crushing Brambles çıktığı saniye tüm serbest DPS (özellikle melee + ranged AoE/focus) çalıları saniyeler içinde kırar!',
      },
      {
        name: 'Rootbound Agony & Emerald Lightning',
        school: 'Nature',
        severity: 'high',
        castInfo: 'Kalıcı 2s Raid Pulse · Zincir Şimşek',
        damageNote: 'Ekstra Healer (6H) Önerilir',
        telegraph: 'Her 2 saniyede sabit raid Nature vuruşu + sıçrayan zümrüt elektrik',
        dispellable: 'none',
        description:
          'Rootbound Agony savaş boyu her 2 saniyede raidi vurur; Emerald Lightning yakın duranlara sıçrar.',
        counter:
          '6 healer + Nature Protection ile Rootbound Agony dengelenir; herkes Emerald Lightning için dairede spread kalır.',
      },
      {
        name: 'Unstable Dream → Dreamless Waking',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Faz Bonusu -> 10s Boss Stun',
        damageNote: '+%1000 Mana Regen -> +%100 Hasar Alır!',
        telegraph: 'Merkez Zümrüt halkasında parlama ve bossun 10 saniye sersemlemesi',
        dispellable: 'none',
        description:
          'Unstable Dream oyunculara +%1000 mana yenileme ve +%15 haste verir; ardından boss Dreamless Waking ile 10sn sersemleyip +%100 fazla hasar alır.',
        counter:
          'Dreamless Waking 10sn penceresinde Heroism + ikinci iksir + tüm burst CD’lerini basıp bossu %10 HP eşiğine indirin!',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (%10 HP Hedefi)',
      subtitle: '2 stackte swap, 6 Brambles kırma ve Dreamless Waking’de tam burst.',
      steps: [
        {
          step: 1,
          title: '2 Stack Breath Swap & Spread',
          detail: 'MT bossu kuzeye çevirir; 2 Breath stackinde OT devralır, raid Emerald Lightning için spread kalır.',
          badge: 'Pozisyon',
        },
        {
          step: 2,
          title: 'Crushing Brambles Kurtarma (<20s)',
          detail: '6 oyuncu dikenlere sarılınca tüm serbest DPS anında çalıları kırar.',
          badge: 'Kurtarma',
        },
        {
          step: 3,
          title: 'Dreamless Waking (+%100 Hasar) Burn',
          detail: 'Unstable Dream ile mana dolduktan sonra 10s stun penceresinde boss %10 HP’ye eritilir.',
          badge: 'Execute',
        },
      ],
    },
    roleDirectives: {
      tank: ['Bossu gruba çevirmeden 2 Breath of Decay stackinde (+%60/stack) kesin swap atın.'],
      healer: ['Kalıcı 2s Rootbound Agony hasarına karşı 6 healer + mana pot/rune ile rotasyon kurun; Unstable Dream’de mana doldurun.'],
      melee: ['Yan/arka ayakta durun; Crushing Brambles’ı hızla kırıp Dreamless Waking penceresinde tüm CD’leri basın.'],
      ranged: ['Emerald Lightning sıçramasın diye daire etrafında spread durun ve Brambles (6 hedef!) kırmaya öncelik verin.'],
    },
    faq: [
      {
        question: 'Soru: Nythus’u %0’a kadar kesmemiz gerekiyor mu?',
        answer:
          'Hayır! Karşılaşma %10 HP’de otomatik sona erer; bu yüzden Dreamless Waking (+%100 hasar!) penceresinde her şeyi basıp %10’a düşürmek yeterlidir.',
      },
    ],
    notableLoot: {
      summary: 'Pinnacle 2. boss (Final öncesi): Nature/Dream temalı üst seviye 20-man epikler.',
      items: [
        {
          name: 'Dreambound Wyrm Epics',
          slot: '20-Man Boss Loot',
          stats: 'Endgame Caster, Healer ve Fiziksel Pinnacle dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [{ label: 'Nythus the Dreambound', sublabel: '%10 HP’de Biter!', x: 50, y: 32, tone: 'boss' }],
    zones: [
      { kind: 'cone', x: 50, y: 32, angleDeg: -90, spreadDeg: 85, length: 16, tone: 'danger', label: 'Breath (2 Stack Swap)' },
      { kind: 'circle', x: 50, y: 55, r: 16, tone: 'safe', label: 'Spread + Unstable Dream Halkası', dashed: true },
    ],
    arrows: [{ fromX: 35, fromY: 64, toX: 46, toY: 54, tone: 'emerald', label: 'Brambles Kurtar' }],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (2 Stack Swap)', x: 50, y: 17 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: '2 Stack Taunt', x: 40, y: 27 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Yan Ayak DPS', x: 42, y: 45 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Yan Ayak DPS', x: 58, y: 45 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Tank Swap Heal', x: 38, y: 60 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Rootbound AoE Heal', x: 50, y: 64 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Rootbound AoE Heal', x: 62, y: 60 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Sol Spread (Brambles)', x: 26, y: 66 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Güney Spread', x: 50, y: 80 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Sağ Spread (Brambles)', x: 74, y: 66 },
    ],
  },
  {
    id: 'hyjal-wild-king',
    order: 13,
    published: true,
    updatedDate: '13 Ara 2026 · Final Boss',
    name: 'The Wild King',
    subtitle: 'Final Boss (Tier Göğüs) · Dreamfall, Dire Laceration, Silken Tombs & %60 Wild Spirits',
    wing: 'pinnacle',
    wingLabel: '4. Bölge — The Pinnacle (Final)',
    locationLabel: 'World Tree Kalbi (The Pinnacle Zirvesi)',
    difficulty: 'Final',
    damageSchools: ['Nature', 'Arcane', 'Physical'],
    recommendedPotions: ['Flask of Distilled Wisdom / Titans', 'Greater Nature Protection Potion', 'Major Mana Potion', 'Dark Rune'],
    quickMeta: [
      { label: 'Kadro', value: '20 Kişi · 2T / 6H / 12D' },
      { label: 'Raid Baskısı', value: 'Dreamfall (~2/3 Raid Hasarı!)' },
      { label: 'Tank Swap', value: 'Dire Laceration (Bleed)' },
      { label: '%60 Wipe Mekanik', value: 'Wild Spirits (Dokunma = Wipe!)' },
      { label: 'Özel Ödül', value: 'Tier Göğüs Tokenları' },
    ],
    wipeCondition:
      '%60 HP’den itibaren çıkan Wild Spirits ruhlarından TEK BİRİNİN kovaladığı oyuncuya dokunması anında tüm raidi wipe eder; ayrıca Dreamfall DoT’unda overheal yapıp mana bitirmek savaşı kaybettirir.',
    summary:
      'Hyjal Summit’in final bossu (Tier Göğüs tokenları düşürür). Tüm raid savaş bitene kadar toplam raid hasarının ~2/3’ünü oluşturan kalıcı Dreamfall Nature DoT’unu taşır — healer manası her şeydir! Tanklar Dire Laceration kanamasında swap yapar; Silken Tombs ağları anında kırılır. %60 HP’den itibaren çıkan Wild Spirits ruhları dokunursa ANINDA WIPE!',
    abilitiesIntro:
      'Hyjal Summit Final Bossu The Wild King için doğrulanmış oyun içi büyü adları ve Türkçe çözümleri:',
    mapPin: { x: 82, y: 18 },
    arenaImage: '/images/raids/hyjal-summit/boss-wild-king.svg',
    arenaLegend: 'Dire Laceration Swap · Dreamfall (Mana Koru!) · Silken Tombs Kır · %60 WILD SPIRITS = DOKUNMA!',
    abilities: [
      {
        name: 'Dreamfall',
        school: 'Nature',
        severity: 'critical',
        castInfo: 'Kalıcı Savaş Boyu Raid Nature DoT',
        damageNote: 'Toplam Raid Hasarının ~2/3’ü!',
        telegraph: 'Tüm raid üyelerinde savaş sonuna kadar kalan DoT ikonu',
        dispellable: 'none',
        description:
          'Savaşın sonuna kadar gitmeyen kalıcı raid-wide Nature DoT’u bırakır ve toplam raid hasarının yaklaşık üçte ikisini oluşturur.',
        counter:
          'Healerlar ASLA gereksiz overheal ile mana yakmaz! Greater Nature Protection + Major Mana Potion + Dark Rune + Innervate zinciri kurun.',
      },
      {
        name: 'Wild Spirits',
        school: 'Arcane',
        severity: 'critical',
        castInfo: '%60 HP ve Sonrası · Kovalayan Ruhlar',
        damageNote: 'Oyuncuya Dokunursa ANINDA WIPE!',
        telegraph: 'Dış çevreden doğup seçili oyuncuya kilitlenen yeşil-ruh siluetleri',
        dispellable: 'none',
        description:
          '%60 can eşiğinden itibaren oyuncuları kovalayan Wild Spirits doğar; tek bir ruh bile hedefine temas ederse tüm raid wipe yer!',
        counter:
          'Kovaladığı oyuncu ters yöne koşarak mesafe açar; tüm Ranged DPS ruhları 1. ÖNCELİK olarak anında vurup öldürür!',
      },
      {
        name: 'Dire Laceration & Silken Tombs',
        school: 'Physical',
        severity: 'critical',
        castInfo: 'Tank Swap Bleed · Örümcek Formu Ağ',
        damageNote: 'Sert Bleed + 5 Oyuncu Ağ Hapsi',
        telegraph: 'Ağır tank kanaması ve 5 oyuncuyu saran örümcek ağları',
        dispellable: 'none',
        description:
          'Tank üzerinde Dire Laceration kanaması biriktirir; Örümcek formunda 5 oyuncuyu Silken Tombs ağına hapseder; lazer/şarj ve emen havuzlar açar.',
        counter:
          'Dire Laceration’da tanklar swap atar; Silken Tombs anında kırılır; lazer formunda spread kalıp emen havuzlardan çıkılır.',
      },
    ],
    fightLoop: {
      title: 'Kazanma Döngüsü (Final Koşusu)',
      subtitle: 'Dreamfall mana disiplini, ağ kırımı ve %60 sonrası sıfır Wild Spirits teması.',
      steps: [
        {
          step: 1,
          title: 'Bleed Swap & Dreamfall Temposu',
          detail: 'Tanklar Dire Laceration’da swap atar; healerlar Dreamfall DoT’unu düşük-maliyetli iyileştirmelerle tutar.',
          badge: 'Faz 1–%60',
        },
        {
          step: 2,
          title: 'Silken Tombs & Havuz Kaçışı',
          detail: '5 örümcek ağı çıktığı an kırılır; lazer/şarj anında melee dışa açılıp emen havuzlardan çıkılır.',
          badge: 'Mekanik',
        },
        {
          step: 3,
          title: '%60 Wild Spirits Priority Kill',
          detail: 'Kovalayan ruhlar doğduğu saniye ters yöne koşulur ve tüm ranged burst’üyle temas etmeden temizlenir.',
          badge: 'Final (%60–%0)',
        },
      ],
    },
    roleDirectives: {
      tank: ['Dire Laceration stacklerinde 2 tank temiz swap yapın; son yüzde tank raidden uzak açıya çekilir.'],
      healer: ['Dreamfall toplam raid hasarının ~2/3’üdür — mana tasarrufu (Mana Pot / Dark Rune / Innervate / Wisdom) her şeydir!'],
      melee: ['Lazer/Şarj formunda bosstan geri çekilin; Silken Tombs ağlarını anında kırıp emen havuzlara girmeyin.'],
      ranged: ['%60 HP’den itibaren çıkan Wild Spirits ruhlarını TEK BİRİ DOKUNMADAN 1. öncelik olarak temizleyin!'],
    },
    faq: [
      {
        question: 'Soru: %60’ta Wild Spirit çıkınca DPS boss’a mı ruhlara mı vurmalı?',
        answer:
          'Kesinlikle Ranged ruhlara döner! Tek bir Wild Spirit oyuncuya değerse raid anında wipe yer; boss sadece execute bandına inince ruh kontrolüyle birlikte indirilir.',
      },
    ],
    notableLoot: {
      summary: 'Hyjal Summit Final Boss Ödülleri: Tier Göğüs tokenları ve Phase 1 endgame zirve eşyaları.',
      items: [
        {
          name: 'Tier Chest Token (Hyjal)',
          slot: 'Tier Göğüs Token',
          stats: 'Sınıf seti göğüs tokenları (The Wild King)',
          rarity: 'epic',
        },
        {
          name: 'Nordrassil Pinnacle Finale Gear',
          slot: 'Final Boss Loot',
          stats: 'Phase 1 Hyjal Summit en üst seviye silah ve aksesuar dropları',
          rarity: 'epic',
        },
      ],
    },
    bossMarkers: [
      { label: 'The Wild King', sublabel: 'Dire Laceration · %60 Ruh!', x: 50, y: 34, tone: 'boss' },
      { label: 'Wild Spirits (%60)', sublabel: 'DOKUNMA = WIPE!', x: 28, y: 54, tone: 'add' },
    ],
    zones: [
      { kind: 'circle', x: 38, y: 44, r: 7, tone: 'danger', label: 'Emen Havuz', dashed: true },
      { kind: 'circle', x: 50, y: 66, r: 16, tone: 'safe', label: 'Lazer / Ağ Spread Alanı', dashed: true },
    ],
    arrows: [
      { fromX: 33, fromY: 56, toX: 46, toY: 70, tone: 'danger', label: 'Ruhtan Kaç & Vur!' },
    ],
    slots: [
      { slotId: 't1', preferredRole: 'TANK', shortLabel: 'MT', duty: 'Ana Tank (Dire Laceration)', x: 50, y: 17 },
      { slotId: 't2', preferredRole: 'TANK', shortLabel: 'OT', duty: 'Bleed Taunt Swap', x: 40, y: 26 },
      { slotId: 'm1', preferredRole: 'MELEE', shortLabel: 'M1', duty: 'Silken Tomb + Lazer Çık', x: 44, y: 48 },
      { slotId: 'm2', preferredRole: 'MELEE', shortLabel: 'M2', duty: 'Silken Tomb + Lazer Çık', x: 56, y: 48 },
      { slotId: 'h1', preferredRole: 'HEALER', shortLabel: 'H1', duty: 'Dreamfall Mana #1', x: 38, y: 63 },
      { slotId: 'h2', preferredRole: 'HEALER', shortLabel: 'H2', duty: 'Dreamfall Mana #2', x: 50, y: 66 },
      { slotId: 'h3', preferredRole: 'HEALER', shortLabel: 'H3', duty: 'Dreamfall Mana #3', x: 62, y: 63 },
      { slotId: 'r1', preferredRole: 'RANGED', shortLabel: 'R1', duty: 'Wild Spirits & Ağ Burn', x: 25, y: 72 },
      { slotId: 'r2', preferredRole: 'RANGED', shortLabel: 'R2', duty: 'Wild Spirits & Ağ Burn', x: 50, y: 82 },
      { slotId: 'r3', preferredRole: 'RANGED', shortLabel: 'R3', duty: 'Wild Spirits & Ağ Burn', x: 75, y: 72 },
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
