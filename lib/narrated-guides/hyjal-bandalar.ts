import type { NarratedActorState, NarratedGuideConfig } from '@/lib/narrated-tactics-types'

const BASE_ACTORS: NarratedActorState[] = [
  { id: 'boss', role: 'boss', label: 'Bandalar', x: 64, y: 48, facingDeg: 0, scale: 1, visible: true },
  { id: 'mt1', role: 'mt', label: 'MT', x: 70, y: 48, scale: 1, visible: true },
  { id: 'ot1', role: 'ot', label: 'OT', x: 54, y: 48, scale: 1, visible: true },

  // 6 Melee stacked tightly behind Bandalar
  { id: 'm1', role: 'melee', x: 57, y: 43, visible: true },
  { id: 'm2', role: 'melee', x: 58, y: 46.5, visible: true },
  { id: 'm3', role: 'melee', x: 58, y: 50, visible: true },
  { id: 'm4', role: 'melee', x: 57, y: 53.5, visible: true },
  { id: 'm5', role: 'melee', x: 55.5, y: 44.5, visible: true },
  { id: 'm6', role: 'melee', x: 55.5, y: 51.5, visible: true },

  // 5 Healers stacked right behind Melee
  { id: 'h1', role: 'healer', x: 52, y: 42, visible: true },
  { id: 'h2', role: 'healer', x: 51.5, y: 45.5, visible: true },
  { id: 'h3', role: 'healer', x: 51.5, y: 50.5, visible: true },
  { id: 'h4', role: 'healer', x: 52, y: 54, visible: true },
  { id: 'h5', role: 'healer', x: 49.5, y: 48, visible: true },

  // 7 Ranged pre-spread >=10yd across West stone terrace
  { id: 'r1', role: 'ranged', x: 43, y: 27, visible: true },
  { id: 'r2', role: 'ranged', x: 35, y: 31, visible: true },
  { id: 'r3', role: 'ranged', x: 32, y: 42, visible: true },
  { id: 'r4', role: 'ranged', x: 32, y: 54, visible: true },
  { id: 'r5', role: 'ranged', x: 36, y: 65, visible: true },
  { id: 'r6', role: 'ranged', x: 44, y: 69, visible: true },
  { id: 'r7', role: 'ranged', x: 41, y: 48, visible: true },

  // 7 Treants (hidden until Force of Nature / Loop)
  { id: 'tr1', role: 'add', x: 43, y: 34, visible: false, scale: 0.4, opacity: 0 },
  { id: 'tr2', role: 'add', x: 45, y: 61, visible: false, scale: 0.4, opacity: 0 },
  { id: 'tr3', role: 'add', x: 38, y: 54, visible: false, scale: 0.4, opacity: 0 },
  { id: 'tr4', role: 'add', x: 56, y: 35, visible: false, scale: 0.4, opacity: 0 },
  { id: 'tr5', role: 'add', x: 55, y: 61, visible: false, scale: 0.4, opacity: 0 },
  { id: 'tr6', role: 'add', x: 36, y: 43, visible: false, scale: 0.4, opacity: 0 },
  { id: 'tr7', role: 'add', x: 47, y: 40, visible: false, scale: 0.4, opacity: 0 },
]

export const HYJAL_BANDALAR_NARRATED_GUIDE: NarratedGuideConfig = {
  bossId: 'hyjal-bandalar',
  raidId: 'hyjal',
  bossName: 'Bandalar, Summit Guardian',
  biomeLabel: 'Rootspire · Hyjal Summit (1. Boss)',
  arenaImage: '/images/raids/hyjal-summit/boss-bandalar.svg',
  audioUrl: '/audio/tactics/hyjal-bandalar-tr.mp3',
  totalDurationSec: 166.66,
  externalWowfUrl: 'https://www.wowfguides.com/hyjal-summit/#bandalar',
  baseActors: BASE_ACTORS,
  steps: [
    {
      id: 'intro',
      index: 1,
      title: 'Bandalar, Summit Guardian',
      shortSubtitle: 'Rootspire · 1. Boss · Sabit 60sn Döngü',
      startSec: 0,
      endSec: 19.7,
      fightTimeStartSec: 0,
      fightTimeEndSec: 12,
      bullets: [
        'Faz geçişi ve Enrage zamanlayıcısı yoktur — aynı ~60 saniyelik döngü tekrarlanır.',
        'Tek wipe sebebi: Treant dalgaları birikirken Heaven’s Wrath bombasının grupta patlamasıdır.',
        '2 Tank · 5 Healer · 13 DPS düzeni ile temiz kontrol sağlanır.',
      ],
      transcript:
        'Bandalar, Hyjal Zirvesi’nin ilk karşılaşmasıdır ve savaş boyunca enrage olmadan yaklaşık altmış saniyelik sabit bir döngüyle ilerler. Tek başına hiçbir yetenek öldürücü değildir; grubu yalnızca üst üste binen Treant dalgaları ve kalabalık içinde patlayan mavi bombalar wipe eder.',
      captions: [
        {
          startSec: 0,
          endSec: 9.6,
          text: 'Bandalar, Hyjal Zirvesi’nin ilk karşılaşmasıdır ve savaş boyunca enrage olmadan yaklaşık altmış saniyelik sabit bir döngüyle ilerler.',
        },
        {
          startSec: 9.6,
          endSec: 19.34,
          text: 'Tek başına hiçbir yetenek öldürücü değildir; grubu yalnızca üst üste binen Treant dalgaları ve kalabalık içinde patlayan mavi bombalar wipe eder.',
        },
      ],
      keyframes: [
        {
          u: 0,
          actors: {
            boss: { x: 64, y: 48, facingDeg: 0, scale: 1 },
          },
          zones: [
            { id: 'platform-focus', kind: 'ring', x: 50, y: 48, r: 32, tone: 'emerald', dashed: true, opacity: 0.45 },
          ],
        },
        {
          u: 0.5,
          actors: { boss: { scale: 1.04 } },
          zones: [
            { id: 'platform-focus', kind: 'ring', x: 50, y: 48, r: 33, tone: 'emerald', dashed: true, opacity: 0.6 },
          ],
        },
        {
          u: 1,
          actors: { boss: { scale: 1 } },
          zones: [
            { id: 'platform-focus', kind: 'ring', x: 50, y: 48, r: 32, tone: 'emerald', dashed: true, opacity: 0.4 },
          ],
        },
      ],
    },
    {
      id: 'positions',
      index: 2,
      title: 'Başlangıç Dizilimi',
      shortSubtitle: 'Doğu Kenar Tank · Arka Stack & Batı Spread',
      startSec: 19.7,
      endSec: 42.34,
      fightTimeStartSec: 0,
      fightTimeEndSec: 14,
      bullets: [
        'Ana Tank (1): Bandalar’ı platformun doğu kenarına çeker ve yüzünü dışa çevirir.',
        'Melee, Healer & Off-Tank (2): Hemen bossun arkasında sıkı toplanır — Treantlar doğal olarak melee üstüne yürür.',
        'Ranged DPS: Batı tarafında birbirinden 10+ yard ayrık dizilir; neredeyse hiç yer değiştirmeden vurur.',
      ],
      transcript:
        'Ana Tank bir, Bandalar’ı platformun doğu kenarına çeker ve yüzünü tamamen raid’den dışa çevirir. Melee, Healerlar ve Off-Tank iki bossun tam arkasında sıkı toplanır; böylece doğan Treantlar doğrudan cleave grubuna yürür. Ranged oyuncular ise batı yayında birbirinden on yard ayrık durarak maksimum hasar çıkarır.',
      captions: [
        {
          startSec: 19.7,
          endSec: 26.78,
          text: 'Ana Tank bir, Bandalar’ı platformun doğu kenarına çeker ve yüzünü tamamen raid’den dışa çevirir.',
        },
        {
          startSec: 26.78,
          endSec: 35.3,
          text: 'Melee, Healerlar ve Off-Tank iki bossun tam arkasında sıkı toplanır; böylece doğan Treantlar doğrudan cleave grubuna yürür.',
        },
        {
          startSec: 35.3,
          endSec: 41.98,
          text: 'Ranged oyuncular ise batı yayında birbirinden on yard ayrık durarak maksimum hasar çıkarır.',
        },
      ],
      keyframes: [
        {
          u: 0,
          actors: {
            boss: { x: 52, y: 48, facingDeg: 180 },
            mt1: { x: 50, y: 74 },
            ot1: { x: 48, y: 78 },
            m1: { x: 47, y: 76 },
            m2: { x: 49, y: 80 },
            m3: { x: 51, y: 78 },
            m4: { x: 52, y: 82 },
            m5: { x: 47, y: 82 },
            m6: { x: 53, y: 77 },
            h1: { x: 46, y: 84 },
            h2: { x: 48, y: 85 },
            h3: { x: 50, y: 85 },
            h4: { x: 52, y: 85 },
            h5: { x: 54, y: 84 },
            r1: { x: 46, y: 87 },
            r2: { x: 47, y: 88 },
            r3: { x: 49, y: 88 },
            r4: { x: 50, y: 88 },
            r5: { x: 51, y: 88 },
            r6: { x: 53, y: 88 },
            r7: { x: 54, y: 87 },
          },
          zones: [
            { id: 'east-tank', kind: 'circle', x: 67, y: 48, r: 8, tone: 'gold', label: 'MT Doğu Kenar', dashed: true, opacity: 0.7 },
          ],
        },
        {
          u: 0.45,
          actors: {
            boss: { x: 64, y: 48, facingDeg: 0 },
            mt1: { x: 70, y: 48 },
            ot1: { x: 54, y: 48 },
            m1: { x: 57, y: 43 },
            m2: { x: 58, y: 46.5 },
            m3: { x: 58, y: 50 },
            m4: { x: 57, y: 53.5 },
            m5: { x: 55.5, y: 44.5 },
            m6: { x: 55.5, y: 51.5 },
          },
          zones: [
            { id: 'stack-ring', kind: 'circle', x: 54.5, y: 48, r: 9.5, tone: 'emerald', label: 'Melee + Heal Stack', dashed: true, opacity: 0.75 },
          ],
        },
        {
          u: 0.9,
          actors: {
            h1: { x: 52, y: 42 },
            h2: { x: 51.5, y: 45.5 },
            h3: { x: 51.5, y: 50.5 },
            h4: { x: 52, y: 54 },
            h5: { x: 49.5, y: 48 },
            r1: { x: 43, y: 27 },
            r2: { x: 35, y: 31 },
            r3: { x: 32, y: 42 },
            r4: { x: 32, y: 54 },
            r5: { x: 36, y: 65 },
            r6: { x: 44, y: 69 },
            r7: { x: 41, y: 48 },
          },
          zones: [
            { id: 'stack-ring', kind: 'circle', x: 54.5, y: 48, r: 9.5, tone: 'emerald', label: 'Melee + Heal Stack', dashed: true, opacity: 0.75 },
            { id: 'ranged-arc', kind: 'ring', x: 37, y: 48, r: 22, tone: 'blue', label: 'Ranged 10yd Spread', dashed: true, opacity: 0.65 },
          ],
        },
      ],
    },
    {
      id: 'wild-slash',
      index: 3,
      title: 'Wild Slash (Ön Koni)',
      shortSubtitle: '14. sn & her ~20sn · 15yd · ~4.000 Nature',
      startSec: 42.34,
      endSec: 61.3,
      fightTimeStartSec: 14,
      fightTimeEndSec: 20,
      bullets: [
        'İlk vuruş 0:14’te gelir, ardından her 20 saniyede bir tekrarlanır.',
        '1 saniyelik cast sonrası önündeki 15 yardlık koniye ~4.000–5.311 Nature hasarı vurur.',
        'Tank için güvenlidir ancak diğer oyuncuları tekler — tank dışında kimse öne geçmez.',
      ],
      transcript:
        'On dördüncü saniyede başlayan Wild Slash, bir saniyelik hazırlığın ardından Bandalar’ın on beş yard önündeki koniye ağır doğa hasarı vurur. Yaklaşık her yirmi saniyede bir tekrarlanan bu vuruş tank için güvenlidir, fakat ön açıda kalan diğer oyuncuları tek seferde öldürebilir.',
      captions: [
        {
          startSec: 42.34,
          endSec: 51.6,
          text: 'On dördüncü saniyede başlayan Wild Slash, bir saniyelik hazırlığın ardından Bandalar’ın on beş yard önündeki koniye ağır doğa hasarı vurur.',
        },
        {
          startSec: 51.6,
          endSec: 60.94,
          text: 'Yaklaşık her yirmi saniyede bir tekrarlanan bu vuruş tank için güvenlidir, fakat ön açıda kalan diğer oyuncuları tek seferde öldürebilir.',
        },
      ],
      castBar: {
        spellName: 'Wild Slash',
        durationSec: 1.0,
        startU: 0.15,
        endU: 0.48,
        tone: 'danger',
      },
      popups: [{ x: 70, y: 42, text: '-4.000 Nature', tone: 'danger', startU: 0.48, endU: 0.85 }],
      keyframes: [
        {
          u: 0,
          actors: { boss: { x: 64, y: 48, facingDeg: 0, scale: 1 } },
          zones: [
            { id: 'ws-cone', kind: 'cone', x: 64, y: 48, angleDeg: 0, spreadDeg: 70, length: 19, tone: 'danger', label: 'Wild Slash (15yd)', opacity: 0.25 },
          ],
        },
        {
          u: 0.48,
          actors: { boss: { scale: 1.12 }, mt1: { glowing: 'gold' } },
          zones: [
            { id: 'ws-cone', kind: 'cone', x: 64, y: 48, angleDeg: 0, spreadDeg: 70, length: 19, tone: 'danger', label: 'Wild Slash (15yd)', opacity: 0.95 },
          ],
        },
        {
          u: 0.9,
          actors: { boss: { scale: 1 }, mt1: { glowing: null } },
          zones: [
            { id: 'ws-cone', kind: 'cone', x: 64, y: 48, angleDeg: 0, spreadDeg: 70, length: 19, tone: 'danger', label: 'Wild Slash (15yd)', opacity: 0.35 },
          ],
        },
      ],
    },
    {
      id: 'force-of-nature',
      index: 4,
      title: 'Force of Nature (7 Treant)',
      shortSubtitle: '20. sn’de başlar · 10sn kanal · 7 Add',
      startSec: 61.3,
      endSec: 84.36,
      fightTimeStartSec: 20,
      fightTimeEndSec: 42,
      bullets: [
        '0:20’de başlayan 10 saniyelik kanal boyunca raid içine sırayla 7 Treant doğar.',
        'Off-Tank (2) hepsini toplayıp cleave/AoE için melee grubunun üstüne taşır.',
        'İlk agro alan oyuncu beklemeden Treant’ı Off-Tank’a ve melee yığınına getirir.',
      ],
      transcript:
        'Yirminci saniyede Bandalar Force of Nature kanalını açar ve on saniye içinde raid çevresine sırayla yedi adet Treant doğar. Off-Tank iki hızla Treantları toplayıp melee grubunun üstüne getirir; ilk agro alan oyuncular da hedefi doğrudan cleave alanına çeker. Yeni dalga gelmeden önce tüm Treantların eritilmesi şarttır.',
      captions: [
        {
          startSec: 61.3,
          endSec: 70.03,
          text: 'Yirminci saniyede Bandalar Force of Nature kanalını açar ve on saniye içinde raid çevresine sırayla yedi adet Treant doğar.',
        },
        {
          startSec: 70.03,
          endSec: 79.01,
          text: 'Off-Tank iki hızla Treantları toplayıp melee grubunun üstüne getirir; ilk agro alan oyuncular da hedefi doğrudan cleave alanına çeker.',
        },
        {
          startSec: 79.01,
          endSec: 84,
          text: 'Yeni dalga gelmeden önce tüm Treantların eritilmesi şarttır.',
        },
      ],
      castBar: {
        spellName: 'Force of Nature',
        durationSec: 10.0,
        startU: 0.05,
        endU: 0.55,
        tone: 'emerald',
        isChannel: true,
      },
      dispelBeams: [
        { fromActorId: 'ot1', toActorId: 'm2', tone: 'gold', startU: 0.35, endU: 0.72, label: 'OT Cleave’e Çeker' },
      ],
      keyframes: [
        {
          u: 0,
          actors: {
            ot1: { x: 54, y: 48, glowing: 'gold' },
            tr1: { x: 43, y: 34, visible: true, scale: 0.5, opacity: 0.2 },
            tr2: { x: 45, y: 61, visible: true, scale: 0.5, opacity: 0.2 },
            tr3: { x: 38, y: 54, visible: true, scale: 0.5, opacity: 0.2 },
            tr4: { x: 56, y: 35, visible: true, scale: 0.5, opacity: 0.2 },
            tr5: { x: 55, y: 61, visible: true, scale: 0.5, opacity: 0.2 },
            tr6: { x: 36, y: 43, visible: true, scale: 0.5, opacity: 0.2 },
            tr7: { x: 47, y: 40, visible: true, scale: 0.5, opacity: 0.2 },
          },
          zones: [
            { id: 'cleave-zone', kind: 'circle', x: 57, y: 48, r: 7.5, tone: 'gold', label: 'AoE / Cleave Noktası', dashed: true, opacity: 0.55 },
          ],
        },
        {
          u: 0.35,
          actors: {
            ot1: { x: 46, y: 44 },
            tr1: { x: 45, y: 37, scale: 1.05, opacity: 1 },
            tr2: { x: 48, y: 58, scale: 1.05, opacity: 1 },
            tr3: { x: 42, y: 52, scale: 1.05, opacity: 1 },
            tr4: { x: 55, y: 38, scale: 1.05, opacity: 1 },
            tr5: { x: 55, y: 58, scale: 1.05, opacity: 1 },
            tr6: { x: 41, y: 45, scale: 1.05, opacity: 1 },
            tr7: { x: 48, y: 43, scale: 1.05, opacity: 1 },
          },
          zones: [
            { id: 'cleave-zone', kind: 'circle', x: 57, y: 48, r: 8.5, tone: 'gold', label: 'AoE / Cleave Noktası', dashed: true, opacity: 0.85 },
          ],
        },
        {
          u: 0.72,
          actors: {
            ot1: { x: 55, y: 48 },
            tr1: { x: 57, y: 45, scale: 1, opacity: 1 },
            tr2: { x: 57, y: 51, scale: 1, opacity: 1 },
            tr3: { x: 56, y: 48, scale: 1, opacity: 1 },
            tr4: { x: 58, y: 44, scale: 1, opacity: 1 },
            tr5: { x: 58, y: 52, scale: 1, opacity: 1 },
            tr6: { x: 55, y: 46, scale: 1, opacity: 1 },
            tr7: { x: 55, y: 50, scale: 1, opacity: 1 },
          },
          zones: [
            { id: 'cleave-zone', kind: 'circle', x: 57, y: 48, r: 9, tone: 'danger', label: '7 Treant Cleave!', opacity: 0.9 },
          ],
        },
        {
          u: 0.96,
          actors: {
            ot1: { x: 54, y: 48, glowing: null },
            tr1: { scale: 0.1, opacity: 0, visible: false },
            tr2: { scale: 0.1, opacity: 0, visible: false },
            tr3: { scale: 0.1, opacity: 0, visible: false },
            tr4: { scale: 0.1, opacity: 0, visible: false },
            tr5: { scale: 0.1, opacity: 0, visible: false },
            tr6: { scale: 0.1, opacity: 0, visible: false },
            tr7: { scale: 0.1, opacity: 0, visible: false },
          },
          zones: [
            { id: 'cleave-zone', kind: 'circle', x: 57, y: 48, r: 7, tone: 'emerald', opacity: 0.2 },
          ],
        },
      ],
    },
    {
      id: 'entangling-roots',
      index: 5,
      title: 'Entangling Roots (5 Köklenme)',
      shortSubtitle: '49. sn’de · 5 Rastgele Oyuncu · 9sn Kilit',
      startSec: 84.36,
      endSec: 102.53,
      fightTimeStartSec: 49,
      fightTimeEndSec: 52,
      bullets: [
        '0:49 civarında 5 rastgele oyuncuyu 9 saniyeliğine yere sabitler (Magic efekti).',
        'Köklenme tek başına ciddi hasar vermez ve tehlike yaratmaz.',
        'Asıl tuzak: 3 saniye sonra gelecek Heaven’s Wrath bombası alan oyuncuların kaçmasını engeller!',
      ],
      transcript:
        'Kırk dokuzuncu saniyede Entangling Roots beş rastgele oyuncuyu dokuz saniyeliğine yere sabitler. Köklenme tek başına zararlı değildir; ancak yalnızca üç saniye sonra gelecek mavi bombayı alan oyuncunun kaçmasını engellediği için ölümcül bir tuzak oluşturur.',
      captions: [
        {
          startSec: 84.36,
          endSec: 91.22,
          text: 'Kırk dokuzuncu saniyede Entangling Roots beş rastgele oyuncuyu dokuz saniyeliğine yere sabitler.',
        },
        {
          startSec: 91.22,
          endSec: 102.17,
          text: 'Köklenme tek başına zararlı değildir; ancak yalnızca üç saniye sonra gelecek mavi bombayı alan oyuncunun kaçmasını engellediği için ölümcül bir tuzak oluşturur.',
        },
      ],
      castBar: {
        spellName: 'Entangling Roots',
        durationSec: 3.0,
        startU: 0.05,
        endU: 0.35,
        tone: 'emerald',
      },
      popups: [{ x: 58, y: 40, text: '5 Oyuncu Köklenmiş!', tone: 'emerald', startU: 0.35, endU: 0.9 }],
      keyframes: [
        {
          u: 0,
          actors: {
            m2: { rooted: false },
            m4: { rooted: false },
            h2: { rooted: false },
            r2: { rooted: false },
            r5: { rooted: false },
          },
          zones: [],
        },
        {
          u: 0.35,
          actors: {
            m2: { rooted: true },
            m4: { rooted: true },
            h2: { rooted: true },
            r2: { rooted: true },
            r5: { rooted: true },
          },
          zones: [
            { id: 'roots-alert', kind: 'ring', x: 54, y: 48, r: 10, tone: 'emerald', label: 'Magic Roots (9sn)', dashed: true, opacity: 0.75 },
          ],
        },
        {
          u: 1,
          actors: {
            m2: { rooted: true },
            m4: { rooted: true },
            h2: { rooted: true },
            r2: { rooted: true },
            r5: { rooted: true },
          },
          zones: [
            { id: 'roots-alert', kind: 'ring', x: 54, y: 48, r: 10, tone: 'emerald', label: 'Magic Roots (9sn)', dashed: true, opacity: 0.75 },
          ],
        },
      ],
    },
    {
      id: 'heavens-wrath',
      index: 6,
      title: "Heaven's Wrath (Mavi Bomba)",
      shortSubtitle: '52. sn · 3 Hedef · 6sn Geri Sayım · 10yd',
      startSec: 102.53,
      endSec: 127.22,
      fightTimeStartSec: 52,
      fightTimeEndSec: 63,
      bullets: [
        'Köklenmeden 3 saniye sonra 3 oyuncu mavi parlar ve 6 saniyelik bomba geri sayımı başlar.',
        'Healerlar ÖNCELİKLE hem köklü hem mavi parlayan oyuncuyu Magic dispel ile kurtarır!',
        'İşaretli 3 oyuncu ayrı kenarlara 10+ yard koşar (~2.200–2.980 Nature patlama, çakışırsa öldürür).',
      ],
      transcript:
        'Köklenmeden üç saniye sonra üç oyuncu mavi parlar ve altı saniyelik Heaven’s Wrath geri sayımı başlar. Healerların bir numaralı görevi, hem köklü hem de mavi parlayan oyuncuyu ilk sırada dispellemek ve serbest bırakmaktır. Üç işaretli oyuncu gruptan ve birbirinden en az on yard uzağa koşar, patlama sonrası hemen pozisyonuna döner.',
      captions: [
        {
          startSec: 102.53,
          endSec: 110.33,
          text: 'Köklenmeden üç saniye sonra üç oyuncu mavi parlar ve altı saniyelik Heaven’s Wrath geri sayımı başlar.',
        },
        {
          startSec: 110.33,
          endSec: 118.75,
          text: 'Healerların bir numaralı görevi, hem köklü hem de mavi parlayan oyuncuyu ilk sırada dispellemek ve serbest bırakmaktır.',
        },
        {
          startSec: 118.75,
          endSec: 126.86,
          text: 'Üç işaretli oyuncu gruptan ve birbirinden en az on yard uzağa koşar, patlama sonrası hemen pozisyonuna döner.',
        },
      ],
      castBar: {
        spellName: "Heaven's Wrath (6sn)",
        durationSec: 6.0,
        startU: 0.08,
        endU: 0.72,
        tone: 'blue',
      },
      dispelBeams: [
        { fromActorId: 'h1', toActorId: 'm2', tone: 'gold', startU: 0.16, endU: 0.36, label: 'ÖNCELİK DISPEL!' },
      ],
      popups: [
        { x: 55, y: 40, text: 'DISPEL!', tone: 'gold', startU: 0.22, endU: 0.42 },
        { x: 46, y: 20, text: '-2.200', tone: 'blue', startU: 0.72, endU: 0.88 },
        { x: 54, y: 74, text: '-2.200', tone: 'blue', startU: 0.72, endU: 0.88 },
        { x: 32, y: 58, text: '-2.200', tone: 'blue', startU: 0.72, endU: 0.88 },
      ],
      keyframes: [
        {
          u: 0,
          actors: {
            m2: { x: 58, y: 46.5, rooted: true, glowing: 'blue', scale: 1.45 },
            h4: { x: 52, y: 54, glowing: 'blue', scale: 1.45 },
            r4: { x: 32, y: 54, glowing: 'blue', scale: 1.45 },
            m4: { rooted: true },
            h2: { rooted: true },
            r2: { rooted: true },
            r5: { rooted: true },
          },
          zones: [
            { id: 'hw-1', kind: 'ring', x: 58, y: 46.5, r: 9.5, tone: 'blue', dashed: true, opacity: 0.75 },
            { id: 'hw-2', kind: 'ring', x: 52, y: 54, r: 9.5, tone: 'blue', dashed: true, opacity: 0.75 },
            { id: 'hw-3', kind: 'ring', x: 32, y: 54, r: 9.5, tone: 'blue', dashed: true, opacity: 0.75 },
          ],
        },
        {
          u: 0.34,
          actors: {
            m2: { x: 56, y: 40, rooted: false, glowing: 'blue', scale: 1.45 },
            h4: { x: 53, y: 63, glowing: 'blue', scale: 1.45 },
            r4: { x: 31, y: 58, glowing: 'blue', scale: 1.45 },
          },
          zones: [
            { id: 'hw-1', kind: 'ring', x: 56, y: 40, r: 9.5, tone: 'blue', dashed: true, opacity: 0.8 },
            { id: 'hw-2', kind: 'ring', x: 53, y: 63, r: 9.5, tone: 'blue', dashed: true, opacity: 0.8 },
            { id: 'hw-3', kind: 'ring', x: 31, y: 58, r: 9.5, tone: 'blue', dashed: true, opacity: 0.8 },
          ],
        },
        {
          u: 0.68,
          actors: {
            m2: { x: 46, y: 22, rooted: false, glowing: 'blue', scale: 1.5 },
            h4: { x: 54, y: 74, glowing: 'blue', scale: 1.5 },
            r4: { x: 31, y: 60, glowing: 'blue', scale: 1.5 },
          },
          zones: [
            { id: 'hw-1', kind: 'circle', x: 46, y: 22, r: 10.5, tone: 'blue', label: '10yd Kenar', opacity: 0.9 },
            { id: 'hw-2', kind: 'circle', x: 54, y: 74, r: 10.5, tone: 'blue', label: '10yd Kenar', opacity: 0.9 },
            { id: 'hw-3', kind: 'circle', x: 31, y: 60, r: 10.5, tone: 'blue', label: '10yd Kenar', opacity: 0.9 },
          ],
        },
        {
          u: 0.8,
          actors: {
            m2: { x: 46, y: 22, glowing: null, scale: 1.05 },
            h4: { x: 54, y: 74, glowing: null, scale: 1.05 },
            r4: { x: 31, y: 60, glowing: null, scale: 1.05 },
            m4: { rooted: false },
            h2: { rooted: false },
            r2: { rooted: false },
            r5: { rooted: false },
          },
          zones: [
            { id: 'hw-1', kind: 'circle', x: 46, y: 22, r: 13, tone: 'blue', opacity: 0.2 },
            { id: 'hw-2', kind: 'circle', x: 54, y: 74, r: 13, tone: 'blue', opacity: 0.2 },
            { id: 'hw-3', kind: 'circle', x: 31, y: 60, r: 13, tone: 'blue', opacity: 0.2 },
          ],
        },
        {
          u: 0.98,
          actors: {
            m2: { x: 58, y: 46.5, scale: 1 },
            h4: { x: 52, y: 54, scale: 1 },
            r4: { x: 32, y: 54, scale: 1 },
          },
          zones: [],
        },
      ],
    },
    {
      id: 'thorns-aura',
      index: 7,
      title: 'Thorns Aura (Melee Baskısı)',
      shortSubtitle: 'Pasif Sürekli Aura · Melee Yansıtma',
      startSec: 127.22,
      endSec: 146.38,
      fightTimeStartSec: 64,
      fightTimeEndSec: 75,
      bullets: [
        'Bandalar’a yapılan her yakın dövüş vuruşu saldırgana doğa hasarı yansıtır (~70–146/vuruş).',
        'Savaş boyunca toplanan en yüksek kümülatif raid hasarını melee grubu alır.',
        'Healerlar melee stack’e kesintisiz HoT, Chain Heal ve Prayer of Mending döndürür.',
      ],
      transcript:
        'Savaş boyunca Bandalar üzerindeki Thorns Aura her yakın dövüş vuruşunda melee oyunculara sürekli doğa hasarı yansıtır. Karşılaşmadaki toplam raid hasarının büyük bölümü bu auralardan geldiği için healerların melee grubu üzerinde kesintisiz alan ve HoT iyileştirmesi tutması gerekir.',
      captions: [
        {
          startSec: 127.22,
          endSec: 135.24,
          text: 'Savaş boyunca Bandalar üzerindeki Thorns Aura her yakın dövüş vuruşunda melee oyunculara sürekli doğa hasarı yansıtır.',
        },
        {
          startSec: 135.24,
          endSec: 146.02,
          text: 'Karşılaşmadaki toplam raid hasarının büyük bölümü bu auralardan geldiği için healerların melee grubu üzerinde kesintisiz alan ve HoT iyileştirmesi tutması gerekir.',
        },
      ],
      dispelBeams: [
        { fromActorId: 'h2', toActorId: 'm2', tone: 'emerald', startU: 0.25, endU: 0.85, label: 'Sürekli Melee HoT' },
        { fromActorId: 'h3', toActorId: 'm3', tone: 'emerald', startU: 0.35, endU: 0.9 },
      ],
      popups: [
        { x: 58, y: 42, text: '-70', tone: 'danger', startU: 0.15, endU: 0.5 },
        { x: 58, y: 52, text: '-70', tone: 'danger', startU: 0.4, endU: 0.75 },
        { x: 52, y: 46, text: '+HoT / CoH', tone: 'emerald', startU: 0.55, endU: 0.92 },
      ],
      keyframes: [
        {
          u: 0,
          actors: { boss: { glowing: 'emerald' } },
          zones: [
            { id: 'thorns-ring', kind: 'ring', x: 64, y: 48, r: 9.5, tone: 'emerald', label: 'Thorns Aura', opacity: 0.75 },
          ],
        },
        {
          u: 0.5,
          actors: { boss: { glowing: 'emerald', scale: 1.05 } },
          zones: [
            { id: 'thorns-ring', kind: 'ring', x: 64, y: 48, r: 10.5, tone: 'emerald', label: 'Thorns Aura', opacity: 0.95 },
            { id: 'heal-wave', kind: 'circle', x: 55, y: 48, r: 9, tone: 'emerald', label: 'Grup İyileştirme', dashed: true, opacity: 0.7 },
          ],
        },
        {
          u: 1,
          actors: { boss: { glowing: null, scale: 1 } },
          zones: [
            { id: 'thorns-ring', kind: 'ring', x: 64, y: 48, r: 9.5, tone: 'emerald', opacity: 0.35 },
          ],
        },
      ],
    },
    {
      id: 'loop-summary',
      index: 8,
      title: '60 Saniyelik Döngü & Özet',
      shortSubtitle: '1:21 Yeni Dalga · Aynı Ritimle Kill',
      startSec: 146.38,
      endSec: 166.66,
      fightTimeStartSec: 81,
      fightTimeEndSec: 96,
      bullets: [
        '1:21’de yeni Treant dalgasıyla 60 saniyelik döngü birebir başa sarar.',
        'MT doğuda yüzü dışa sabit · OT tüm Treantları cleave’e çeker.',
        'Önce bombalı kökü dispelle · 3 mavi bombayı 10 yard dışa çıkar · Boss düşene kadar tekrarla.',
      ],
      transcript:
        'Bir dakika yirmi birinci saniyede ikinci Force of Nature dalgasıyla altmış saniyelik döngü baştan başlar. Özetle: Ana tank yüzü dışa bakar, yedi Treant melee grubuna çekilir, mavi bombalı köklü oyuncu ilk sırada dispellenir ve bombacılar on yard kenara açılarak Bandalar temizce indirilir.',
      captions: [
        {
          startSec: 146.38,
          endSec: 154.06,
          text: 'Bir dakika yirmi birinci saniyede ikinci Force of Nature dalgasıyla altmış saniyelik döngü baştan başlar.',
        },
        {
          startSec: 154.06,
          endSec: 166.66,
          text: 'Özetle: Ana tank yüzü dışa bakar, yedi Treant melee grubuna çekilir, mavi bombalı köklü oyuncu ilk sırada dispellenir ve bombacılar on yard kenara açılarak Bandalar temizce indirilir.',
        },
      ],
      castBar: {
        spellName: 'Force of Nature (2. Döngü)',
        durationSec: 10.0,
        startU: 0.05,
        endU: 0.45,
        tone: 'emerald',
        isChannel: true,
      },
      dispelBeams: [
        { fromActorId: 'h1', toActorId: 'm2', tone: 'gold', startU: 0.48, endU: 0.65, label: 'Dispel' },
      ],
      keyframes: [
        {
          u: 0,
          actors: {
            ot1: { x: 46, y: 45, glowing: 'gold' },
            tr1: { x: 45, y: 38, visible: true, scale: 1, opacity: 1 },
            tr2: { x: 45, y: 58, visible: true, scale: 1, opacity: 1 },
            tr3: { x: 42, y: 48, visible: true, scale: 1, opacity: 1 },
          },
          zones: [
            { id: 'ws-cone', kind: 'cone', x: 64, y: 48, angleDeg: 0, spreadDeg: 70, length: 18, tone: 'danger', opacity: 0.35 },
          ],
        },
        {
          u: 0.42,
          actors: {
            ot1: { x: 55, y: 48, glowing: null },
            tr1: { x: 57, y: 46, scale: 0.3, opacity: 0, visible: false },
            tr2: { x: 57, y: 50, scale: 0.3, opacity: 0, visible: false },
            tr3: { x: 56, y: 48, scale: 0.3, opacity: 0, visible: false },
            m2: { rooted: true, glowing: 'blue', scale: 1.4 },
            r4: { glowing: 'blue', scale: 1.4 },
          },
          zones: [
            { id: 'ws-cone', kind: 'cone', x: 64, y: 48, angleDeg: 0, spreadDeg: 70, length: 18, tone: 'danger', label: 'Wild Slash (Dışa)', opacity: 0.55 },
          ],
        },
        {
          u: 0.72,
          actors: {
            m2: { x: 46, y: 22, rooted: false, glowing: 'blue', scale: 1.45 },
            r4: { x: 31, y: 60, glowing: 'blue', scale: 1.45 },
          },
          zones: [
            { id: 'hw-a', kind: 'circle', x: 46, y: 22, r: 9.5, tone: 'blue', opacity: 0.75 },
            { id: 'hw-b', kind: 'circle', x: 31, y: 60, r: 9.5, tone: 'blue', opacity: 0.75 },
          ],
        },
        {
          u: 1,
          actors: {
            m2: { x: 58, y: 46.5, glowing: null, scale: 1 },
            r4: { x: 32, y: 54, glowing: null, scale: 1 },
          },
          zones: [
            { id: 'ws-cone', kind: 'cone', x: 64, y: 48, angleDeg: 0, spreadDeg: 70, length: 18, tone: 'danger', opacity: 0.25 },
          ],
        },
      ],
    },
  ],
}
