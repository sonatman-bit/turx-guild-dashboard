import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const ONYXIA_P1_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "onyxia-phase1",
  "raidId": "onyxia",
  "bossName": "Onyxia's Lair",
  "biomeLabel": "Onyxia's Lair · 3 Faz",
  "arenaImage": "/images/raids/onyxia/arena-onyxia-v3.svg?v=3",
  "audioUrl": "/audio/tactics/onyxia-full-tr.mp3?v=3",
  "totalDurationSec": 126.72,
  "externalWowfUrl": "https://www.wowfguides.com/onyxias-lair/",
  "tokenScale": 0.82,
  "initialStepIndex": 0,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "dragon",
      "label": "Onyxia",
      "x": 50,
      "y": 18,
      "facingDeg": -90,
      "scale": 1.22,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 11,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 26,
      "y": 46,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 42,
      "y": 21,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 42,
      "y": 25,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 41,
      "y": 29,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 43,
      "y": 31,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 40,
      "y": 24,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 39,
      "y": 28,
      "visible": true
    },
    {
      "id": "m7",
      "role": "melee",
      "x": 42,
      "y": 33,
      "visible": true
    },
    {
      "id": "m8",
      "role": "melee",
      "x": 44,
      "y": 27,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 33,
      "y": 28,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 32,
      "y": 34,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 33,
      "y": 40,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 34,
      "y": 46,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 28,
      "y": 26,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 27,
      "y": 32,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 26,
      "y": 38,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 29,
      "y": 44,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 30,
      "y": 50,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 33,
      "y": 54,
      "visible": true
    },
    {
      "id": "g1",
      "role": "add",
      "label": "Guard 1",
      "x": 44,
      "y": 78,
      "visible": false,
      "scale": 0.72,
      "opacity": 0
    },
    {
      "id": "g2",
      "role": "add",
      "label": "Guard 2",
      "x": 56,
      "y": 78,
      "visible": false,
      "scale": 0.72,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Onyxia",
      "shortSubtitle": "3 faz · Sol yan güvenli · Ön ve kuyruk yasak",
      "stepBannerTitle": "Onyxia",
      "startSec": 0,
      "endSec": 9.48,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "%100–65 Yer · %65–40 Hava · %40–0 Fear’lı Yer Fazı.",
        "En büyük hasar ön nefes ve kuyruk darbesinden gelir."
      ],
      "transcript": "Onyxia üç fazlı bir ejderhadır: yüzde altmış beşe kadar yerde, kırka kadar havada ve sonra korku dalgalı son yer fazı.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 8.57,
          "text": "Onyxia üç fazlı bir ejderhadır: yüzde altmış beşe kadar yerde, kırka kadar havada ve sonra korku dalgalı son yer fazı."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1
          }
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Pozisyonlar",
      "shortSubtitle": "Yüzü kuzey duvara, raid sol kanatta",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 9.48,
      "endSec": 20.33,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "Raid sol duvardan girer; MT ortadan koşup kuzey duvara çevirir.",
        "Melee sol yanında, ranged/healer aynı tarafta daha geride.",
        "Asla önünde veya arkasında durmayın."
      ],
      "transcript": "Raid sol duvardan içeri girer. Ana tank Onyxia’yı kuzey arka duvara çekip yüzünü duvara çevirir; tüm ekip sol yanındadır.",
      "captions": [
        {
          "startSec": 9.48,
          "endSec": 19.42,
          "text": "Raid sol duvardan içeri girer. Ana tank Onyxia’yı kuzey arka duvara çekip yüzünü duvara çevirir; tüm ekip sol yanındadır."
        }
      ],
      "arrows": [
        {
          "fromX": 30,
          "fromY": 78,
          "toX": 30,
          "toY": 36,
          "tone": "blue",
          "dashed": true,
          "label": "Raid Sol Duvardan",
          "startU": 0.1,
          "endU": 0.65
        },
        {
          "fromX": 50,
          "fromY": 50,
          "toX": 50,
          "toY": 18,
          "tone": "gold",
          "label": "MT Kuzey Duvara",
          "startU": 0.15,
          "endU": 0.8
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 46,
            "zoom": 1.05
          }
        }
      ]
    },
    {
      "id": "breath",
      "index": 3,
      "title": "Flame Breath",
      "shortSubtitle": "2sn ön koni (~7.000) & Wing Buffet",
      "stepBannerTitle": "Flame Breath",
      "startSec": 20.33,
      "endSec": 31.13,
      "fightTimeStartSec": 14,
      "fightTimeEndSec": 26,
      "bullets": [
        "Cast başlayınca tanka kalkan atın.",
        "Tankın sırtı duvardayken Wing Buffet geri itemez."
      ],
      "transcript": "Flame Breath iki saniyelik castte tanka yedi bine kadar vurur; cast başlayınca kalkan atın. Wing Buffet itişini ise arka duvar durdurur.",
      "captions": [
        {
          "startSec": 20.33,
          "endSec": 30.22,
          "text": "Flame Breath iki saniyelik castte tanka yedi bine kadar vurur; cast başlayınca kalkan atın. Wing Buffet itişini ise arka duvar durdurur."
        }
      ],
      "castBar": {
        "spellName": "Flame Breath (~7.000)",
        "durationSec": 2,
        "startU": 0.1,
        "endU": 0.55,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 50,
          "y": 8,
          "text": "Cast Başlarken Kalkan At!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 24,
            "zoom": 1.25
          },
          "zones": [
            {
              "id": "fb",
              "kind": "cone",
              "x": 50,
              "y": 18,
              "angleDeg": -90,
              "spreadDeg": 75,
              "length": 16,
              "tone": "danger",
              "label": "Flame Breath",
              "startU": 0.15,
              "endU": 0.82
            }
          ]
        }
      ]
    },
    {
      "id": "tail",
      "index": 4,
      "title": "Tail Sweep",
      "shortSubtitle": "Arka koni yasak · Yan mağara yumurtaları",
      "stepBannerTitle": "Tail Sweep",
      "startSec": 31.13,
      "endSec": 41.5,
      "fightTimeStartSec": 26,
      "fightTimeEndSec": 38,
      "bullets": [
        "Arkadakileri odanın öbür ucuna fırlatır.",
        "Yan mağaralara düşen 10–20 whelp yumurtasını kırar!"
      ],
      "transcript": "Tail Sweep arkasındaki herkesi yan mağaralara doğru fırlatır. Mağaradaki yumurtalar kırılırsa bir anda yirmi yavru ejderha uyanır.",
      "captions": [
        {
          "startSec": 31.13,
          "endSec": 40.58,
          "text": "Tail Sweep arkasındaki herkesi yan mağaralara doğru fırlatır. Mağaradaki yumurtalar kırılırsa bir anda yirmi yavru ejderha uyanır."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 30,
          "toX": 19,
          "toY": 48,
          "tone": "danger",
          "dashed": true,
          "label": "Yumurtaları Uyandırır!",
          "startU": 0.35,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 46,
            "y": 40,
            "zoom": 1.08
          },
          "zones": [
            {
              "id": "ts",
              "kind": "cone",
              "x": 50,
              "y": 18,
              "angleDeg": 90,
              "spreadDeg": 58,
              "length": 24,
              "tone": "danger",
              "label": "Tail Sweep (Yasak)",
              "startU": 0.1,
              "endU": 0.85
            },
            {
              "id": "egL",
              "kind": "circle",
              "x": 14,
              "y": 51,
              "r": 7.5,
              "tone": "gold",
              "dashed": true,
              "label": "Yumurta Mağarası",
              "startU": 0.35,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "air",
      "index": 5,
      "title": "Faz 2: Hava (%65)",
      "shortSubtitle": "Ortada uçar · İki mağaradan whelp dalgası",
      "stepBannerTitle": "Faz 2: Hava (%65)",
      "startSec": 41.5,
      "endSec": 55.87,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 75,
      "bullets": [
        "%65’te havalanır; iki yan mağaradan whelpler çıkar.",
        "OT whelpleri toplayıp AoE’ye verir; ranged Onyxia’yı vurur."
      ],
      "transcript": "Yüzde altmış beşte Onyxia havalanır. İki yan mağaradan yavrular çıkar; off-tank onları toplar ve AoE ile temizlenir. Ranged Onyxia’ya devam eder.",
      "captions": [
        {
          "startSec": 41.5,
          "endSec": 54.96,
          "text": "Yüzde altmış beşte Onyxia havalanır. İki yan mağaradan yavrular çıkar; off-tank onları toplar ve AoE ile temizlenir. Ranged Onyxia’ya devam eder."
        }
      ],
      "healthBars": [
        {
          "title": "Onyxia",
          "startPct": 68,
          "endPct": 62,
          "thresholdPct": 65,
          "thresholdLabel": "%65: Havalanır!",
          "tone": "gold",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "arrows": [
        {
          "fromX": 18,
          "fromY": 50,
          "toX": 38,
          "toY": 52,
          "tone": "danger",
          "dashed": true,
          "label": "Whelp AoE",
          "startU": 0.25,
          "endU": 0.9
        },
        {
          "fromX": 82,
          "fromY": 50,
          "toX": 62,
          "toY": 52,
          "tone": "danger",
          "dashed": true,
          "label": "Whelp AoE",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1
          },
          "actors": {
            "boss": {
              "x": 50,
              "y": 48,
              "facingDeg": 90,
              "scale": 1.15
            }
          }
        }
      ]
    },
    {
      "id": "guards",
      "index": 6,
      "title": "Lair Guards",
      "shortSubtitle": "Girişten 2 muhafız · Ayrı tut & Blast Nova çık",
      "stepBannerTitle": "Lair Guards",
      "startSec": 55.87,
      "endSec": 67.82,
      "fightTimeStartSec": 75,
      "fightTimeEndSec": 92,
      "bullets": [
        "Her birini ayrı tank tutar (5yd Ignite Weapon yakar).",
        "5sn Blast Nova castinde 12 yard dışına çıkın!"
      ],
      "transcript": "Girişten iki Lair Guard gelir. Ayrı tanklar tarafından uzak tutulurlar. Beş saniyelik Blast Nova başladığında on iki yard dışına kaçın.",
      "captions": [
        {
          "startSec": 55.87,
          "endSec": 66.91,
          "text": "Girişten iki Lair Guard gelir. Ayrı tanklar tarafından uzak tutulurlar. Beş saniyelik Blast Nova başladığında on iki yard dışına kaçın."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 66,
          "text": "Ayrı Tut · 5sn Blast Nova = 12yd Çık!",
          "tone": "danger",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 60,
            "zoom": 1.12
          },
          "actors": {
            "g1": {
              "visible": true,
              "opacity": 1
            },
            "g2": {
              "visible": true,
              "opacity": 1
            }
          },
          "zones": [
            {
              "id": "bn1",
              "kind": "circle",
              "x": 44,
              "y": 78,
              "r": 8,
              "tone": "danger",
              "dashed": true,
              "label": "12yd Blast Nova",
              "startU": 0.35,
              "endU": 0.92
            },
            {
              "id": "bn2",
              "kind": "circle",
              "x": 56,
              "y": 78,
              "r": 8,
              "tone": "danger",
              "dashed": true,
              "startU": 0.35,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "fireball",
      "index": 7,
      "title": "Fireball",
      "shortSubtitle": "Hedef gruptan uzaklaşır (~3.000 splash)",
      "stepBannerTitle": "Fireball",
      "startSec": 67.82,
      "endSec": 77.16,
      "fightTimeStartSec": 92,
      "fightTimeEndSec": 102,
      "bullets": [
        "Hedefin çevresindeki herkese ~3.000 vurur.",
        "Hedeflenen oyuncu hemen boş alana açılır."
      ],
      "transcript": "Havada rastgele oyuncuya attığı Fireball çevresine üç bin sıçratır. Hedef olursanız derhal gruptan uzaklaşın.",
      "captions": [
        {
          "startSec": 67.82,
          "endSec": 76.25,
          "text": "Havada rastgele oyuncuya attığı Fireball çevresine üç bin sıçratır. Hedef olursanız derhal gruptan uzaklaşın."
        }
      ],
      "arrows": [
        {
          "fromX": 29,
          "fromY": 44,
          "toX": 22,
          "toY": 64,
          "tone": "gold",
          "dashed": true,
          "label": "Gruptan Uzaklaş (~3.000)",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 38,
            "y": 50,
            "zoom": 1.18
          },
          "actors": {
            "g1": {
              "visible": false,
              "opacity": 0
            },
            "g2": {
              "visible": false,
              "opacity": 0
            },
            "r4": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "r4": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "deep",
      "index": 8,
      "title": "Deep Breath",
      "shortSubtitle": "8 nokta · Yerleştiğinde hattan çık!",
      "stepBannerTitle": "Deep Breath",
      "startSec": 77.16,
      "endSec": 90.72,
      "fightTimeStartSec": 102,
      "fightTimeEndSec": 128,
      "bullets": [
        "Oda çevresinde 8 noktada saat yönü tersine döner.",
        "Her nokta aynı ~50yd şeridi (~5.000) yakar.",
        "Casti beklemeyin: yerleştiği an yanlara/arkasına geçin!"
      ],
      "transcript": "Deep Breath’te Onyxia sekiz nokta arasında döner ve yerleştiği nokta elli yardlık ateş şeridinin yerini önceden belli eder. Casti beklemeden yanına veya arkasına geçin.",
      "captions": [
        {
          "startSec": 77.16,
          "endSec": 89.81,
          "text": "Deep Breath’te Onyxia sekiz nokta arasında döner ve yerleştiği nokta elli yardlık ateş şeridinin yerini önceden belli eder. Casti beklemeden yanına veya arkasına geçin."
        }
      ],
      "castBar": {
        "spellName": "Deep Breath (5sn)",
        "durationSec": 5,
        "startU": 0.25,
        "endU": 0.78,
        "tone": "danger"
      },
      "arrows": [
        {
          "fromX": 50,
          "fromY": 50,
          "toX": 24,
          "toY": 50,
          "tone": "blue",
          "dashed": true,
          "label": "Yanlara / Arkaya Çık!",
          "startU": 0.35,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1
          },
          "actors": {
            "boss": {
              "x": 50,
              "y": 20,
              "facingDeg": 90
            }
          },
          "zones": [
            {
              "id": "db",
              "kind": "cone",
              "x": 50,
              "y": 20,
              "angleDeg": 90,
              "spreadDeg": 36,
              "length": 65,
              "tone": "danger",
              "label": "50yd Deep Breath (~5.000)",
              "startU": 0.22,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "land",
      "index": 9,
      "title": "Faz 3: İniş (%40)",
      "shortSubtitle": "MT tauntlar · Kuzey duvara döndür",
      "stepBannerTitle": "Faz 3: İniş (%40)",
      "startSec": 90.72,
      "endSec": 101.26,
      "fightTimeStartSec": 140,
      "fightTimeEndSec": 155,
      "bullets": [
        "%40’ta yere iner; sadece MT tauntlayıp duvara çevirir.",
        "Başka kimse taunt atmasın: tek nefes raid’i siler."
      ],
      "transcript": "Yüzde kırkta yere iner. Ana tank hemen taunt atıp yüzünü duvara çevirir; başka kimse asla taunt atmamalıdır.",
      "captions": [
        {
          "startSec": 90.72,
          "endSec": 100.34,
          "text": "Yüzde kırkta yere iner. Ana tank hemen taunt atıp yüzünü duvara çevirir; başka kimse asla taunt atmamalıdır."
        }
      ],
      "healthBars": [
        {
          "title": "Onyxia",
          "startPct": 43,
          "endPct": 38,
          "thresholdPct": 40,
          "thresholdLabel": "%40: İniş!",
          "tone": "danger",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 48,
          "toX": 50,
          "toY": 18,
          "tone": "gold",
          "label": "Sadece MT Tauntlar → Duvara!",
          "startU": 0.18,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 50,
              "y": 18,
              "facingDeg": -90
            },
            "mt1": {
              "x": 50,
              "y": 11,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "roar",
      "index": 10,
      "title": "Bellowing Roar & Lav",
      "shortSubtitle": "Tremor Totem · Fear Ward · Çatlaklardan çık",
      "stepBannerTitle": "Bellowing Roar & Lav",
      "startSec": 101.26,
      "endSec": 114.98,
      "fightTimeStartSec": 155,
      "fightTimeEndSec": 175,
      "bullets": [
        "Tank grubunda Tremor Totem + Berserker Rage + Fear Ward!",
        "Yerden patlayan lav çatlaklarına (~3.780) basmayın."
      ],
      "transcript": "Bellowing Roar tüm raid’i korkutur. Tankta Tremor Totem, Berserker Rage ve Fear Ward zinciri kurun; aksi halde ejderha raide döner. Lav çatlaklarından uzak durun.",
      "captions": [
        {
          "startSec": 101.26,
          "endSec": 114.07,
          "text": "Bellowing Roar tüm raid’i korkutur. Tankta Tremor Totem, Berserker Rage ve Fear Ward zinciri kurun; aksi halde ejderha raide döner. Lav çatlaklarından uzak durun."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 10,
          "text": "Tremor Totem + Fear Ward + Berserker Rage!",
          "tone": "emerald",
          "startU": 0.15,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 40,
            "zoom": 1.08
          },
          "zones": [
            {
              "id": "lava",
              "kind": "circle",
              "x": 50,
              "y": 46,
              "r": 9,
              "tone": "danger",
              "dashed": true,
              "label": "Lav Çatlakları (~3.780)",
              "startU": 0.45,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": 11,
      "title": "Savaş Özeti",
      "shortSubtitle": "Sol yan · Deep Breath · Fear kır",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 114.98,
      "endSec": 126.72,
      "fightTimeStartSec": 175,
      "fightTimeEndSec": 175,
      "bullets": [
        "Yüzü duvara, raid sol yanda; nefeste tanka kalkan.",
        "Havada whelp AoE, muhafızları ayır, Blast Nova ve Deep Breath kaç.",
        "Son fazda tank fear’ını kır ve çatlaklardan uzak dur."
      ],
      "transcript": "Özetle: Onyxia duvara baksın, raid sol yanda dursun. Havada yavruları ve muhafızları yönetip Deep Breath hattından kaçın, son fazda tank fear’ını asla bırakmayın.",
      "captions": [
        {
          "startSec": 114.98,
          "endSec": 126.72,
          "text": "Özetle: Onyxia duvara baksın, raid sol yanda dursun. Havada yavruları ve muhafızları yönetip Deep Breath hattından kaçın, son fazda tank fear’ını asla bırakmayın."
        }
      ],
      "summaryItems": [
        {
          "text": "Yüzü kuzey duvara, raid sol yanına dizilir",
          "revealU": 0.06
        },
        {
          "text": "Flame Breath castinde tanka kalkan; arkada durma",
          "revealU": 0.26
        },
        {
          "text": "Havada whelp AoE + 2 Lair Guard’ı ayrı tut (12yd Nova)",
          "revealU": 0.45
        },
        {
          "text": "Deep Breath: yerleştiği an ateş şeridinden yanlara çık",
          "revealU": 0.65
        },
        {
          "text": "Faz 3: Tremor + Fear Ward + Berserker Rage ile tank fear’ını kır!",
          "revealU": 0.84
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1
          }
        }
      ]
    }
  ]
}

export const ONYXIA_P2_NARRATED_GUIDE: NarratedGuideConfig = {
  ...ONYXIA_P1_NARRATED_GUIDE,
  bossId: 'onyxia-phase2',
  initialStepIndex: 4,
}

export const ONYXIA_P3_NARRATED_GUIDE: NarratedGuideConfig = {
  ...ONYXIA_P1_NARRATED_GUIDE,
  bossId: 'onyxia-phase3',
  initialStepIndex: 8,
}
