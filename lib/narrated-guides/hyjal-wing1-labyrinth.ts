import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_ANCIENT_OF_DECAY_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-ancient-of-decay",
  "raidId": "hyjal",
  "bossName": "Ancient of Decay",
  "biomeLabel": "Verdant Labyrinth · 2. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-ancient-of-decay.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-ancient-of-decay-tr.mp3?v=2",
  "totalDurationSec": 108.29,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#ancientofdecay",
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
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 62,
      "y": 18,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 49,
      "y": 29,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 52,
      "y": 28.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 55,
      "y": 29,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 49.5,
      "y": 33,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 52.5,
      "y": 33.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 55.5,
      "y": 33,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 41,
      "y": 40.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 43.5,
      "y": 39.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 46.5,
      "y": 40,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 49,
      "y": 41,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 45,
      "y": 44.2,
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
      "id": "r7",
      "role": "ranged",
      "x": 36,
      "y": 40,
      "visible": true
    },
    {
      "id": "mush1",
      "role": "add",
      "label": "Mantar",
      "x": 42,
      "y": 20,
      "visible": false,
      "scale": 0.45,
      "opacity": 0
    },
    {
      "id": "mush2",
      "role": "add",
      "label": "Mantar",
      "x": 38,
      "y": 24,
      "visible": false,
      "scale": 0.45,
      "opacity": 0
    },
    {
      "id": "mush3",
      "role": "add",
      "label": "Mantar",
      "x": 36,
      "y": 29,
      "visible": false,
      "scale": 0.45,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Ancient of Decay",
      "shortSubtitle": "Verdant Labyrinth · 2. Boss · Saat Yönü Rotasyon",
      "startSec": 0,
      "endSec": 10.92,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "2 Tank ile oynanır; her Rotting Breath sonrası taunt-swap yapılır.",
        "Mycosis hastalığı dış arkaya taşınıp manuel dispel edilir (kalıcı mantar havuzu bırakır).",
        "Her 51 saniyede bir Putrefaction sırasında tüm raid saat yönünde ilerler."
      ],
      "transcript": "Ancient of Decay karşılaşmasında iki tank gerekir; savaş Mycosis mantarları, Rotting Breath tank swapı ve elli bir saniyelik Putrefaction yürüyüşü etrafında döner.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 10.56,
          "text": "Ancient of Decay karşılaşmasında iki tank gerekir; savaş Mycosis mantarları, Rotting Breath tank swapı ve elli bir saniyelik Putrefaction yürüyüşü etrafında döner."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "scale": 1
            }
          },
          "zones": [
            {
              "id": "rim",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 34,
              "tone": "emerald",
              "label": "Kenar Rotasyonu (Asla Ortaya Çekme)",
              "dashed": true,
              "opacity": 0.55
            }
          ]
        },
        {
          "u": 0.65,
          "actors": {
            "boss": {
              "scale": 1.06
            }
          },
          "zones": [
            {
              "id": "rim",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 34,
              "tone": "emerald",
              "label": "Saat Yönü 4+ Nokta",
              "dashed": true,
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Başlangıç Dizilimi & 4 Nokta",
      "shortSubtitle": "Kenarda Tankla · Asla Ortada Durma",
      "startSec": 10.92,
      "endSec": 27.58,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "Boss asla ortaya çekilmez; arena kenarında ve yüzü raid’den dışa dönük tanklanır.",
        "Off-Tank hemen yanında, melee arkasında, ranged ve healerlar ~20 yard geride durur.",
        "Kenar boyunca saat yönünde en az 4 temiz nokta belirlenerek ilerlenir."
      ],
      "transcript": "Bossu asla ortada değil daima arena kenarında tutun; Ana Tank yüzü dışa dönük dururken Off-Tank hemen yanında bekler. Melee arkasında, ranged ve healerlar yirmi yard geride kalır; ekip kenar boyunca saat yönünde en az dört nokta döner.",
      "captions": [
        {
          "startSec": 10.92,
          "endSec": 19.25,
          "text": "Bossu asla ortada değil daima arena kenarında tutun; Ana Tank yüzü dışa dönük dururken Off-Tank hemen yanında bekler."
        },
        {
          "startSec": 19.25,
          "endSec": 27.22,
          "text": "Melee arkasında, ranged ve healerlar yirmi yard geride kalır; ekip kenar boyunca saat yönünde en az dört nokta döner."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 50,
              "y": 48
            },
            "mt1": {
              "x": 52,
              "y": 40
            }
          },
          "zones": [
            {
              "id": "no-mid",
              "kind": "circle",
              "x": 50,
              "y": 48,
              "r": 10,
              "tone": "danger",
              "label": "Ortada Tanklama YASAK",
              "dashed": true,
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.55,
          "actors": {
            "boss": {
              "x": 56,
              "y": 22,
              "facingDeg": -75
            },
            "mt1": {
              "x": 58,
              "y": 14
            },
            "ot1": {
              "x": 62,
              "y": 18
            }
          },
          "zones": [
            {
              "id": "edge-1",
              "kind": "circle",
              "x": 56,
              "y": 20,
              "r": 8,
              "tone": "gold",
              "label": "1. Kenar Nokta",
              "dashed": true,
              "opacity": 0.7
            },
            {
              "id": "ranged-20",
              "kind": "circle",
              "x": 44,
              "y": 46,
              "r": 10,
              "tone": "blue",
              "label": "Ranged & Heal (~20yd)",
              "dashed": true,
              "opacity": 0.6
            }
          ]
        }
      ]
    },
    {
      "id": "putrid-strike",
      "index": 3,
      "title": "Putrid Strike (Tank Vuruşu)",
      "shortSubtitle": "8. sn & her ~13sn · ~3.300 Fiziksel",
      "startSec": 27.58,
      "endSec": 37.97,
      "fightTimeStartSec": 8,
      "fightTimeEndSec": 14,
      "bullets": [
        "İlk vuruş 0:08’de gelir, ardından her ~13 saniyede bir aktif tanka ~3.300 vurur.",
        "Healerlar aktif tankın canını her zaman dolu tutar."
      ],
      "transcript": "Sekizinci saniyeden başlayarak her on üç saniyede bir gelen Putrid Strike aktif tanka yaklaşık üç bin üç yüz hasar vurur; tankı daima full tutun.",
      "captions": [
        {
          "startSec": 27.58,
          "endSec": 37.61,
          "text": "Sekizinci saniyeden başlayarak her on üç saniyede bir gelen Putrid Strike aktif tanka yaklaşık üç bin üç yüz hasar vurur; tankı daima full tutun."
        }
      ],
      "castBar": {
        "spellName": "Putrid Strike (~3.300)",
        "durationSec": 1,
        "startU": 0.15,
        "endU": 0.5,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 58,
          "y": 10,
          "text": "-3.300 Fiziksel",
          "tone": "danger",
          "startU": 0.5,
          "endU": 0.88
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h2",
          "toActorId": "mt1",
          "tone": "emerald",
          "startU": 0.52,
          "endU": 0.9,
          "label": "Tank Full Heal"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "glowing": null
            }
          }
        },
        {
          "u": 0.45,
          "actors": {
            "mt1": {
              "glowing": "crimson"
            },
            "boss": {
              "scale": 1.08
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "mt1": {
              "glowing": "emerald"
            },
            "boss": {
              "scale": 1
            }
          }
        }
      ]
    },
    {
      "id": "mycosis",
      "index": 4,
      "title": "Mycosis (Arka Mantar Bırakma)",
      "shortSubtitle": "Her ~12sn · 3 Hedef · Totem/Abolish Yasak!",
      "startSec": 37.97,
      "endSec": 58.8,
      "fightTimeStartSec": 14,
      "fightTimeEndSec": 27,
      "bullets": [
        "Her ~12 saniyede 3 oyuncuya Disease bırakır; dispel edilince yerde KALICI turuncu mantar çıkar.",
        "Mantarlara basan herkese Mycosis bulaşır ve Spore-Scarred (+%20 Nature hasarı/stack) birikir.",
        "Taşıyıcılar bossun arkasına (hareket yolunun dışına) çıkıp manuel Cure Disease ister — Disease Cleansing Totem ve Abolish ASLA kullanılmaz!"
      ],
      "transcript": "Her on iki saniyede üç oyuncuya Mycosis bulaşır; dispellendiğinde yerde kalıcı turuncu mantarlar bırakır ve her dispel Spore-Scarred ile alınan doğa hasarını yüzde yirmi artırır. Hastalığı alanlar bossun arkasına, saat yönü yolundan uzağa yürüyüp manuel dispel ister; Disease Totem veya Abolish kesinlikle kullanmayın.",
      "captions": [
        {
          "startSec": 37.97,
          "endSec": 49.27,
          "text": "Her on iki saniyede üç oyuncuya Mycosis bulaşır; dispellendiğinde yerde kalıcı turuncu mantarlar bırakır ve her dispel Spore-Scarred ile alınan doğa hasarını yüzde yirmi artırır."
        },
        {
          "startSec": 49.27,
          "endSec": 58.44,
          "text": "Hastalığı alanlar bossun arkasına, saat yönü yolundan uzağa yürüyüp manuel dispel ister; Disease Totem veya Abolish kesinlikle kullanmayın."
        }
      ],
      "popups": [
        {
          "x": 40,
          "y": 16,
          "text": "Manuel Dispel → Kalıcı Mantar!",
          "tone": "gold",
          "startU": 0.5,
          "endU": 0.92
        },
        {
          "x": 62,
          "y": 44,
          "text": "Totem & Abolish YASAK",
          "tone": "danger",
          "startU": 0.15,
          "endU": 0.55
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "r1",
          "tone": "emerald",
          "startU": 0.52,
          "endU": 0.78,
          "label": "Cure Disease"
        },
        {
          "fromActorId": "h2",
          "toActorId": "m4",
          "tone": "emerald",
          "startU": 0.58,
          "endU": 0.84,
          "label": "Cleanse"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r1": {
              "glowing": "crimson"
            },
            "m4": {
              "glowing": "crimson"
            },
            "r7": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.45,
          "actors": {
            "r1": {
              "x": 42,
              "y": 20,
              "glowing": "crimson"
            },
            "m4": {
              "x": 38,
              "y": 24,
              "glowing": "crimson"
            },
            "r7": {
              "x": 36,
              "y": 29,
              "glowing": "crimson"
            }
          },
          "zones": [
            {
              "id": "dump",
              "kind": "circle",
              "x": 39,
              "y": 24,
              "r": 7,
              "tone": "gold",
              "label": "Arka Dış Kenar (Dispel Alanı)",
              "dashed": true,
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.78,
          "actors": {
            "r1": {
              "x": 38,
              "y": 45,
              "glowing": null
            },
            "m4": {
              "x": 49.5,
              "y": 33,
              "glowing": null
            },
            "r7": {
              "x": 36,
              "y": 40,
              "glowing": null
            },
            "mush1": {
              "visible": true,
              "scale": 0.55,
              "opacity": 0.95
            },
            "mush2": {
              "visible": true,
              "scale": 0.55,
              "opacity": 0.95
            },
            "mush3": {
              "visible": true,
              "scale": 0.55,
              "opacity": 0.95
            }
          },
          "zones": [
            {
              "id": "dump",
              "kind": "circle",
              "x": 39,
              "y": 24,
              "r": 7,
              "tone": "danger",
              "label": "Kalıcı Mantar (+%20 Nature!)",
              "opacity": 0.55
            }
          ]
        }
      ]
    },
    {
      "id": "rotting-breath",
      "index": 5,
      "title": "Rotting Breath (Tank Swap)",
      "shortSubtitle": "Her ~18sn · -%25 Heal Stack · Ön Koni",
      "startSec": 58.8,
      "endSec": 75.48,
      "fightTimeStartSec": 18,
      "fightTimeEndSec": 28,
      "bullets": [
        "Yaklaşık her 18 saniyede bir önündeki tanka aldığı iyileştirmeyi stack başına %25 düşüren nefes vurur.",
        "Her Rotting Breath sonrası diğer tank hemen taunt-swap yapar; kimse öne geçmez."
      ],
      "transcript": "Yaklaşık her on sekiz saniyede gelen Rotting Breath, tankın aldığı iyileştirmeyi her stackte yüzde yirmi beş azaltır. Her nefesten sonra diğer tank derhal taunt atıp değişmelidir ve tank dışında kimse öne geçmemelidir.",
      "captions": [
        {
          "startSec": 58.8,
          "endSec": 67.37,
          "text": "Yaklaşık her on sekiz saniyede gelen Rotting Breath, tankın aldığı iyileştirmeyi her stackte yüzde yirmi beş azaltır."
        },
        {
          "startSec": 67.37,
          "endSec": 75.12,
          "text": "Her nefesten sonra diğer tank derhal taunt atıp değişmelidir ve tank dışında kimse öne geçmemelidir."
        }
      ],
      "castBar": {
        "spellName": "Rotting Breath (-%25 Heal)",
        "durationSec": 1.5,
        "startU": 0.12,
        "endU": 0.48,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 64,
          "y": 12,
          "text": "TAUNT SWAP!",
          "tone": "gold",
          "startU": 0.5,
          "endU": 0.92
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "ot1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.48,
          "endU": 0.72,
          "label": "Taunt Swap"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "x": 58,
              "y": 14
            },
            "ot1": {
              "x": 62,
              "y": 18
            },
            "boss": {
              "facingDeg": -75
            }
          },
          "zones": [
            {
              "id": "rb",
              "kind": "cone",
              "x": 56,
              "y": 22,
              "angleDeg": -75,
              "spreadDeg": 75,
              "length": 16,
              "tone": "danger",
              "label": "Rotting Breath (-%25 Heal)",
              "opacity": 0.85
            }
          ]
        },
        {
          "u": 0.65,
          "actors": {
            "mt1": {
              "x": 62,
              "y": 18,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 58,
              "y": 14,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "rb",
              "kind": "cone",
              "x": 56,
              "y": 22,
              "angleDeg": -75,
              "spreadDeg": 75,
              "length": 16,
              "tone": "danger",
              "label": "Ön Açı Yasak",
              "opacity": 0.35
            }
          ]
        }
      ]
    },
    {
      "id": "putrefaction",
      "index": 6,
      "title": "Putrefaction (Saat Yönü Yürüyüş)",
      "shortSubtitle": "0:29 & her 51sn · 8sn Kanal · 5sn Sonra Patlama",
      "startSec": 75.48,
      "endSec": 94.1,
      "fightTimeStartSec": 29,
      "fightTimeEndSec": 44,
      "bullets": [
        "Boss iki elini havaya kaldırdığında 8 saniyelik Putrefaction kanalı başlar.",
        "Herkesin altında mantar çıkar ve 5 saniye sonra ~2.000 AoE patlar.",
        "Tüm raid kanal boyunca kenardan saat yönünde yürüyüp son mantardan da uzaklaşır; sonra tekrar pozisyon alınır."
      ],
      "transcript": "Yirmi dokuzuncu saniyede ve ardından her elli bir saniyede bir boss iki elini havaya kaldırıp Putrefaction kanalını açar. Sekiz saniye boyunca herkesin altında mantar çıkar ve beş saniye sonra iki bin alan hasarıyla patlar; tüm raid saat yönünde yürüyüp temiz alana geçer.",
      "captions": [
        {
          "startSec": 75.48,
          "endSec": 83.59,
          "text": "Yirmi dokuzuncu saniyede ve ardından her elli bir saniyede bir boss iki elini havaya kaldırıp Putrefaction kanalını açar."
        },
        {
          "startSec": 83.59,
          "endSec": 93.74,
          "text": "Sekiz saniye boyunca herkesin altında mantar çıkar ve beş saniye sonra iki bin alan hasarıyla patlar; tüm raid saat yönünde yürüyüp temiz alana geçer."
        }
      ],
      "castBar": {
        "spellName": "Putrefaction (8sn Kanal)",
        "durationSec": 8,
        "startU": 0.08,
        "endU": 0.75,
        "isChannel": true,
        "tone": "emerald"
      },
      "popups": [
        {
          "x": 74,
          "y": 40,
          "text": "Saat Yönünde Yürü! (~2k Patlama)",
          "tone": "gold",
          "startU": 0.35,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 56,
              "y": 22,
              "facingDeg": -75,
              "scale": 1.1
            },
            "mt1": {
              "x": 58,
              "y": 14
            },
            "ot1": {
              "x": 62,
              "y": 18
            }
          }
        },
        {
          "u": 0.82,
          "actors": {
            "boss": {
              "x": 73,
              "y": 46,
              "facingDeg": 0,
              "scale": 1
            },
            "mt1": {
              "x": 81,
              "y": 46,
              "glowing": null
            },
            "ot1": {
              "x": 78,
              "y": 52,
              "glowing": null
            },
            "m1": {
              "x": 65,
              "y": 42
            },
            "m2": {
              "x": 65,
              "y": 46
            },
            "m3": {
              "x": 65,
              "y": 50
            },
            "m4": {
              "x": 62,
              "y": 43
            },
            "m5": {
              "x": 62,
              "y": 48
            },
            "m6": {
              "x": 62,
              "y": 52
            },
            "h1": {
              "x": 53,
              "y": 42
            },
            "h2": {
              "x": 54,
              "y": 46
            },
            "h3": {
              "x": 54,
              "y": 50
            },
            "h4": {
              "x": 52,
              "y": 54
            },
            "h5": {
              "x": 51,
              "y": 48
            },
            "r1": {
              "x": 45,
              "y": 40
            },
            "r2": {
              "x": 44,
              "y": 45
            },
            "r3": {
              "x": 44,
              "y": 50
            },
            "r4": {
              "x": 45,
              "y": 55
            },
            "r5": {
              "x": 47,
              "y": 58
            },
            "r6": {
              "x": 49,
              "y": 43
            },
            "r7": {
              "x": 42,
              "y": 48
            }
          },
          "zones": [
            {
              "id": "old-spores",
              "kind": "circle",
              "x": 54,
              "y": 26,
              "r": 9,
              "tone": "danger",
              "label": "Patlayan Eski Mantar (~2k)",
              "dashed": true,
              "opacity": 0.7
            },
            {
              "id": "new-spot",
              "kind": "circle",
              "x": 73,
              "y": 46,
              "r": 8,
              "tone": "emerald",
              "label": "2. Temiz Nokta",
              "dashed": true,
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "loop-summary",
      "index": 7,
      "title": "Döngü & Özet (1:20 Tekrar)",
      "shortSubtitle": "Kenarda Tut · Swap At · Saat Yönünde Dön",
      "startSec": 94.1,
      "endSec": 108.29,
      "fightTimeStartSec": 80,
      "fightTimeEndSec": 92,
      "bullets": [
        "1:20 civarında ikinci Putrefaction ile döngü devam eder.",
        "Kenardan tankla · Nefeste swapla · Mycosis arkada manuel dispelle · Eller kalkınca saat yönünde yürü."
      ],
      "transcript": "Bir dakika yirminci saniyede yeni Putrefaction dalgasıyla döngü tekrarlanır. Bossu kenarda tutun, nefeste tank değiştirin, Mycosis’i arkaya çıkarıp manuel dispelle temizleyin ve saat yönünde dönerek bossu indirin.",
      "captions": [
        {
          "startSec": 94.1,
          "endSec": 108.29,
          "text": "Bir dakika yirminci saniyede yeni Putrefaction dalgasıyla döngü tekrarlanır. Bossu kenarda tutun, nefeste tank değiştirin, Mycosis’i arkaya çıkarıp manuel dispelle temizleyin ve saat yönünde dönerek bossu indirin."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 73,
              "y": 46,
              "facingDeg": 0
            },
            "mt1": {
              "x": 81,
              "y": 46
            },
            "ot1": {
              "x": 78,
              "y": 52
            }
          },
          "zones": [
            {
              "id": "loop-rim",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 34,
              "tone": "emerald",
              "label": "1:20 Yeni Putrefaction → Saat Yönü",
              "dashed": true,
              "opacity": 0.65
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "boss": {
              "x": 64,
              "y": 74,
              "facingDeg": 55
            },
            "mt1": {
              "x": 68,
              "y": 81
            },
            "ot1": {
              "x": 62,
              "y": 81
            }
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
  "biomeLabel": "Verdant Labyrinth · 3. Boss (Konsey)",
  "arenaImage": "/images/raids/hyjal-summit/boss-timelost-battalion.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-timelost-battalion-tr.mp3?v=2",
  "totalDurationSec": 71.88,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#battalion",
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
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 30,
      "y": 40,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 33,
      "y": 46,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 36,
      "y": 45.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 39,
      "y": 46,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 33.5,
      "y": 50,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 36.5,
      "y": 50.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 39.5,
      "y": 50,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 60,
      "y": 46.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 62.5,
      "y": 45.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 65.5,
      "y": 46,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 68,
      "y": 47,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 64,
      "y": 50.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 56,
      "y": 30,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 60,
      "y": 36,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 56,
      "y": 43,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 55,
      "y": 51,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 59,
      "y": 58,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 55,
      "y": 65,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 64,
      "y": 64,
      "visible": true
    },
    {
      "id": "basaltus",
      "role": "add",
      "label": "Basaltus",
      "x": 31,
      "y": 54,
      "visible": false,
      "scale": 0.72,
      "opacity": 0
    },
    {
      "id": "astraea",
      "role": "add",
      "label": "Astraea",
      "x": 31,
      "y": 42,
      "visible": false,
      "scale": 0.72,
      "opacity": 0
    },
    {
      "id": "archer1",
      "role": "add",
      "label": "Archer",
      "x": 33,
      "y": 45,
      "visible": true,
      "scale": 0.48,
      "opacity": 0.9
    },
    {
      "id": "archer2",
      "role": "add",
      "label": "Archer",
      "x": 33,
      "y": 51,
      "visible": true,
      "scale": 0.48,
      "opacity": 0.9
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Time-Lost Battalion",
      "shortSubtitle": "1. Bölge · 3. Boss · 3 Komutan Sırayla (~%45 Devir)",
      "startSec": 0,
      "endSec": 10.54,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Sırayla Vaelorian → Basaltus → Astraea gelir; aktif olan ~%45 HP’ye inince sıradaki devreye girer.",
        "İlk turda kimse ölmez (eski boss ~12sn daha kalır); tüm komutanlar ikinci turda bitirilir!"
      ],
      "transcript": "Time-Lost Battalion üç komutanın sırayla sahneye çıktığı iki turlu bir savaştır; aktif boss yüzde kırk beş cana indiğinde bir sonraki komutan batı geçidinden girer.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 10.18,
          "text": "Time-Lost Battalion üç komutanın sırayla sahneye çıktığı iki turlu bir savaştır; aktif boss yüzde kırk beş cana indiğinde bir sonraki komutan batı geçidinden girer."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 29,
              "y": 48
            }
          },
          "zones": [
            {
              "id": "wgap",
              "kind": "circle",
              "x": 29,
              "y": 48,
              "r": 11,
              "tone": "gold",
              "label": "Batı Boşluğu (Okçular Burada Durur)",
              "dashed": true,
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "positions-vaelorian",
      "index": 2,
      "title": "Batı Geçidi & Vaelorian (Chaos Brand)",
      "shortSubtitle": "Okçuların Durduğu Yerde Tankla · Ateş Kuzeye",
      "startSec": 10.54,
      "endSec": 27.05,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 22,
      "bullets": [
        "Tüm bosslar batı geçidinin hemen içindeki okçu noktasında tanklanır; ranged/healerlar 25yd doğuda yayılır.",
        "Vaelorian girişte Chaos Brand vurur: Hemen tank swapla, işaretli tank ateşi KUZEYE döküp döner.",
        "Fel Kindling (5 Magic) dispellenir; 2 Archer + Huntress gelir, melee okçuları bossla cleave eder.",
        "Metamorphosis (~35sn): Gevşek yayıl (~1.300 splash)."
      ],
      "transcript": "Tüm komutanları batı geçidinin hemen içinde tanklayın; Vaelorian inince ilk Chaos Brand vurduğu tank hemen değişir ve ateşi kuzeye döker. Gelen iki okçu bosun yanında durur ve melee tarafından cleave ile kesilir; Metamorphosis sırasında gevşek yayılın.",
      "captions": [
        {
          "startSec": 10.54,
          "endSec": 19.34,
          "text": "Tüm komutanları batı geçidinin hemen içinde tanklayın; Vaelorian inince ilk Chaos Brand vurduğu tank hemen değişir ve ateşi kuzeye döker."
        },
        {
          "startSec": 19.34,
          "endSec": 26.69,
          "text": "Gelen iki okçu bosun yanında durur ve melee tarafından cleave ile kesilir; Metamorphosis sırasında gevşek yayılın."
        }
      ],
      "popups": [
        {
          "x": 31,
          "y": 16,
          "text": "Chaos Brand → Kuzeye Koş!",
          "tone": "danger",
          "startU": 0.45,
          "endU": 0.95
        },
        {
          "x": 38,
          "y": 42,
          "text": "Archers Boss Üstünde Cleave",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.75
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "ot1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.42,
          "endU": 0.62,
          "label": "Chaos Swap"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "x": 22,
              "y": 48
            },
            "ot1": {
              "x": 30,
              "y": 40
            }
          },
          "zones": [
            {
              "id": "east25",
              "kind": "ring",
              "x": 60,
              "y": 48,
              "r": 15,
              "tone": "blue",
              "label": "Ranged & Heal (~25yd Doğu)",
              "dashed": true,
              "opacity": 0.55
            }
          ]
        },
        {
          "u": 0.55,
          "actors": {
            "mt1": {
              "x": 30,
              "y": 17,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 22,
              "y": 48,
              "glowing": "gold"
            },
            "boss": {
              "scale": 1.08
            }
          },
          "zones": [
            {
              "id": "nf",
              "kind": "circle",
              "x": 30,
              "y": 17,
              "r": 6.5,
              "tone": "danger",
              "label": "Kuzey Ateş Bırakma",
              "opacity": 0.75
            }
          ]
        }
      ]
    },
    {
      "id": "basaltus",
      "index": 3,
      "title": "Basaltus (Boulder Toss & Curse)",
      "shortSubtitle": "Baktığı Yöne Kaya Yuvarlar · Hizada Durma",
      "startSec": 27.05,
      "endSec": 44.86,
      "fightTimeStartSec": 32,
      "fightTimeEndSec": 48,
      "bullets": [
        "~%45 Vaelorian’da devreye girer; Curse of the Mountain hemen decurse edilir.",
        "Avalanche Wave (4sn cast): ~650 / ~950 raid hasarı öncesi canları doldur; OT Claw ve Sapling addlerini tutar.",
        "Boulder Toss: Basaltus baktığı yöne ~1.900 hasarlı kaya yuvarlar — hizadan çekil veya yakınsan içinden geç!"
      ],
      "transcript": "Vaelorian yüzde kırk beşe inince Basaltus aynı noktada devralınır; dağ laneti hemen decurse edilir ve Avalanche öncesi raid doldurulur. Boulder Toss castinde Basaltus baktığı doğrultuya hızlı bir kaya yuvarlar; yolundan yana kaçın veya yakınsanız bossun içinden geçin.",
      "captions": [
        {
          "startSec": 27.05,
          "endSec": 35.93,
          "text": "Vaelorian yüzde kırk beşe inince Basaltus aynı noktada devralınır; dağ laneti hemen decurse edilir ve Avalanche öncesi raid doldurulur."
        },
        {
          "startSec": 35.93,
          "endSec": 44.5,
          "text": "Boulder Toss castinde Basaltus baktığı doğrultuya hızlı bir kaya yuvarlar; yolundan yana kaçın veya yakınsanız bossun içinden geçin."
        }
      ],
      "castBar": {
        "spellName": "Avalanche Wave (4sn)",
        "durationSec": 4,
        "startU": 0.2,
        "endU": 0.6,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 46,
          "y": 58,
          "text": "Boulder Hattından Çık! (~1.900)",
          "tone": "danger",
          "startU": 0.55,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "opacity": 0.45
            },
            "basaltus": {
              "visible": true,
              "scale": 0.95,
              "opacity": 1,
              "x": 29,
              "y": 48
            },
            "mt1": {
              "x": 22,
              "y": 48,
              "glowing": null
            },
            "ot1": {
              "x": 32,
              "y": 39,
              "glowing": null
            }
          },
          "zones": [
            {
              "id": "boulder",
              "kind": "cone",
              "x": 29,
              "y": 48,
              "angleDeg": 18,
              "spreadDeg": 26,
              "length": 34,
              "tone": "danger",
              "label": "Boulder Toss Hattı",
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "boss": {
              "visible": false,
              "opacity": 0
            },
            "m4": {
              "x": 36,
              "y": 43
            },
            "m5": {
              "x": 36,
              "y": 44
            }
          }
        }
      ]
    },
    {
      "id": "astraea-aegis",
      "index": 4,
      "title": "Astraea (Arcane Bloom & Prismatic Aegis)",
      "shortSubtitle": "Bloom Anında Dispel · 60k Kalkanı Herkes Kırsın",
      "startSec": 44.86,
      "endSec": 62.11,
      "fightTimeStartSec": 55,
      "fightTimeEndSec": 75,
      "bullets": [
        "Arcane Bloom (5sn): Hemen Magic dispel at; gecikirse ~3.000 patlama + 1dk ~650/sn alan bırakır.",
        "Dryad zehrini temizle, Sapling + Archer’ı Astraea üstünde erit.",
        "Prismatic Aegis (60.000 HP kalkan): 5sn sonra 2sn’de bir ~2.200 seker → Birkaç yard açılıp kalkanı anında kır!"
      ],
      "transcript": "Astraea sahnedeyken Arcane Bloom alan oyuncuyu beş saniye dolmadan mutlaka dispelle temizleyin, aksi halde ölümcül alan bırakır. Altmış bin canlık Prismatic Aegis açıldığında herkes birkaç yard ayrılıp tüm hasarla kalkanı kırmalıdır.",
      "captions": [
        {
          "startSec": 44.86,
          "endSec": 53.71,
          "text": "Astraea sahnedeyken Arcane Bloom alan oyuncuyu beş saniye dolmadan mutlaka dispelle temizleyin, aksi halde ölümcül alan bırakır."
        },
        {
          "startSec": 53.71,
          "endSec": 61.75,
          "text": "Altmış bin canlık Prismatic Aegis açıldığında herkes birkaç yard ayrılıp tüm hasarla kalkanı kırmalıdır."
        }
      ],
      "castBar": {
        "spellName": "Prismatic Aegis (60.000 HP)",
        "durationSec": 5,
        "startU": 0.42,
        "endU": 0.88,
        "tone": "blue"
      },
      "popups": [
        {
          "x": 64,
          "y": 40,
          "text": "Arcane Bloom ANINDA Dispel!",
          "tone": "emerald",
          "startU": 0.12,
          "endU": 0.48
        },
        {
          "x": 30,
          "y": 36,
          "text": "60k Kalkanı 5sn İçinde Kır!",
          "tone": "blue",
          "startU": 0.5,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "r3",
          "tone": "emerald",
          "startU": 0.18,
          "endU": 0.46,
          "label": "Bloom Dispel"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "basaltus": {
              "opacity": 0.45
            },
            "astraea": {
              "visible": true,
              "scale": 0.95,
              "opacity": 1,
              "x": 29,
              "y": 48,
              "glowing": "blue"
            },
            "r3": {
              "glowing": "crimson"
            }
          },
          "zones": [
            {
              "id": "aegis",
              "kind": "circle",
              "x": 29,
              "y": 48,
              "r": 9.5,
              "tone": "blue",
              "label": "Prismatic Aegis (60k)",
              "opacity": 0.8
            }
          ]
        },
        {
          "u": 0.7,
          "actors": {
            "basaltus": {
              "visible": false,
              "opacity": 0
            },
            "astraea": {
              "glowing": "gold"
            },
            "r3": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "second-turns",
      "index": 5,
      "title": "İkinci Tur & Bitiriş",
      "shortSubtitle": "Astraea %45 → Vaelorian Döner · Tek Tek İndir",
      "startSec": 62.11,
      "endSec": 71.88,
      "fightTimeStartSec": 80,
      "fightTimeEndSec": 96,
      "bullets": [
        "Astraea %45’te Vaelorian geri döner (ilk vuruşu Chaos Brand; boş tank yoksa işaretli tank ateşi güvenli kenara serer).",
        "Her ölen komutandan sonra diğeri kalan HP’siyle döner; dakikada bir gelen yedek dalgayı 3. tank/off-tank tutar."
      ],
      "transcript": "Astraea yüzde kırk beşe inince Vaelorian geri döner ve ardından kalan diğer iki komutan sırayla sahneye çıkarak düşük canlarıyla tek tek bitirilir.",
      "captions": [
        {
          "startSec": 62.11,
          "endSec": 71.88,
          "text": "Astraea yüzde kırk beşe inince Vaelorian geri döner ve ardından kalan diğer iki komutan sırayla sahneye çıkarak düşük canlarıyla tek tek bitirilir."
        }
      ],
      "popups": [
        {
          "x": 32,
          "y": 36,
          "text": "2. Tur: Astraea %45 → Vaelorian → Bitir!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.92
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
              "y": 48,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "focus",
              "kind": "circle",
              "x": 29,
              "y": 48,
              "r": 11,
              "tone": "gold",
              "label": "Üçü Birden Döner → Tek Tek Bitir",
              "dashed": true,
              "opacity": 0.75
            }
          ]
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
  "arenaImage": "/images/raids/hyjal-summit/boss-sylvestris.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-sylvestris-tr.mp3?v=2",
  "totalDurationSec": 66.77,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#sylvestris",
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
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 44,
      "y": 38,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 49,
      "y": 44,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 52,
      "y": 43.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 55,
      "y": 44,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 49.5,
      "y": 48,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 52.5,
      "y": 48.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 55.5,
      "y": 48,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 20,
      "y": 46.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 22.5,
      "y": 45.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 25.5,
      "y": 46,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 28,
      "y": 47,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 24,
      "y": 50.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 22,
      "y": 24,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 30,
      "y": 22,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 18,
      "y": 36,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 19,
      "y": 52,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 23,
      "y": 66,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 32,
      "y": 72,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 28,
      "y": 38,
      "visible": true
    },
    {
      "id": "storm",
      "role": "add",
      "bossVariant": "hippogryph",
      "label": "Stormwraith",
      "x": 50,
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
      "shortSubtitle": "1. Bölge · 4. Boss · Ortak Can (%80 · %60 Fazları)",
      "startSec": 0,
      "endSec": 10.13,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Ortak HP havuzu: %100–80 Sylvestris tek · %80–60 Stormwraith · %60–0 ikisi birden.",
        "Tüm savaş boyunca 10 yard spread ve %80–60’ta acil Ruination decurse kuralı uygulanır."
      ],
      "transcript": "Sylvestris Dusksong ve hipogrifi Stormwraith ortak can havuzunu paylaşır; savaş yüzde seksen ve yüzde altmış can eşiklerinde üç aşamaya ayrılır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.77,
          "text": "Sylvestris Dusksong ve hipogrifi Stormwraith ortak can havuzunu paylaşır; savaş yüzde seksen ve yüzde altmış can eşiklerinde üç aşamaya ayrılır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 46,
              "y": 46
            }
          },
          "zones": [
            {
              "id": "p-phases",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 30,
              "tone": "emerald",
              "label": "Ortak Can: %80 Harabe · %60 Binek",
              "dashed": true,
              "opacity": 0.55
            }
          ]
        }
      ]
    },
    {
      "id": "phase1",
      "index": 2,
      "title": "1. Faz (%100–80): Ricochet & Charged Shot",
      "shortSubtitle": "Yüzünü Çevir · 10yd Spread · Charged Geri İter",
      "startSec": 10.13,
      "endSec": 27.31,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 25,
      "bullets": [
        "Tank Sylvestris’i dışa çevirir; melee arkasında, ranged/healerlar 25yd geride 10 yard ayrık durur.",
        "Ricochet (her 11sn): 10yd içinde seker (~850); 10yd spread ile sekmeyi kes.",
        "Charged Shot (her 17sn · 4sn cast): ~9.300 fiziksel + 10yd knockback → Tank hemen yerine yürür.",
        "Rain of Arrows (~20sn): ~2.000/sn alan bırakır, anında çık! (%80’den sonra meleye de gelir, ranged meleye hiç yaklaşmaz)."
      ],
      "transcript": "Birinci fazda Ana Tank Sylvestris’i dışa çevirir, ranged oyuncular yirmi beş yard geride birbirinden on yard ayrık durur ki Ricochet sıçramasın. On yedi saniyede gelen Charged Shot tankı on yard geri iter, Rain of Arrows’dan ise anında çıkılır.",
      "captions": [
        {
          "startSec": 10.13,
          "endSec": 19.34,
          "text": "Birinci fazda Ana Tank Sylvestris’i dışa çevirir, ranged oyuncular yirmi beş yard geride birbirinden on yard ayrık durur ki Ricochet sıçramasın."
        },
        {
          "startSec": 19.34,
          "endSec": 26.95,
          "text": "On yedi saniyede gelen Charged Shot tankı on yard geri iter, Rain of Arrows’dan ise anında çıkılır."
        }
      ],
      "castBar": {
        "spellName": "Charged Shot (~9.300)",
        "durationSec": 4,
        "startU": 0.35,
        "endU": 0.72,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 32,
          "y": 60,
          "text": "Rain of Arrows: Hemen Çık!",
          "tone": "danger",
          "startU": 0.55,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 46,
              "y": 46
            }
          },
          "zones": [
            {
              "id": "spread25",
              "kind": "ring",
              "x": 24,
              "y": 48,
              "r": 22,
              "tone": "blue",
              "label": "Ranged 25yd Geri · 10yd Spread",
              "dashed": true,
              "opacity": 0.55
            },
            {
              "id": "rain",
              "kind": "circle",
              "x": 24,
              "y": 58,
              "r": 7.5,
              "tone": "danger",
              "label": "Rain of Arrows (~2k/sn)",
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "r5": {
              "x": 30,
              "y": 74
            },
            "r4": {
              "x": 14,
              "y": 50
            }
          },
          "zones": [
            {
              "id": "rain",
              "kind": "circle",
              "x": 24,
              "y": 58,
              "r": 7.5,
              "tone": "danger",
              "label": "Boş Alan",
              "opacity": 0.35
            }
          ]
        }
      ]
    },
    {
      "id": "phase2",
      "index": 3,
      "title": "2. Faz (%80–60): Stormwraith & Ruination",
      "shortSubtitle": "Elune's Grace (-%99 Hasar) · Ruination Anında Decurse!",
      "startSec": 27.31,
      "endSec": 47.06,
      "fightTimeStartSec": 26,
      "fightTimeEndSec": 46,
      "bullets": [
        "%80’de Sylvestris harabeye sıçrayıp Elune’s Grace (-%99 hasar) açar — hemen bırakıp inen Stormwraith’e dön!",
        "Rupture (11sn): Tanka 10sn kanama · Storm Leap (16sn): Rastgele oyuncuya sıçrar (10yd ~2.000 + %30 yavaşlatma), tank yerinde kalır.",
        "Ruination (her 32–34sn): 5 oyuncuya Curse atar — 15sn sonra ~10.000 Shadow ile öldürür → ANINDA DECURSE!"
      ],
      "transcript": "Yüzde seksende Sylvestris harabeye sıçrar ve Elune’s Grace açarak yüzde doksan dokuz hasar azaltır; herkes inen Stormwraith’e döner. Stormwraith her otuz iki saniyede beş kişiye Ruination laneti atar; on beş saniyede on bin gölge hasarıyla patladığı için hemen decurse şarttır.",
      "captions": [
        {
          "startSec": 27.31,
          "endSec": 36.6,
          "text": "Yüzde seksende Sylvestris harabeye sıçrar ve Elune’s Grace açarak yüzde doksan dokuz hasar azaltır; herkes inen Stormwraith’e döner."
        },
        {
          "startSec": 36.6,
          "endSec": 46.7,
          "text": "Stormwraith her otuz iki saniyede beş kişiye Ruination laneti atar; on beş saniyede on bin gölge hasarıyla patladığı için hemen decurse şarttır."
        }
      ],
      "popups": [
        {
          "x": 30,
          "y": 34,
          "text": "Ruination Curse (15sn=~10k) ANINDA DECURSE!",
          "tone": "danger",
          "startU": 0.35,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "r2",
          "toActorId": "r1",
          "tone": "emerald",
          "startU": 0.42,
          "endU": 0.75,
          "label": "Decurse"
        },
        {
          "fromActorId": "h2",
          "toActorId": "m2",
          "tone": "emerald",
          "startU": 0.48,
          "endU": 0.82,
          "label": "Decurse"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 74,
              "y": 74,
              "glowing": "blue",
              "scale": 0.82
            },
            "storm": {
              "visible": true,
              "x": 46,
              "y": 46,
              "scale": 1,
              "opacity": 1
            },
            "r1": {
              "glowing": "crimson"
            },
            "m2": {
              "glowing": "crimson"
            },
            "r4": {
              "glowing": "crimson"
            }
          },
          "zones": [
            {
              "id": "ruin-dr",
              "kind": "circle",
              "x": 74,
              "y": 74,
              "r": 8.5,
              "tone": "blue",
              "label": "Elune's Grace (-%99 DR)",
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.82,
          "actors": {
            "r1": {
              "glowing": null
            },
            "m2": {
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
      "id": "phase3",
      "index": 4,
      "title": "3. Faz (%60–0): Binekli İkili Savaş",
      "shortSubtitle": "Her Biri Ayrı Tankta · Leap Sonrası Ani Heal",
      "startSec": 47.06,
      "endSec": 66.77,
      "fightTimeStartSec": 46,
      "fightTimeEndSec": 72,
      "bullets": [
        "%60’ta Sylvestris Stormwraith’in sırtına biner ve iki kit birden çalışır; cleave ve Sunder Stormwraith üzerinden ikisini de vurur.",
        "1. Tank Stormwraith’i, 2. Tank Sylvestris’in threatini tutar; Lightning Aura (10yd ~190/2.5sn) çalışır.",
        "Her Storm Leap sonrası ~4sn boyunca Sylvestris iniş noktasındakileri tarar — hedeflere anında heal!"
      ],
      "transcript": "Yüzde altmışta Sylvestris Stormwraith’in sırtına biner; birinci tank hipogrifte, ikinci tank ise Sylvestris threatinde dururken raid Stormwraith’e vurur. Her Storm Leap sonrası Sylvestris sıçrama alanına ateş açacağı için inilen oyunculara hızlı iyileştirme verilir ve aynı spread düzeniyle savaş bitirilir.",
      "captions": [
        {
          "startSec": 47.06,
          "endSec": 56.78,
          "text": "Yüzde altmışta Sylvestris Stormwraith’in sırtına biner; birinci tank hipogrifte, ikinci tank ise Sylvestris threatinde dururken raid Stormwraith’e vurur."
        },
        {
          "startSec": 56.78,
          "endSec": 66.77,
          "text": "Her Storm Leap sonrası Sylvestris sıçrama alanına ateş açacağı için inilen oyunculara hızlı iyileştirme verilir ve aynı spread düzeniyle savaş bitirilir."
        }
      ],
      "popups": [
        {
          "x": 46,
          "y": 34,
          "text": "%60 Binek: 2 Tank Ayrı Threat!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "m4",
          "tone": "emerald",
          "startU": 0.55,
          "endU": 0.9,
          "label": "Storm Leap 4sn Heal"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 46,
              "y": 43,
              "scale": 0.92,
              "glowing": null
            },
            "storm": {
              "visible": true,
              "x": 46,
              "y": 49,
              "scale": 1.05,
              "opacity": 1
            },
            "mt1": {
              "x": 39,
              "y": 49,
              "glowing": "gold"
            },
            "ot1": {
              "x": 39,
              "y": 41,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "mounted",
              "kind": "circle",
              "x": 46,
              "y": 46,
              "r": 10,
              "tone": "emerald",
              "label": "Binek + Cleave (2 Tank Threat)",
              "dashed": true,
              "opacity": 0.75
            }
          ]
        }
      ]
    }
  ]
}
