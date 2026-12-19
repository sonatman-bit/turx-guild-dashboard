import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_ANCIENT_OF_DECAY_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-ancient-of-decay",
  "raidId": "hyjal",
  "bossName": "Ancient of Decay",
  "biomeLabel": "Verdant Labyrinth · 2. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-ancient-of-decay.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-ancient-of-decay-tr.mp3?v=3",
  "totalDurationSec": 96.58,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#ancientofdecay",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "ancient-treant",
      "label": "Decay",
      "x": 56,
      "y": 22,
      "facingDeg": -75,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 58,
      "y": 14,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 62,
      "y": 18,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 49,
      "y": 29.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 52,
      "y": 29.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 55,
      "y": 29.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 49.5,
      "y": 32.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 52.5,
      "y": 32.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 55.5,
      "y": 32.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 41.8,
      "y": 40.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 43.8,
      "y": 43.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 46.2,
      "y": 40.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 48.2,
      "y": 43.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 38,
      "y": 45,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 40,
      "y": 49,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 43,
      "y": 52,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 46,
      "y": 53,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 50,
      "y": 51,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 53,
      "y": 47,
      "visible": true
    },
    {
      "id": "mush1",
      "role": "add",
      "label": "Mantar",
      "x": 40,
      "y": 22,
      "visible": false,
      "scale": 0.5,
      "opacity": 0
    },
    {
      "id": "mush2",
      "role": "add",
      "label": "Mantar",
      "x": 37,
      "y": 26,
      "visible": false,
      "scale": 0.5,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Ancient of Decay",
      "shortSubtitle": "Hastalık, nefes ve kalıcı mantarlar",
      "stepBannerTitle": "Ancient of Decay",
      "startSec": 0,
      "endSec": 10.13,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Mycosis raid’e, Rotting Breath tanklara bulaşır.",
        "Her 51sn Putrefaction mantar patlaması gelir.",
        "2 tank gereklidir."
      ],
      "transcript": "Ancient of Decay iki tanklı bir savaştır: Mycosis hastalığını yönetin, her nefeste tank değişin ve her elli bir saniyede saat yönünde yürüyün.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.22,
          "text": "Ancient of Decay iki tanklı bir savaştır: Mycosis hastalığını yönetin, her nefeste tank değişin ve her elli bir saniyede saat yönünde yürüyün."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1
          }
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Pozisyonlar",
      "shortSubtitle": "Kenarda tankla · Asla ortada durma · 4 nokta",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 10.13,
      "endSec": 22.51,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Bossu daima kenarda tutun, yüzü raid’den dışa dönük.",
        "OT yanında, melee arkada, ranged/healer ~20yd geride.",
        "Oda çevresinde saat yönünde 4 temiz nokta belirleyin."
      ],
      "transcript": "Bossu asla ortada değil daima arena kenarında dışa dönük tutun. Melee arkada, ranged ve healerlar yirmi yard geride durur; saat yönünde dört nokta dönülür.",
      "captions": [
        {
          "startSec": 10.13,
          "endSec": 21.6,
          "text": "Bossu asla ortada değil daima arena kenarında dışa dönük tutun. Melee arkada, ranged ve healerlar yirmi yard geride durur; saat yönünde dört nokta dönülür."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 46,
            "zoom": 1.1
          },
          "zones": [
            {
              "id": "nomid",
              "kind": "circle",
              "x": 50,
              "y": 48,
              "r": 9,
              "tone": "danger",
              "dashed": true,
              "label": "Ortada Tanklama YASAK",
              "startU": 0.12,
              "endU": 0.55
            },
            {
              "id": "cw",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 32,
              "tone": "emerald",
              "dashed": true,
              "label": "4+ Nokta Saat Yönü",
              "startU": 0.45,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "putrid-strike",
      "index": 3,
      "title": "Putrid Strike",
      "shortSubtitle": "0:08 & ~13sn · Ana tanka ~3.300",
      "stepBannerTitle": "Putrid Strike",
      "startSec": 22.51,
      "endSec": 32.62,
      "fightTimeStartSec": 8,
      "fightTimeEndSec": 16,
      "bullets": [
        "Aktif tanka ~3.300 sert fiziksel vurur.",
        "Tank canını daima yüksek tutun."
      ],
      "transcript": "Sekizinci saniyeden başlayarak her on üç saniyede Putrid Strike tanka yaklaşık üç bin üç yüz vurur; aktif tankı hep dolu tutun.",
      "captions": [
        {
          "startSec": 22.51,
          "endSec": 31.7,
          "text": "Sekizinci saniyeden başlayarak her on üç saniyede Putrid Strike tanka yaklaşık üç bin üç yüz vurur; aktif tankı hep dolu tutun."
        }
      ],
      "popups": [
        {
          "x": 58,
          "y": 10,
          "text": "-3.300 Fiziksel (Tank Full)",
          "tone": "danger",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 56,
            "y": 26,
            "zoom": 1.28
          },
          "actors": {
            "mt1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "mt1": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "mycosis",
      "index": 4,
      "title": "Mycosis",
      "shortSubtitle": "Her ~12sn · 3 hedef · Arkaya yürü & manuel dispel",
      "stepBannerTitle": "Mycosis",
      "startSec": 32.62,
      "endSec": 53.45,
      "fightTimeStartSec": 12,
      "fightTimeEndSec": 28,
      "bullets": [
        "Dispel edildiği yere KALICI turuncu mantar bırakır!",
        "Her dispel Spore-Scarred (+%20 Nature/stack) ekler.",
        "Taşıyıcılar boss arkasına (yol dışına) çıkıp manuel Cure Disease ister.",
        "Disease Cleansing Totem ve Abolish ASLA kullanılmaz!"
      ],
      "transcript": "Her on iki saniyede üç oyuncuya Mycosis bulaşır. Dispellendiğinde yerde kalıcı turuncu mantar çıkar ve her dispel doğa hasarını yüzde yirmi artırır. Taşıyıcılar saat yönü rotasının dışına, boss arkasına çıkıp manuel dispel ister; Disease Totem veya Abolish kesinlikle kullanmayın.",
      "captions": [
        {
          "startSec": 32.62,
          "endSec": 43.49,
          "text": "Her on iki saniyede üç oyuncuya Mycosis bulaşır. Dispellendiğinde yerde kalıcı turuncu mantar çıkar ve her dispel doğa hasarını yüzde yirmi artırır."
        },
        {
          "startSec": 43.87,
          "endSec": 52.54,
          "text": "Taşıyıcılar saat yönü rotasının dışına, boss arkasına çıkıp manuel dispel ister; Disease Totem veya Abolish kesinlikle kullanmayın."
        }
      ],
      "arrows": [
        {
          "fromX": 38,
          "fromY": 45,
          "toX": 40,
          "toY": 22,
          "tone": "gold",
          "dashed": true,
          "label": "Arkaya Çık → Manuel Dispel",
          "startU": 0.15,
          "endU": 0.68
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "r1",
          "tone": "emerald",
          "startU": 0.55,
          "endU": 0.82,
          "label": "Cure Disease"
        }
      ],
      "popups": [
        {
          "x": 64,
          "y": 36,
          "text": "Totem & Abolish YASAK!",
          "tone": "danger",
          "startU": 0.3,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0.15,
          "actors": {
            "r1": {
              "glowing": "crimson"
            },
            "r2": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.5,
          "actors": {
            "r1": {
              "x": 40,
              "y": 22
            },
            "r2": {
              "x": 37,
              "y": 26
            }
          }
        },
        {
          "u": 0.8,
          "actors": {
            "r1": {
              "x": 38,
              "y": 45,
              "glowing": null
            },
            "r2": {
              "x": 40,
              "y": 49,
              "glowing": null
            },
            "mush1": {
              "visible": true,
              "opacity": 1
            },
            "mush2": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "rotting-breath",
      "index": 5,
      "title": "Rotting Breath",
      "shortSubtitle": "Her ~18sn · -%25 Heal Stack · Tank Swap",
      "stepBannerTitle": "Rotting Breath",
      "startSec": 53.45,
      "endSec": 65.64,
      "fightTimeStartSec": 18,
      "fightTimeEndSec": 28,
      "bullets": [
        "Önündeki tanka stack başına -%25 healing vurur.",
        "Her nefesten sonra diğer tank hemen taunt-swap yapar."
      ],
      "transcript": "Her on sekiz saniyede gelen Rotting Breath alınan iyileştirmeyi stack başına yüzde yirmi beş azaltır. Her nefeste diğer tank anında swap yapar.",
      "captions": [
        {
          "startSec": 53.45,
          "endSec": 64.73,
          "text": "Her on sekiz saniyede gelen Rotting Breath alınan iyileştirmeyi stack başına yüzde yirmi beş azaltır. Her nefeste diğer tank anında swap yapar."
        }
      ],
      "arrows": [
        {
          "fromX": 62,
          "fromY": 18,
          "toX": 58,
          "toY": 14,
          "tone": "gold",
          "label": "Taunt Swap!",
          "startU": 0.3,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "rb",
              "kind": "cone",
              "x": 56,
              "y": 22,
              "angleDeg": -75,
              "spreadDeg": 75,
              "length": 15,
              "tone": "danger",
              "label": "-%25 Heal/Stack",
              "startU": 0.12,
              "endU": 0.88
            }
          ]
        },
        {
          "u": 0.72,
          "actors": {
            "mt1": {
              "x": 62,
              "y": 18
            },
            "ot1": {
              "x": 58,
              "y": 14,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "putrefaction",
      "index": 6,
      "title": "Putrefaction",
      "shortSubtitle": "0:29 & her 51sn · Eller kalkınca saat yönü yürü",
      "stepBannerTitle": "Putrefaction",
      "startSec": 65.64,
      "endSec": 78.48,
      "fightTimeStartSec": 29,
      "fightTimeEndSec": 44,
      "bullets": [
        "8sn kanalda herkesin altında mantar doğar.",
        "Her mantar 5sn sonra ~2.000 AoE patlar.",
        "Kanal boyunca saat yönünde yürüyüp son mantardan da uzaklaşın."
      ],
      "transcript": "Yirmi dokuzuncu saniyede boss ellerini kaldırıp sekiz saniye Putrefaction kanalı açar. Herkesin altında iki binlik mantar çıkar; tüm raid saat yönünde durmadan yürür.",
      "captions": [
        {
          "startSec": 65.64,
          "endSec": 77.57,
          "text": "Yirmi dokuzuncu saniyede boss ellerini kaldırıp sekiz saniye Putrefaction kanalı açar. Herkesin altında iki binlik mantar çıkar; tüm raid saat yönünde durmadan yürür."
        }
      ],
      "castBar": {
        "spellName": "Putrefaction (8sn Kanal)",
        "durationSec": 8,
        "startU": 0.08,
        "endU": 0.72,
        "isChannel": true,
        "tone": "emerald"
      },
      "arrows": [
        {
          "fromX": 56,
          "fromY": 22,
          "toX": 73,
          "toY": 46,
          "tone": "emerald",
          "strokeWidth": 0.65,
          "label": "Saat Yönü Yürü!",
          "startU": 0.25,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 58,
            "y": 38,
            "zoom": 1.1
          }
        },
        {
          "u": 0.78,
          "actors": {
            "boss": {
              "x": 73,
              "y": 46,
              "facingDeg": 0
            },
            "mt1": {
              "x": 80,
              "y": 46
            },
            "ot1": {
              "x": 77,
              "y": 52
            }
          }
        }
      ]
    },
    {
      "id": "loop",
      "index": 7,
      "title": "Döngü (1:20 Tekrar)",
      "shortSubtitle": "Eski mantarlar arkada, temiz alan önde",
      "stepBannerTitle": "Döngü (1:20 Tekrar)",
      "startSec": 78.48,
      "endSec": 87.67,
      "fightTimeStartSec": 80,
      "fightTimeEndSec": 95,
      "bullets": [
        "1:20’de yeni Putrefaction ile aynı saat yönü kayış tekrarlanır.",
        "Eski mantarlara asla dokunmayın."
      ],
      "transcript": "Bir dakika yirminci saniyede döngü tekrarlanır. Eski mantarlar geride kalır, temiz kenar önünde açılır.",
      "captions": [
        {
          "startSec": 78.48,
          "endSec": 86.76,
          "text": "Bir dakika yirminci saniyede döngü tekrarlanır. Eski mantarlar geride kalır, temiz kenar önünde açılır."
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
          "zones": [
            {
              "id": "l1",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 32,
              "tone": "emerald",
              "dashed": true,
              "label": "1:20 Yeni Putrefaction",
              "startU": 0.1,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": 8,
      "title": "Savaş Özeti",
      "shortSubtitle": "Kenar · Arkada dispel · Swap · Saat yönü",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 87.67,
      "endSec": 96.58,
      "fightTimeStartSec": 95,
      "fightTimeEndSec": 95,
      "bullets": [
        "Kenarda tankla; asla merkeze çekme.",
        "Mycosis’i arkada manuel dispelle (Totem/Abolish yasak).",
        "Rotting Breath’te swap at; eller kalkınca saat yönünde yürü."
      ],
      "transcript": "Özetle: Kenarda tanklayın, Mycosis’i arkaya çıkarıp manuel dispelleyin, her nefeste swap yapın ve eller kalkınca saat yönünde yürüyün.",
      "captions": [
        {
          "startSec": 87.67,
          "endSec": 96.58,
          "text": "Özetle: Kenarda tanklayın, Mycosis’i arkaya çıkarıp manuel dispelleyin, her nefeste swap yapın ve eller kalkınca saat yönünde yürüyün."
        }
      ],
      "summaryItems": [
        {
          "text": "Kenarda tankla, asla merkeze çekme",
          "revealU": 0.06
        },
        {
          "text": "Mycosis arkaya çık + manuel Cure Disease (Totem/Abolish yasak)",
          "revealU": 0.32
        },
        {
          "text": "Her Rotting Breath sonrası taunt-swap",
          "revealU": 0.58
        },
        {
          "text": "Putrefaction elleri kalkınca saat yönünde yürü",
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

export const HYJAL_TIMELOST_BATTALION_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-timelost-battalion",
  "raidId": "hyjal",
  "bossName": "Time-Lost Battalion",
  "biomeLabel": "Verdant Labyrinth · 3. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-timelost-battalion.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-timelost-battalion-tr.mp3?v=3",
  "totalDurationSec": 109.54,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#battalion",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "demon-elf",
      "label": "Vaelorian",
      "x": 29,
      "y": 48,
      "facingDeg": 180,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 22,
      "y": 48,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 30,
      "y": 40,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 33,
      "y": 46.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 36,
      "y": 46.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 39,
      "y": 46.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 33.5,
      "y": 49.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 36.5,
      "y": 49.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 39.5,
      "y": 49.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 58.8,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 60.8,
      "y": 49.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 63.2,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 65.2,
      "y": 49.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 55,
      "y": 34,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 58,
      "y": 40,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 55,
      "y": 46,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 55,
      "y": 52,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 58,
      "y": 58,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 55,
      "y": 63,
      "visible": true
    },
    {
      "id": "basaltus",
      "role": "add",
      "label": "Basaltus",
      "x": 31,
      "y": 55,
      "visible": false,
      "scale": 0.8,
      "opacity": 0
    },
    {
      "id": "astraea",
      "role": "add",
      "label": "Astraea",
      "x": 31,
      "y": 41,
      "visible": false,
      "scale": 0.8,
      "opacity": 0
    },
    {
      "id": "arc1",
      "role": "add",
      "label": "Archer",
      "x": 34,
      "y": 44,
      "visible": false,
      "scale": 0.48,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Time-Lost Battalion",
      "shortSubtitle": "3 boss sırayla · 2 tur · Batı Boşluğu",
      "stepBannerTitle": "Time-Lost Battalion",
      "startSec": 0,
      "endSec": 11.35,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Vaelorian → Basaltus → Astraea sırayla %45’te devreder.",
        "2. turda kalan canlarıyla tek tek geri dönerler."
      ],
      "transcript": "Time-Lost Battalion sırayla gelen üç bosstan oluşur: Vaelorian, Basaltus ve Astraea. İkinci turda kalan canlarıyla geri dönüp tek tek ölürler.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 10.44,
          "text": "Time-Lost Battalion sırayla gelen üç bosstan oluşur: Vaelorian, Basaltus ve Astraea. İkinci turda kalan canlarıyla geri dönüp tek tek ölürler."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1
          }
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Pozisyonlar",
      "shortSubtitle": "Üçü de okçuların durduğu Batı Boşluğu’nda",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 11.35,
      "endSec": 20.86,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "2 tank tüm bossları Batı Boşluğu’nda tutar.",
        "Ranged ve healerlar ~25 yard doğuda konumlanır."
      ],
      "transcript": "İki tank üç bossu da okçuların durduğu Batı Boşluğu’nda sabitler. Ranged ve healerlar yirmi beş yard doğuda bekler.",
      "captions": [
        {
          "startSec": 11.35,
          "endSec": 19.94,
          "text": "İki tank üç bossu da okçuların durduğu Batı Boşluğu’nda sabitler. Ranged ve healerlar yirmi beş yard doğuda bekler."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 46,
            "y": 48,
            "zoom": 1.12
          },
          "zones": [
            {
              "id": "wg",
              "kind": "circle",
              "x": 29,
              "y": 48,
              "r": 9.5,
              "tone": "gold",
              "dashed": true,
              "label": "Batı Boşluğu",
              "startU": 0.15,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "handover",
      "index": 3,
      "title": "Devir Teslim (%45 HP)",
      "shortSubtitle": "Boştaki tank yeni bossu alır · 12sn ortak süre",
      "stepBannerTitle": "Devir Teslim (%45 HP)",
      "startSec": 20.86,
      "endSec": 31.2,
      "fightTimeStartSec": 40,
      "fightTimeEndSec": 52,
      "bullets": [
        "Aktif boss %45’teyken yenisi iner.",
        "Eski boss ~12sn daha sahada kalıp hasar almaya devam eder."
      ],
      "transcript": "Her boss yüzde kırk beşe inince sıradaki gelir ve eski boss on iki saniye daha sahada kalır; boşta kalan tank yeni bossu hemen yakalar.",
      "captions": [
        {
          "startSec": 20.86,
          "endSec": 30.29,
          "text": "Her boss yüzde kırk beşe inince sıradaki gelir ve eski boss on iki saniye daha sahada kalır; boşta kalan tank yeni bossu hemen yakalar."
        }
      ],
      "healthBars": [
        {
          "title": "Aktif Boss",
          "startPct": 50,
          "endPct": 42,
          "thresholdPct": 45,
          "thresholdLabel": "%45: Devir",
          "tone": "gold",
          "startU": 0.08,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "vaelorian",
      "index": 4,
      "title": "Vaelorian (Chaos Brand)",
      "shortSubtitle": "Anında swap · Ateşi kuzeye taşı",
      "stepBannerTitle": "Vaelorian (Chaos Brand)",
      "startSec": 31.2,
      "endSec": 40.92,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 25,
      "bullets": [
        "Girişte 8sn Chaos Brand atar (~30sn Fel Fire izi).",
        "Hemen swap yapıp yanmalı tank ateşi KUZEYE yürütür.",
        "Fel Kindling (5 Magic) dispellenir."
      ],
      "transcript": "Vaelorian tanka sekiz saniyelik Chaos Brand atar. Diğer tank anında tauntlar, yanmalı tank ateşi kuzeye bırakır.",
      "captions": [
        {
          "startSec": 31.2,
          "endSec": 40.01,
          "text": "Vaelorian tanka sekiz saniyelik Chaos Brand atar. Diğer tank anında tauntlar, yanmalı tank ateşi kuzeye bırakır."
        }
      ],
      "arrows": [
        {
          "fromX": 22,
          "fromY": 48,
          "toX": 29,
          "toY": 18,
          "tone": "danger",
          "dashed": true,
          "label": "Ateşi Kuzeye Bırak!",
          "startU": 0.25,
          "endU": 0.92
        },
        {
          "fromX": 30,
          "fromY": 40,
          "toX": 22,
          "toY": 48,
          "tone": "gold",
          "label": "OT Taunt",
          "startU": 0.2,
          "endU": 0.85
        }
      ],
      "keyframes": [
        {
          "u": 0.35,
          "actors": {
            "mt1": {
              "x": 29,
              "y": 18,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 22,
              "y": 48,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "nf",
              "kind": "circle",
              "x": 29,
              "y": 18,
              "r": 5.5,
              "tone": "danger",
              "label": "Fel Fire",
              "startU": 0.35,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "troops",
      "index": 5,
      "title": "Birlikler (2 Archer + Huntress)",
      "shortSubtitle": "Okçular boss yanında cleave ile ölür",
      "stepBannerTitle": "Birlikler (2 Archer + Huntress)",
      "startSec": 40.92,
      "endSec": 48.77,
      "fightTimeStartSec": 25,
      "fightTimeEndSec": 36,
      "bullets": [
        "Okçular Batı Boşluğu’nda bossun yanında durur.",
        "Melee doğrudan cleave ile okçuları keser."
      ],
      "transcript": "Gelen okçular doğrudan Batı Boşluğu’nda bossun yanında durur; melee onları cleave ile hızla indirir.",
      "captions": [
        {
          "startSec": 40.92,
          "endSec": 47.86,
          "text": "Gelen okçular doğrudan Batı Boşluğu’nda bossun yanında durur; melee onları cleave ile hızla indirir."
        }
      ],
      "popups": [
        {
          "x": 35,
          "y": 38,
          "text": "Okçular Boss Yanında Cleave!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "x": 22,
              "y": 48,
              "glowing": null
            },
            "ot1": {
              "x": 30,
              "y": 40,
              "glowing": null
            },
            "arc1": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "meta",
      "index": 6,
      "title": "Metamorphosis",
      "shortSubtitle": "Gevşek yayıl (~1.300 splash)",
      "stepBannerTitle": "Metamorphosis",
      "startSec": 48.77,
      "endSec": 56.62,
      "fightTimeStartSec": 36,
      "fightTimeEndSec": 44,
      "bullets": [
        "Kısa süreli sıçramalı hasar vurur.",
        "Gevşek yayılın ve healthstone / grup heal kullanın."
      ],
      "transcript": "Metamorphosis kısa sürer ve sıçramalı hasar vurur. Gevşek yayılıp grubu iyileştirin.",
      "captions": [
        {
          "startSec": 48.77,
          "endSec": 55.7,
          "text": "Metamorphosis kısa sürer ve sıçramalı hasar vurur. Gevşek yayılıp grubu iyileştirin."
        }
      ],
      "popups": [
        {
          "x": 56,
          "y": 42,
          "text": "Gevşek Yayıl (~1.300 Splash)",
          "tone": "purple",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "arc1": {
              "visible": false,
              "opacity": 0
            },
            "boss": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.9,
          "actors": {
            "boss": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "basaltus",
      "index": 7,
      "title": "Basaltus",
      "shortSubtitle": "Aynı nokta · Avalanche Wave · Decurse",
      "stepBannerTitle": "Basaltus",
      "startSec": 56.62,
      "endSec": 65.83,
      "fightTimeStartSec": 55,
      "fightTimeEndSec": 70,
      "bullets": [
        "Curse of the Mountain decurse edilir.",
        "4sn Avalanche Wave öncesi raid canı doldurulur (~650/~950).",
        "Claw ve Sapling addlerini OT tutar."
      ],
      "transcript": "Basaltus aynı noktada tanklanır. Lanetleri silin ve dört saniyelik Avalanche Wave öncesi herkesi doldurun.",
      "captions": [
        {
          "startSec": 56.62,
          "endSec": 64.92,
          "text": "Basaltus aynı noktada tanklanır. Lanetleri silin ve dört saniyelik Avalanche Wave öncesi herkesi doldurun."
        }
      ],
      "castBar": {
        "spellName": "Avalanche Wave (4sn)",
        "durationSec": 4,
        "startU": 0.25,
        "endU": 0.72,
        "tone": "danger"
      },
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "visible": false,
              "opacity": 0
            },
            "basaltus": {
              "visible": true,
              "opacity": 1,
              "x": 29,
              "y": 48
            }
          }
        }
      ]
    },
    {
      "id": "boulder",
      "index": 8,
      "title": "Boulder Toss",
      "shortSubtitle": "Baktığı yöne düz hat yuvarlanır (~1.900)",
      "stepBannerTitle": "Boulder Toss",
      "startSec": 65.83,
      "endSec": 74.21,
      "fightTimeStartSec": 70,
      "fightTimeEndSec": 80,
      "bullets": [
        "Dev kaya Basaltus’un baktığı yönde düz hat yuvarlanır.",
        "Kaya hattından hemen yana çekilin."
      ],
      "transcript": "Boulder Toss baktığı yöne doğru düz bir hatta yuvarlanır. Yönünü izleyip kaya hattından çıkın.",
      "captions": [
        {
          "startSec": 65.83,
          "endSec": 73.3,
          "text": "Boulder Toss baktığı yöne doğru düz bir hatta yuvarlanır. Yönünü izleyip kaya hattından çıkın."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "bt",
              "kind": "cone",
              "x": 29,
              "y": 48,
              "angleDeg": 14,
              "spreadDeg": 24,
              "length": 34,
              "tone": "danger",
              "label": "Boulder (~1.900)",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "astraea",
      "index": 9,
      "title": "Astraea (Arcane Bloom)",
      "shortSubtitle": "5sn içinde dispel · Yoksa 1dk havuz!",
      "stepBannerTitle": "Astraea (Arcane Bloom)",
      "startSec": 74.21,
      "endSec": 82.78,
      "fightTimeStartSec": 90,
      "fightTimeEndSec": 106,
      "bullets": [
        "Arcane Bloom 5sn dolmadan dispellenmezse ~3.000 + 1dk havuz bırakır!",
        "Dryad Poison Spear hızlıca temizlenir."
      ],
      "transcript": "Astraea’daki Arcane Bloom’u beş saniye dolmadan mutlaka dispellein; aksi halde bir dakikalık ağır havuz bırakır.",
      "captions": [
        {
          "startSec": 74.21,
          "endSec": 81.86,
          "text": "Astraea’daki Arcane Bloom’u beş saniye dolmadan mutlaka dispellein; aksi halde bir dakikalık ağır havuz bırakır."
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "r2",
          "tone": "emerald",
          "startU": 0.3,
          "endU": 0.72,
          "label": "Bloom 5sn Dispel!"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "basaltus": {
              "visible": false,
              "opacity": 0
            },
            "astraea": {
              "visible": true,
              "opacity": 1,
              "x": 29,
              "y": 48
            },
            "r2": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "r2": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "aegis",
      "index": 10,
      "title": "Prismatic Aegis (60.000 HP)",
      "shortSubtitle": "Yayıl ve 5sn içinde kalkanı kır!",
      "stepBannerTitle": "Prismatic Aegis (60.000 HP)",
      "startSec": 82.78,
      "endSec": 91.61,
      "fightTimeStartSec": 106,
      "fightTimeEndSec": 120,
      "bullets": [
        "60k emilim açar; 5sn sonra her 2sn ~2.200 sıçratır.",
        "Birkaç yard yayılıp tüm DPS kalkanı kırar."
      ],
      "transcript": "Prismatic Aegis altmış binlik kalkan açar. Biraz yayılıp beş saniye içinde tüm hasarla kalkanı kırın.",
      "captions": [
        {
          "startSec": 82.78,
          "endSec": 90.7,
          "text": "Prismatic Aegis altmış binlik kalkan açar. Biraz yayılıp beş saniye içinde tüm hasarla kalkanı kırın."
        }
      ],
      "castBar": {
        "spellName": "Prismatic Aegis (60.000)",
        "durationSec": 5,
        "startU": 0.15,
        "endU": 0.75,
        "tone": "blue"
      },
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "ae",
              "kind": "circle",
              "x": 29,
              "y": 48,
              "r": 9.5,
              "tone": "blue",
              "label": "60k Kalkan Kır!",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "second-turns",
      "index": 11,
      "title": "İkinci Turlar",
      "shortSubtitle": "Astraea %45 → Vaelorian → Tek tek öldür",
      "stepBannerTitle": "İkinci Turlar",
      "startSec": 91.61,
      "endSec": 101.09,
      "fightTimeStartSec": 125,
      "fightTimeEndSec": 145,
      "bullets": [
        "Astraea %45’e inince Vaelorian kalan canıyla döner.",
        "Öldürdükçe sıradaki gelir; ekstra birlikler için 3. tank faydalıdır."
      ],
      "transcript": "Astraea yüzde kırk beşe inince Vaelorian geri döner. Hemen yakalayın ve bundan sonra her bossu tek tek öldürün.",
      "captions": [
        {
          "startSec": 91.61,
          "endSec": 100.18,
          "text": "Astraea yüzde kırk beşe inince Vaelorian geri döner. Hemen yakalayın ve bundan sonra her bossu tek tek öldürün."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "visible": true,
              "opacity": 1,
              "x": 28,
              "y": 44
            },
            "basaltus": {
              "visible": true,
              "opacity": 1,
              "x": 29,
              "y": 54
            },
            "astraea": {
              "visible": true,
              "opacity": 1,
              "x": 32,
              "y": 48
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 12,
      "title": "Savaş Özeti",
      "shortSubtitle": "Batı Boşluğu · Kuzeye ateş · Bloom dispel · Bitir",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 101.09,
      "endSec": 109.54,
      "fightTimeStartSec": 145,
      "fightTimeEndSec": 145,
      "bullets": [
        "Üç bossu da Batı Boşluğu’nda tut.",
        "Chaos Brand’de swap + kuzeye ateş; okçuları cleave’le.",
        "Boulder’dan kaç, Bloom dispelle, 60k Aegis kır ve tek tek bitir."
      ],
      "transcript": "Özetle: Batı Boşluğu’nda tanklayın, ateşi kuzeye bırakın, kayadan kaçın, Bloom’u dispelleyip kalkanı kırın ve bossları tek tek bitirin.",
      "captions": [
        {
          "startSec": 101.09,
          "endSec": 109.54,
          "text": "Özetle: Batı Boşluğu’nda tanklayın, ateşi kuzeye bırakın, kayadan kaçın, Bloom’u dispelleyip kalkanı kırın ve bossları tek tek bitirin."
        }
      ],
      "summaryItems": [
        {
          "text": "Üç bossu da Batı Boşluğu’nda tankla",
          "revealU": 0.06
        },
        {
          "text": "Chaos Brand’de swap + ateşi kuzeye taşı",
          "revealU": 0.26
        },
        {
          "text": "Okçuları boss yanında cleave ile kes",
          "revealU": 0.45
        },
        {
          "text": "Boulder hattından çık · Bloom’u 5sn dolmadan dispelle",
          "revealU": 0.65
        },
        {
          "text": "60k Prismatic Aegis kır ve 2. turda tek tek bitir",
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

export const HYJAL_SYLVESTRIS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-sylvestris",
  "raidId": "hyjal",
  "bossName": "Sylvestris Dusksong",
  "biomeLabel": "Verdant Labyrinth · 4. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-sylvestris.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-sylvestris-tr.mp3?v=3",
  "totalDurationSec": 99.62,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#sylvestris",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "archer-elf",
      "label": "Sylvestris",
      "x": 46,
      "y": 46,
      "facingDeg": 180,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 39,
      "y": 46,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 44,
      "y": 38,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 49,
      "y": 44.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 52,
      "y": 44.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 55,
      "y": 44.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 49.5,
      "y": 47.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 52.5,
      "y": 47.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 55.5,
      "y": 47.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 22.8,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 24.8,
      "y": 49.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 27.2,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 29.2,
      "y": 49.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 21,
      "y": 30,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 27,
      "y": 27,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 19,
      "y": 42,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 19,
      "y": 54,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 22,
      "y": 64,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 29,
      "y": 68,
      "visible": true
    },
    {
      "id": "storm",
      "role": "add",
      "label": "Stormwraith",
      "x": 48,
      "y": 48,
      "visible": false,
      "scale": 0.9,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Sylvestris Dusksong",
      "shortSubtitle": "Ortak can · %80 Stormwraith · %60 binek",
      "stepBannerTitle": "Sylvestris Dusksong",
      "startSec": 0,
      "endSec": 9.94,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Ortak can havuzlu 3 fazlı karşılaşma.",
        "%80’de Stormwraith iner, %60’ta bineğine biner."
      ],
      "transcript": "Sylvestris Dusksong ortak can havuzuna sahip üç fazlı bir karşılaşmadır: önce okçu, sonra Stormwraith, en son binek fazı.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.02,
          "text": "Sylvestris Dusksong ortak can havuzuna sahip üç fazlı bir karşılaşmadır: önce okçu, sonra Stormwraith, en son binek fazı."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1
          }
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Pozisyonlar",
      "shortSubtitle": "1 tank dışa çevirir · Ranged 25yd/10yd spread",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 9.94,
      "endSec": 18.84,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "1 tank bossu raid’den dışa tutar.",
        "Ranged 25 yard geride 10’ar yard ayrık dizilir."
      ],
      "transcript": "Tek tank bossu raid’den uzağa çevirir. Ranged ve healerlar yirmi beş yard geride onar yard ayrık durur.",
      "captions": [
        {
          "startSec": 9.94,
          "endSec": 17.93,
          "text": "Tek tank bossu raid’den uzağa çevirir. Ranged ve healerlar yirmi beş yard geride onar yard ayrık durur."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 42,
            "y": 48,
            "zoom": 1.12
          },
          "zones": [
            {
              "id": "rs",
              "kind": "ring",
              "x": 24,
              "y": 48,
              "r": 15,
              "tone": "blue",
              "dashed": true,
              "label": "25yd Geri · 10yd Spread",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "charged",
      "index": 3,
      "title": "Ricochet & Charged Shot",
      "shortSubtitle": "11sn sekme · 17sn 4sn ~9.300 + itme",
      "stepBannerTitle": "Ricochet & Charged Shot",
      "startSec": 18.84,
      "endSec": 27.6,
      "fightTimeStartSec": 11,
      "fightTimeEndSec": 22,
      "bullets": [
        "Ricochet (~850) yakın oyunculara seker.",
        "Charged Shot 4sn cast sonrası ~9.300 ve 10yd geri iter."
      ],
      "transcript": "Ricochet on bir saniyede seker, Charged Shot ise dört saniyelik castte tanka sert vurup on yard geri iter.",
      "captions": [
        {
          "startSec": 18.84,
          "endSec": 26.69,
          "text": "Ricochet on bir saniyede seker, Charged Shot ise dört saniyelik castte tanka sert vurup on yard geri iter."
        }
      ],
      "castBar": {
        "spellName": "Charged Shot (~9.300)",
        "durationSec": 4,
        "startU": 0.15,
        "endU": 0.65,
        "tone": "danger"
      },
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "rain",
      "index": 4,
      "title": "Rain of Arrows",
      "shortSubtitle": "~20sn · ~2.000/sn · Halkadan çık",
      "stepBannerTitle": "Rain of Arrows",
      "startSec": 27.6,
      "endSec": 34.58,
      "fightTimeStartSec": 20,
      "fightTimeEndSec": 30,
      "bullets": [
        "Zemindeki halkaya saniyede ~2.000 ok iner.",
        "%80 altında melee’yi de hedefler; hemen dışına çıkın."
      ],
      "transcript": "Rain of Arrows saniyede iki bin hasar vurur; halka belirdiğinde hemen yürüyüp çıkın.",
      "captions": [
        {
          "startSec": 27.6,
          "endSec": 33.67,
          "text": "Rain of Arrows saniyede iki bin hasar vurur; halka belirdiğinde hemen yürüyüp çıkın."
        }
      ],
      "arrows": [
        {
          "fromX": 22,
          "fromY": 64,
          "toX": 30,
          "toY": 72,
          "tone": "white",
          "dashed": true,
          "label": "Halkadan Çık",
          "startU": 0.25,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "ra",
              "kind": "circle",
              "x": 22,
              "y": 64,
              "r": 6.5,
              "tone": "danger",
              "label": "~2.000/sn Ok",
              "startU": 0.15,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "grace",
      "index": 5,
      "title": "%80 Harabe & Stormwraith",
      "shortSubtitle": "Elune's Grace (-%99 DR) · Hedef Stormwraith",
      "stepBannerTitle": "%80 Harabe & Stormwraith",
      "startSec": 34.58,
      "endSec": 42.82,
      "fightTimeStartSec": 40,
      "fightTimeEndSec": 52,
      "bullets": [
        "%80’de Sylvestris GD harabesine zıplayıp %99 hasar azaltma alır.",
        "Tüm raid hemen inen Stormwraith’e döner."
      ],
      "transcript": "Yüzde seksende Sylvestris güneydoğu harabesine sıçrayıp dokunulmaz olur; herkes Stormwraith’e döner.",
      "captions": [
        {
          "startSec": 34.58,
          "endSec": 41.9,
          "text": "Yüzde seksende Sylvestris güneydoğu harabesine sıçrayıp dokunulmaz olur; herkes Stormwraith’e döner."
        }
      ],
      "healthBars": [
        {
          "title": "Sylvestris",
          "startPct": 82,
          "endPct": 78,
          "thresholdPct": 80,
          "thresholdLabel": "%80: Harabe",
          "tone": "blue",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "arrows": [
        {
          "fromX": 46,
          "fromY": 46,
          "toX": 74,
          "toY": 74,
          "tone": "blue",
          "dashed": true,
          "label": "-%99 DR Harabeye Sıçrar",
          "startU": 0.18,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0.5,
          "actors": {
            "boss": {
              "x": 74,
              "y": 74,
              "glowing": "blue"
            },
            "storm": {
              "visible": true,
              "opacity": 1,
              "x": 46,
              "y": 46
            }
          }
        }
      ]
    },
    {
      "id": "stormleap",
      "index": 6,
      "title": "Rupture & Storm Leap",
      "shortSubtitle": "11sn kanama · 16sn sıçrama + yavaşlatma",
      "stepBannerTitle": "Rupture & Storm Leap",
      "startSec": 42.82,
      "endSec": 52.44,
      "fightTimeStartSec": 52,
      "fightTimeEndSec": 64,
      "bullets": [
        "Storm Leap inişte ~2.000 Nature ve %30 slow bırakır.",
        "İniş noktasındaki oyuncuları 4sn ağır iyileştirin."
      ],
      "transcript": "Storm Leap sıçradığı alana iki bin Nature ve yavaşlatma vurur. Healerlar hedef bölgeyi dört saniye hızlıca toplar.",
      "captions": [
        {
          "startSec": 42.82,
          "endSec": 51.53,
          "text": "Storm Leap sıçradığı alana iki bin Nature ve yavaşlatma vurur. Healerlar hedef bölgeyi dört saniye hızlıca toplar."
        }
      ],
      "popups": [
        {
          "x": 46,
          "y": 36,
          "text": "Storm Leap (~2k + Slow) · 4sn Ağır Heal",
          "tone": "blue",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "ruination",
      "index": 7,
      "title": "Ruination Laneti",
      "shortSubtitle": "32–34sn · 5 Curse · 15sn = ~10.000 ölüm!",
      "stepBannerTitle": "Ruination Laneti",
      "startSec": 52.44,
      "endSec": 64.01,
      "fightTimeStartSec": 64,
      "fightTimeEndSec": 78,
      "bullets": [
        "5 oyuncuya ölümcül Curse atar.",
        "Mage ve Druidler 15sn dolmadan ANINDA decurse etmeli!"
      ],
      "transcript": "Her otuz iki saniyede beş oyuncuya Ruination laneti düşer. On beş saniyede on bin vurur; Mage ve Druidler anında decurse etmelidir.",
      "captions": [
        {
          "startSec": 52.44,
          "endSec": 63.1,
          "text": "Her otuz iki saniyede beş oyuncuya Ruination laneti düşer. On beş saniyede on bin vurur; Mage ve Druidler anında decurse etmelidir."
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h2",
          "toActorId": "r2",
          "tone": "emerald",
          "startU": 0.35,
          "endU": 0.82,
          "label": "ANINDA Decurse!"
        }
      ],
      "popups": [
        {
          "x": 30,
          "y": 20,
          "text": "Ruination Curse: 15sn = ~10.000 Ölüm!",
          "tone": "danger",
          "startU": 0.15,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r2": {
              "glowing": "crimson"
            },
            "r4": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "r2": {
              "glowing": null
            },
            "r4": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "mounted",
      "index": 8,
      "title": "%60 Binek Fazı",
      "shortSubtitle": "Sylvestris Stormwraith’e biner",
      "stepBannerTitle": "%60 Binek Fazı",
      "startSec": 64.01,
      "endSec": 71.93,
      "fightTimeStartSec": 85,
      "fightTimeEndSec": 96,
      "bullets": [
        "%60 canda bineğine oturur; tüm yetenekler sürer.",
        "Ok yağmuru ve lanetleri aynı anda yönetin."
      ],
      "transcript": "Yüzde altmışta Sylvestris Stormwraith’e biner ve önceki tüm yetenekler birleşik devam eder.",
      "captions": [
        {
          "startSec": 64.01,
          "endSec": 71.02,
          "text": "Yüzde altmışta Sylvestris Stormwraith’e biner ve önceki tüm yetenekler birleşik devam eder."
        }
      ],
      "healthBars": [
        {
          "title": "Ortak Can (%60 Binek)",
          "startPct": 62,
          "endPct": 58,
          "thresholdPct": 60,
          "thresholdLabel": "%60: Binek",
          "tone": "emerald",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 46,
              "y": 43,
              "glowing": null
            },
            "storm": {
              "visible": true,
              "x": 46,
              "y": 49,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "dualthreat",
      "index": 9,
      "title": "İki Tank Threat",
      "shortSubtitle": "1 tank Stormwraith · 2. tank Sylvestris",
      "stepBannerTitle": "İki Tank Threat",
      "startSec": 71.93,
      "endSec": 80.95,
      "fightTimeStartSec": 96,
      "fightTimeEndSec": 108,
      "bullets": [
        "Binek fazında iki ayrı threat tablosu çalışır.",
        "DPS Stormwraith ve cleave ile ortak canı bitirir."
      ],
      "transcript": "Bir tank Stormwraith’i, ikinci tank Sylvestris’i tutar. DPS cleave ile ortak canı hızla indirir.",
      "captions": [
        {
          "startSec": 71.93,
          "endSec": 80.04,
          "text": "Bir tank Stormwraith’i, ikinci tank Sylvestris’i tutar. DPS cleave ile ortak canı hızla indirir."
        }
      ],
      "popups": [
        {
          "x": 46,
          "y": 32,
          "text": "1 Tank Stormwraith · 2. Tank Sylvestris",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "glowing": "gold"
            },
            "ot1": {
              "x": 39,
              "y": 40,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "aura",
      "index": 10,
      "title": "Lightning Aura",
      "shortSubtitle": "Her 2.5sn ~190 · Sürekli grup HoT",
      "stepBannerTitle": "Lightning Aura",
      "startSec": 80.95,
      "endSec": 89.5,
      "fightTimeStartSec": 108,
      "fightTimeEndSec": 118,
      "bullets": [
        "Son fazda düzenli doğa hasarı birikir.",
        "Raid HoT ve decurse temposunu bozmayın."
      ],
      "transcript": "Son fazda Lightning Aura sürekli grup hasarı vurur; healerlar düzenli HoT tutarken decurselar aksatılmaz.",
      "captions": [
        {
          "startSec": 80.95,
          "endSec": 88.58,
          "text": "Son fazda Lightning Aura sürekli grup hasarı vurur; healerlar düzenli HoT tutarken decurselar aksatılmaz."
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 36,
          "text": "Lightning Aura → Sürekli Grup HoT",
          "tone": "emerald",
          "startU": 0.2,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "summary",
      "index": 11,
      "title": "Savaş Özeti",
      "shortSubtitle": "10yd spread · %80 değiştir · Decurse · 2 tank",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 89.5,
      "endSec": 99.62,
      "fightTimeStartSec": 118,
      "fightTimeEndSec": 118,
      "bullets": [
        "Ranged 25yd/10yd spread; Rain of Arrows’tan çık.",
        "%80’de Stormwraith’e dön ve Ruination’ı anında decurse et.",
        "%60 binek fazında 2 ayrı tank threat tut."
      ],
      "transcript": "Özetle: On yard ayrı durun, ok yağmurundan çıkın, yüzde seksende Stormwraith’e dönüp Ruination’ı hemen decurse edin ve binek fazında iki tank threat kurun.",
      "captions": [
        {
          "startSec": 89.5,
          "endSec": 99.62,
          "text": "Özetle: On yard ayrı durun, ok yağmurundan çıkın, yüzde seksende Stormwraith’e dönüp Ruination’ı hemen decurse edin ve binek fazında iki tank threat kurun."
        }
      ],
      "summaryItems": [
        {
          "text": "Ranged 25yd geri / 10yd ayrık; Rain of Arrows’tan çık",
          "revealU": 0.06
        },
        {
          "text": "%80’de Sylvestris GD harabesinde dokunulmaz → Stormwraith kes",
          "revealU": 0.32
        },
        {
          "text": "Ruination Curse (5 hedef · 15sn=10k): ANINDA decurse!",
          "revealU": 0.58
        },
        {
          "text": "%60 binek fazında 2 ayrı tank threat kur",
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
