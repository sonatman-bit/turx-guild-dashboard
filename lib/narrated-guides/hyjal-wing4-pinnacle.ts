import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_COUNCIL_OF_THORNS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-council-of-thorns",
  "raidId": "hyjal",
  "bossName": "Council of Thorns",
  "biomeLabel": "4. Bölge (The Pinnacle) · 11. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-council-of-thorns.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-council-of-thorns-tr.mp3?v=2",
  "totalDurationSec": 69.65,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#council",
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "elder-druid",
      "label": "Mave & Baelin",
      "x": 65,
      "y": 45,
      "facingDeg": 0,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 61,
      "y": 41,
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 22,
      "y": 45,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 64,
      "y": 48,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 67,
      "y": 47.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 70,
      "y": 48,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 64.5,
      "y": 52,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 67.5,
      "y": 52.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 70.5,
      "y": 52,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 61,
      "y": 56.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 63.5,
      "y": 55.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 66.5,
      "y": 56,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 69,
      "y": 57,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 65,
      "y": 60.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 26,
      "y": 39,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 28,
      "y": 56,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 62,
      "y": 34,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 69,
      "y": 35,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 71,
      "y": 56,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 61,
      "y": 61,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 58,
      "y": 52,
      "visible": true
    },
    {
      "id": "sendariel",
      "role": "add",
      "label": "Sendariel",
      "x": 24,
      "y": 48,
      "visible": true,
      "scale": 0.78,
      "opacity": 1
    },
    {
      "id": "starsong",
      "role": "add",
      "label": "Starsong",
      "x": 75,
      "y": 65,
      "visible": true,
      "scale": 0.78,
      "opacity": 1
    },
    {
      "id": "treant1",
      "role": "add",
      "label": "Treant",
      "x": 18,
      "y": 52,
      "visible": false,
      "scale": 0.48,
      "opacity": 0
    },
    {
      "id": "treant2",
      "role": "add",
      "label": "Treant",
      "x": 20,
      "y": 42,
      "visible": false,
      "scale": 0.48,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Council of Thorns",
      "shortSubtitle": "4. Bölge · 11. Boss · 4 Druid · Ortak HP & 4 Tank",
      "startSec": 0,
      "endSec": 11.66,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Baelin, Mave, Lady Starsong ve Elder Sendariel tek HP havuzunu paylaşır; her biri ayrı tank ister (4 Tank).",
        "Sendariel batı platformunda kitelanırken geri kalan 3 boss doğuda kesilir."
      ],
      "transcript": "Council of Thorns tek can havuzunu paylaşan dört druidden oluşur ve dört tank gerektirir; Sendariel batıda tutulurken diğer üç druid altmış yard ötedeki doğu avlusunda kesilir.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 11.3,
          "text": "Council of Thorns tek can havuzunu paylaşan dört druidden oluşur ve dört tank gerektirir; Sendariel batıda tutulurken diğer üç druid altmış yard ötedeki doğu avlusunda kesilir."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "wplat",
              "kind": "ring",
              "x": 25,
              "y": 48,
              "r": 12,
              "tone": "blue",
              "label": "Batı: Sendariel + Kite",
              "dashed": true,
              "opacity": 0.7
            },
            {
              "id": "eplat",
              "kind": "ring",
              "x": 67,
              "y": 52,
              "r": 16,
              "tone": "gold",
              "label": "Doğu (~60yd): 3 Boss",
              "dashed": true,
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "sendariel-west",
      "index": 2,
      "title": "Batı Platform: Sendariel, Treant Kite & Hurricane",
      "shortSubtitle": "Treantlara Vurma · Frost Trap Altında Halka Kite",
      "startSec": 11.66,
      "endSec": 32.66,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 38,
      "bullets": [
        "Sendariel batı platformda 1 tank, 2 healer ve 1–2 Hunter/Frost Mage ile kalır.",
        "0:16 & her ~35sn Treant doğar: Tank hepsini platform etrafında kesintisiz kitelar, yavaşlatılırlar ama ÖLDÜRÜLMEZ!",
        "0:33 & her 49sn Hurricane (~1.050/3sn + %25 slow): Alanından hemen çık (doğu raid menzil dışındadır)."
      ],
      "transcript": "Batı platformda kalan Sendariel tankı her otuz beş saniyede doğan tüm Treantları toplayıp Frost Trap ve yavaşlatmalar altında daire etrafında kitelar; Treantlar kesinlikle öldürülmez. Kırk dokuz saniyede bir gelen Hurricane alanından çıkın; doğudaki ana raid zaten altmış yard uzağında güvendedir.",
      "captions": [
        {
          "startSec": 11.66,
          "endSec": 23.95,
          "text": "Batı platformda kalan Sendariel tankı her otuz beş saniyede doğan tüm Treantları toplayıp Frost Trap ve yavaşlatmalar altında daire etrafında kitelar; Treantlar kesinlikle öldürülmez."
        },
        {
          "startSec": 23.95,
          "endSec": 32.3,
          "text": "Kırk dokuz saniyede bir gelen Hurricane alanından çıkın; doğudaki ana raid zaten altmış yard uzağında güvendedir."
        }
      ],
      "popups": [
        {
          "x": 25,
          "y": 31,
          "text": "Treantları ÖLDÜRME! Frost Trap Kite",
          "tone": "blue",
          "startU": 0.25,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0.2,
          "actors": {
            "treant1": {
              "visible": true,
              "x": 18,
              "y": 54,
              "opacity": 1
            },
            "treant2": {
              "visible": true,
              "x": 20,
              "y": 41,
              "opacity": 1
            },
            "h1": {
              "x": 30,
              "y": 56
            },
            "h2": {
              "x": 21,
              "y": 58
            }
          },
          "zones": [
            {
              "id": "ftrap",
              "kind": "circle",
              "x": 24,
              "y": 48,
              "r": 10,
              "tone": "blue",
              "label": "Frost Trap Kite Halkası",
              "dashed": true,
              "opacity": 0.8
            }
          ]
        },
        {
          "u": 0.8,
          "actors": {
            "treant1": {
              "x": 28,
              "y": 38
            },
            "treant2": {
              "x": 31,
              "y": 47
            },
            "r1": {
              "x": 17,
              "y": 44
            },
            "r2": {
              "x": 22,
              "y": 59
            }
          }
        }
      ]
    },
    {
      "id": "mave-baelin",
      "index": 3,
      "title": "Mave (Tranquility Kick) & Baelin (Bear CD)",
      "shortSubtitle": "Tranquility Kesin Kes! · Bear Maul 4× Hasar · Roar +%5",
      "startSec": 32.66,
      "endSec": 52.78,
      "fightTimeStartSec": 21,
      "fightTimeEndSec": 65,
      "bullets": [
        "Mave (0:21 & ~22sn · 1.5sn cast): HER Tranquility kesilmelidir! Kaçarsa ~350.000 HP iyileştirir.",
        "Baelin (70sn döngü): 30sn Cat → 30sn Bear (her 6sn 4× Maul! Tank CD şart) → Empowering Roar (+%5 kalıcı hasar tüm boss/addlere) → 10sn Stun."
      ],
      "transcript": "Doğuda Mave her yirmi iki saniyede bir buçuk saniyelik Tranquility cast eder; kaçarsa dört bossu üç yüz elli bin iyileştirdiği için tank, rogue ve shamanlar hepsini keser. Baelin otuz saniye kedi formundan sonra otuz saniye ayı formuna geçip dört kat Maul vurur; tank cooldownlarını mutlaka ayı formuna saklayın.",
      "captions": [
        {
          "startSec": 32.66,
          "endSec": 43.44,
          "text": "Doğuda Mave her yirmi iki saniyede bir buçuk saniyelik Tranquility cast eder; kaçarsa dört bossu üç yüz elli bin iyileştirdiği için tank, rogue ve shamanlar hepsini keser."
        },
        {
          "startSec": 43.44,
          "endSec": 52.42,
          "text": "Baelin otuz saniye kedi formundan sonra otuz saniye ayı formuna geçip dört kat Maul vurur; tank cooldownlarını mutlaka ayı formuna saklayın."
        }
      ],
      "castBar": {
        "spellName": "Tranquility (1.5sn — KICK!)",
        "durationSec": 1.5,
        "startU": 0.15,
        "endU": 0.45,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 65,
          "y": 34,
          "text": "Mave Tranquility KICK!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.58
        },
        {
          "x": 56,
          "y": 42,
          "text": "Baelin Ayı: 4x Maul = Tank CD!",
          "tone": "danger",
          "startU": 0.58,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "m1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.28,
          "endU": 0.46,
          "label": "Kick!"
        }
      ],
      "keyframes": [
        {
          "u": 0.65,
          "actors": {
            "mt1": {
              "glowing": "gold"
            },
            "boss": {
              "scale": 1.12
            }
          }
        }
      ]
    },
    {
      "id": "starsong-los",
      "index": 4,
      "title": "Lady Starsong (GD Sütunu LOS & Swarm)",
      "shortSubtitle": "Starsurge’da Sütun Arkasına Çekil · Swarm Anında Cure",
      "startSec": 52.78,
      "endSec": 69.65,
      "fightTimeStartSec": 47,
      "fightTimeEndSec": 75,
      "bullets": [
        "Starsong güneydoğu sütununun yanında tanklanır; 3sn Starsurge atınca tank sütun arkasına geçip LOS keser!",
        "Moonfire dispellenir ve tank 3yd mor çemberden çıkar.",
        "Mass Insect Swarm (0:47 & her 47sn): 5 kişiye ~1.100/3sn zehir — anında Cure Poison!"
      ],
      "transcript": "Lady Starsong’u güneydoğu sütunu yanında tanklayın; üç saniyelik Starsurge başlarken tank sütun arkasına geçip görüşü keserse büyü bozulur. Moonfire çemberinden çıkın ve kırk yedi saniyede bir gelen Mass Insect Swarm zehrini hemen temizleyerek savaşı bitirin.",
      "captions": [
        {
          "startSec": 52.78,
          "endSec": 62.16,
          "text": "Lady Starsong’u güneydoğu sütunu yanında tanklayın; üç saniyelik Starsurge başlarken tank sütun arkasına geçip görüşü keserse büyü bozulur."
        },
        {
          "startSec": 62.16,
          "endSec": 69.65,
          "text": "Moonfire çemberinden çıkın ve kırk yedi saniyede bir gelen Mass Insect Swarm zehrini hemen temizleyerek savaşı bitirin."
        }
      ],
      "castBar": {
        "spellName": "Starsurge (3sn — SÜTUN LOS!)",
        "durationSec": 3,
        "startU": 0.18,
        "endU": 0.58,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 76,
          "y": 56,
          "text": "Tank GD Sütun Arkasına LOS Alır!",
          "tone": "gold",
          "startU": 0.4,
          "endU": 0.92
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h4",
          "toActorId": "r6",
          "tone": "emerald",
          "startU": 0.55,
          "endU": 0.9,
          "label": "Swarm Poison + Moonfire"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "starsong": {
              "x": 75,
              "y": 65,
              "glowing": "crimson"
            },
            "m6": {
              "x": 72,
              "y": 62
            }
          },
          "zones": [
            {
              "id": "los",
              "kind": "circle",
              "x": 79,
              "y": 69,
              "r": 5,
              "tone": "gold",
              "label": "GD Sütunu (LOS)",
              "opacity": 0.85
            }
          ]
        },
        {
          "u": 0.58,
          "actors": {
            "m6": {
              "x": 81,
              "y": 71,
              "glowing": "emerald"
            }
          }
        }
      ]
    }
  ]
}

export const HYJAL_NYTHUS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-nythus",
  "raidId": "hyjal",
  "bossName": "Nythus the Dreambound",
  "biomeLabel": "4. Bölge (The Pinnacle) · 12. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-nythus.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-nythus-tr.mp3?v=2",
  "totalDurationSec": 70.27,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#nythus",
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "dragon",
      "label": "Nythus (KB)",
      "x": 26,
      "y": 28,
      "facingDeg": 90,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 24,
      "y": 44,
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 30,
      "y": 43,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 44,
      "y": 34,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 47,
      "y": 33.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 50,
      "y": 34,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 44.5,
      "y": 38,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 47.5,
      "y": 38.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 50.5,
      "y": 38,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 49,
      "y": 37.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 51.5,
      "y": 36.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 54.5,
      "y": 37,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 57,
      "y": 38,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 53,
      "y": 41.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 48,
      "y": 42,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 51,
      "y": 44,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 55,
      "y": 42,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 57,
      "y": 36,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 52,
      "y": 33,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 75,
      "y": 65,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 79,
      "y": 69,
      "visible": true
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Nythus the Dreambound",
      "shortSubtitle": "4. Bölge · 12. Boss · Sabit Boss · %10 HP’de Biter",
      "startSec": 0,
      "endSec": 10.99,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Nythus yerinden hiç kımıldamaz; karşılaşma %10 HP’de otomatik biter.",
        "2 Tank · Tüm ana grup doğuda sıkı yığın, 1–2 Ranged en dışta tek başına Lightning yemi olur."
      ],
      "transcript": "Nythus the Dreambound yerinden hiç kıpırdamayan bir ejderhadır ve savaş yüzde on canında sona erer; tek grup yığını ve dışarıda yem duran iki ranged ile kontrol edilir.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 10.63,
          "text": "Nythus the Dreambound yerinden hiç kıpırdamayan bir ejderhadır ve savaş yüzde on canında sona erer; tek grup yığını ve dışarıda yem duran iki ranged ile kontrol edilir."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 26,
              "y": 28
            }
          },
          "zones": [
            {
              "id": "win10",
              "kind": "circle",
              "x": 26,
              "y": 28,
              "r": 10,
              "tone": "emerald",
              "label": "Sabit KB · %10 HP Zafer",
              "dashed": true,
              "opacity": 0.65
            }
          ]
        }
      ]
    },
    {
      "id": "positions-lightning",
      "index": 2,
      "title": "Güney Tank · Doğu Stack · 13yd Uzak Bait",
      "shortSubtitle": "Emerald Lightning (Her ~16sn) Sadece Uzaktakilere Vurur",
      "startSec": 10.99,
      "endSec": 29.88,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 20,
      "bullets": [
        "2 Tank güneyde merkezden ~25yd uzakta (dev hitbox), raid & healerlar doğuda (~20yd) tek yığın olur.",
        "1–2 Ranged güneydoğu madalyon üzerinde herkesten >=13yd uzakta tek durur.",
        "Emerald Lightning (her ~16sn · 2sn cast): En uzaktakine atıp 12yd seker — uzaktakiler 13+ yd ayrıksa sadece ~1.500 tek hedef alır!"
      ],
      "transcript": "İki tank güneyde yirmi beş yardda beklerken tüm raid doğuda yirmi yardda tek yığın olur; bir veya iki ranged ise herkesten en az on üç yard uzakta tek başına durur. Böylece on altı saniyede bir gelen Emerald Lightning ana gruba hiç sekmeden yalnızca dışarıdaki yem hedeflere vurur.",
      "captions": [
        {
          "startSec": 10.99,
          "endSec": 21.77,
          "text": "İki tank güneyde yirmi beş yardda beklerken tüm raid doğuda yirmi yardda tek yığın olur; bir veya iki ranged ise herkesten en az on üç yard uzakta tek başına durur."
        },
        {
          "startSec": 21.77,
          "endSec": 29.52,
          "text": "Böylece on altı saniyede bir gelen Emerald Lightning ana gruba hiç sekmeden yalnızca dışarıdaki yem hedeflere vurur."
        }
      ],
      "popups": [
        {
          "x": 75,
          "y": 56,
          "text": "GD >=13yd Yem (12yd Zincir Yemez)",
          "tone": "blue",
          "startU": 0.4,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "boss",
          "toActorId": "r6",
          "tone": "blue",
          "startU": 0.45,
          "endU": 0.82,
          "label": "Emerald Lightning"
        }
      ],
      "keyframes": [
        {
          "u": 0.2,
          "zones": [
            {
              "id": "tank-s",
              "kind": "circle",
              "x": 27,
              "y": 44,
              "r": 6.5,
              "tone": "gold",
              "label": "Tanklar Güney (~25yd)",
              "dashed": true,
              "opacity": 0.7
            },
            {
              "id": "e-stack",
              "kind": "circle",
              "x": 52,
              "y": 38,
              "r": 9.5,
              "tone": "emerald",
              "label": "Doğu Tek Stack (~20yd)",
              "dashed": true,
              "opacity": 0.75
            },
            {
              "id": "se-bait",
              "kind": "circle",
              "x": 77,
              "y": 67,
              "r": 7,
              "tone": "blue",
              "label": "GD >=13yd Yem",
              "dashed": true,
              "opacity": 0.75
            }
          ]
        }
      ]
    },
    {
      "id": "breath-brambles",
      "index": 3,
      "title": "Breath of Decay & Crushing Brambles",
      "shortSubtitle": "18sn Nefeste Swap · 25sn Dolmadan Dikenleri Kır",
      "startSec": 29.88,
      "endSec": 51.14,
      "fightTimeStartSec": 18,
      "fightTimeEndSec": 46,
      "bullets": [
        "Breath of Decay (her 18sn · 3sn cast): ~3.700 Nature + 30sn +%60 Nature debuffı → HER nefeste taunt-swap!",
        "Crushing Brambles (0:30 & her 51sn): 5 kişiyi kökler (~1.600/1.5sn) — 25sn sonra öldürür!",
        "Ana gruptakiler AoE ile hızla kırılır; dışarıdaki ranged kökü de hemen patlatılır."
      ],
      "transcript": "On sekiz saniyede bir gelen Breath of Decay sonrası tank yüzde altmış fazla doğa hasarı alır, bu yüzden her nefeste anında taunt-swap yapılır. Otuzuncu saniyede ve elli bir saniyede bir beş kişiyi saran dikenler yirmi beş saniyede öldürür; yığındakileri cleave ile, uzaktaki yem oyuncuların dikenlerini ise ranged hızlıca kırar.",
      "captions": [
        {
          "startSec": 29.88,
          "endSec": 39.07,
          "text": "On sekiz saniyede bir gelen Breath of Decay sonrası tank yüzde altmış fazla doğa hasarı alır, bu yüzden her nefeste anında taunt-swap yapılır."
        },
        {
          "startSec": 39.07,
          "endSec": 50.78,
          "text": "Otuzuncu saniyede ve elli bir saniyede bir beş kişiyi saran dikenler yirmi beş saniyede öldürür; yığındakileri cleave ile, uzaktaki yem oyuncuların dikenlerini ise ranged hızlıca kırar."
        }
      ],
      "castBar": {
        "spellName": "Breath of Decay (+%60 Nature)",
        "durationSec": 3,
        "startU": 0.12,
        "endU": 0.46,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 27,
          "y": 38,
          "text": "18sn Breath → TAUNT SWAP!",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.58
        },
        {
          "x": 52,
          "y": 28,
          "text": "Crushing Brambles (25sn) Stack Cleave!",
          "tone": "danger",
          "startU": 0.56,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "ot1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.46,
          "endU": 0.65,
          "label": "Breath Swap"
        }
      ],
      "keyframes": [
        {
          "u": 0.42,
          "actors": {
            "mt1": {
              "x": 30,
              "y": 43,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 24,
              "y": 44,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "breath",
              "kind": "cone",
              "x": 26,
              "y": 28,
              "angleDeg": 90,
              "spreadDeg": 55,
              "length": 18,
              "tone": "danger",
              "label": "Breath of Decay",
              "opacity": 0.8
            }
          ]
        },
        {
          "u": 0.72,
          "actors": {
            "m2": {
              "rooted": true
            },
            "h2": {
              "rooted": true
            },
            "r6": {
              "rooted": true
            }
          },
          "zones": [
            {
              "id": "cleave-r",
              "kind": "circle",
              "x": 52,
              "y": 38,
              "r": 9.5,
              "tone": "emerald",
              "label": "AoE ile Kökleri Kır!",
              "opacity": 0.8
            }
          ]
        }
      ]
    },
    {
      "id": "dream-waking",
      "index": 4,
      "title": "Unstable Dream → Dreamless Waking (2× Burn!)",
      "shortSubtitle": "0:51 Mana Doldur · 1:26 10sn Stun + Çift Hasar",
      "startSec": 51.14,
      "endSec": 70.27,
      "fightTimeStartSec": 51,
      "fightTimeEndSec": 96,
      "bullets": [
        "~0:51 Unstable Dream (5sn cast): 30sn boyunca +%15 Haste & devasa Mana Regen (+%15 alınan hasar) — healerlar manayı fuller!",
        "~1:26 Dreamless Waking: Nythus 10sn STUN olur ve ÇİFT HASAR alır → Tüm cooldown ve iksirlerle %10’a düşür!"
      ],
      "transcript": "Elli birinci saniyede açılan Unstable Dream otuz saniye boyunca hız ve mana yenilenmesini patlatır; healerlar manasını tamamen doldurur. Bir yirmi altıda Dreamless Waking ile Nythus on saniye sersemleyip çift hasar alır; tüm cooldown ve iksirleri bu pencerede basarak bossu yüzde ona indirin.",
      "captions": [
        {
          "startSec": 51.14,
          "endSec": 60.55,
          "text": "Elli birinci saniyede açılan Unstable Dream otuz saniye boyunca hız ve mana yenilenmesini patlatır; healerlar manasını tamamen doldurur."
        },
        {
          "startSec": 60.55,
          "endSec": 70.27,
          "text": "Bir yirmi altıda Dreamless Waking ile Nythus on saniye sersemleyip çift hasar alır; tüm cooldown ve iksirleri bu pencerede basarak bossu yüzde ona indirin."
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 29,
          "text": "~0:51 Unstable Dream: Mana Doldur!",
          "tone": "emerald",
          "startU": 0.1,
          "endU": 0.5
        },
        {
          "x": 28,
          "y": 16,
          "text": "~1:26 2x HASAR → %10 BURN!",
          "tone": "gold",
          "startU": 0.52,
          "endU": 0.96
        }
      ],
      "keyframes": [
        {
          "u": 0.25,
          "actors": {
            "h1": {
              "glowing": "emerald"
            },
            "h2": {
              "glowing": "emerald"
            },
            "h3": {
              "glowing": "emerald"
            },
            "h4": {
              "glowing": "emerald"
            },
            "h5": {
              "glowing": "emerald"
            }
          }
        },
        {
          "u": 0.68,
          "actors": {
            "boss": {
              "glowing": "gold",
              "scale": 1.08
            }
          },
          "zones": [
            {
              "id": "double",
              "kind": "circle",
              "x": 26,
              "y": 28,
              "r": 10.5,
              "tone": "gold",
              "label": "Dreamless Waking (2x Hasar!)",
              "opacity": 0.85
            }
          ]
        }
      ]
    }
  ]
}

export const HYJAL_WILD_KING_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-wild-king",
  "raidId": "hyjal",
  "bossName": "The Wild King",
  "biomeLabel": "4. Bölge (The Pinnacle) · Final Boss (13/13)",
  "arenaImage": "/images/raids/hyjal-summit/boss-wild-king.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-wild-king-tr.mp3?v=2",
  "totalDurationSec": 79.94,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#wildking",
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "wild-king",
      "label": "Wild King",
      "x": 50,
      "y": 46,
      "facingDeg": -90,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 36,
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 39,
      "y": 44,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 47,
      "y": 52,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 51.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 53,
      "y": 52,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 47.5,
      "y": 56,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 50.5,
      "y": 56.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 53.5,
      "y": 56,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 46,
      "y": 62.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 48.5,
      "y": 61.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 51.5,
      "y": 62,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 54,
      "y": 63,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 50,
      "y": 66.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 31,
      "y": 61,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 35,
      "y": 68,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 43,
      "y": 73,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 50,
      "y": 75,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 57,
      "y": 73,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 65,
      "y": 68,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 69,
      "y": 61,
      "visible": true
    },
    {
      "id": "cocoon1",
      "role": "add",
      "label": "Koza",
      "x": 46,
      "y": 61,
      "visible": false,
      "scale": 0.5,
      "opacity": 0
    },
    {
      "id": "cocoon2",
      "role": "add",
      "label": "Koza",
      "x": 54,
      "y": 61,
      "visible": false,
      "scale": 0.5,
      "opacity": 0
    },
    {
      "id": "spirit1",
      "role": "add",
      "label": "Spirit (14k)",
      "x": 69,
      "y": 61,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "The Wild King (Final Boss)",
      "shortSubtitle": "4. Bölge · 13. Boss · Hayvan Formları & %85/%65/%44",
      "startSec": 0,
      "endSec": 18.22,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "2 Tank · Kuzey portaldan merkeze çekilir (yüzü kuzeye, tüm raid güneyde).",
        "Her ~40sn’de 30sn’lik rastgele Spider, Thunder Lizard veya Dread Raven formuna geçer; aralarda Cosmic Wrath (~6.400) atar (Grounding Totem yer!)."
      ],
      "transcript": "Hyjal Summit’in final karşılaşması The Wild King, kuzey portaldan merkeze çekilir ve savaş boyunca rastgele örümcek, kertenkele veya kuzgun formlarına dönüşür. Form aralarında tanka attığı altı bin dört yüzlük Cosmic Wrath büyülerini tank grubundaki Grounding Totem karşılar.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 10.34,
          "text": "Hyjal Summit’in final karşılaşması The Wild King, kuzey portaldan merkeze çekilir ve savaş boyunca rastgele örümcek, kertenkele veya kuzgun formlarına dönüşür."
        },
        {
          "startSec": 10.34,
          "endSec": 17.86,
          "text": "Form aralarında tanka attığı altı bin dört yüzlük Cosmic Wrath büyülerini tank grubundaki Grounding Totem karşılar."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 26,
          "text": "Tank Grubunda Grounding Totem (~6.4k Wrath)",
          "tone": "blue",
          "startU": 0.45,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 50,
              "y": 20
            },
            "mt1": {
              "x": 50,
              "y": 15
            }
          }
        },
        {
          "u": 0.45,
          "actors": {
            "boss": {
              "x": 50,
              "y": 46
            },
            "mt1": {
              "x": 50,
              "y": 36,
              "glowing": "blue"
            }
          },
          "zones": [
            {
              "id": "grounding",
              "kind": "circle",
              "x": 50,
              "y": 36,
              "r": 6,
              "tone": "blue",
              "label": "Grounding Totem",
              "opacity": 0.75
            }
          ]
        }
      ]
    },
    {
      "id": "spider-form",
      "index": 2,
      "title": "Spider Form (Stack, Cleanse & 5 Koza)",
      "shortSubtitle": "10yd Stack · Malignancy Cure · 18sn’de Silken Tomb",
      "startSec": 18.22,
      "endSec": 29.69,
      "fightTimeStartSec": 20,
      "fightTimeEndSec": 50,
      "bullets": [
        "Herkes bossun ~10 yard içinde toplanır; iki kez gelen Malignancy zehri anında temizlenir.",
        "~18. saniyede 5 oyuncuyu ~11.000 HP’lik Silken Tomb kozasına alır — dinamit ve Sapper ile hemen kır (Sapperı %65 sonrası örümceğe sakla!)."
      ],
      "transcript": "Spider formunda herkes bossun on yard içinde toplanır, Malignancy zehirleri hemen temizlenir ve on sekizinci saniyede çıkan beş kozayı dinamitle hızlıca kırarsınız.",
      "captions": [
        {
          "startSec": 18.22,
          "endSec": 29.33,
          "text": "Spider formunda herkes bossun on yard içinde toplanır, Malignancy zehirleri hemen temizlenir ve on sekizinci saniyede çıkan beş kozayı dinamitle hızlıca kırarsınız."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 58,
          "text": "10yd Stack · Sapper & Cleave ile Koza Kır!",
          "tone": "emerald",
          "startU": 0.3,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h2",
          "toActorId": "m2",
          "tone": "emerald",
          "startU": 0.35,
          "endU": 0.7,
          "label": "Malignancy Poison"
        }
      ],
      "keyframes": [
        {
          "u": 0.2,
          "actors": {
            "cocoon1": {
              "visible": true,
              "opacity": 1
            },
            "cocoon2": {
              "visible": true,
              "opacity": 1
            },
            "r1": {
              "x": 43,
              "y": 60
            },
            "r2": {
              "x": 45,
              "y": 65
            },
            "r3": {
              "x": 48,
              "y": 67
            },
            "r4": {
              "x": 51,
              "y": 67
            },
            "r5": {
              "x": 54,
              "y": 65
            },
            "r6": {
              "x": 57,
              "y": 62
            },
            "r7": {
              "x": 59,
              "y": 58
            }
          },
          "zones": [
            {
              "id": "sp-stack",
              "kind": "circle",
              "x": 50,
              "y": 59,
              "r": 10.5,
              "tone": "emerald",
              "label": "Spider: 10yd Stack + Sapper",
              "dashed": true,
              "opacity": 0.8
            }
          ]
        }
      ]
    },
    {
      "id": "lizard-form",
      "index": 3,
      "title": "Thunder Lizard (Spread & Savage Slam)",
      "shortSubtitle": "22yd Spread · Tanktan 10+yd Uzak · Slam’den 15yd Kaç",
      "startSec": 29.69,
      "endSec": 46.27,
      "fightTimeStartSec": 50,
      "fightTimeEndSec": 80,
      "bullets": [
        "Ranged/healerlar 22yd geride 5yd ayrık durur; melee & OT aktif tanktan 10+ yard uzakta bekler.",
        "3× Chain Lightning tanka gelir (10yd seker, Grounding Totem sırayla birini yer).",
        "Savage Slam (2×): Rastgele oyuncuya sıçrar (3sn cast → 15yd ~3.350 + 4sn Stun) — yakındakiler koşarak çıkar, melee kovalamaz."
      ],
      "transcript": "Thunder Lizard formunda ranged ve healerlar yirmi iki yard geride beş yard açılır; melee ve Off-Tank ise Zincir Şimşek sekmesin diye aktif tanktan on yard uzakta kalır. Boss Savage Slam için sıçradığında on beş yardlık daireden hemen dışarı çıkın.",
      "captions": [
        {
          "startSec": 29.69,
          "endSec": 40.27,
          "text": "Thunder Lizard formunda ranged ve healerlar yirmi iki yard geride beş yard açılır; melee ve Off-Tank ise Zincir Şimşek sekmesin diye aktif tanktan on yard uzakta kalır."
        },
        {
          "startSec": 40.27,
          "endSec": 45.91,
          "text": "Boss Savage Slam için sıçradığında on beş yardlık daireden hemen dışarı çıkın."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 27,
          "text": "Melee/OT 10+yd Uzak · 15yd Slam Kaç!",
          "tone": "danger",
          "startU": 0.3,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0.2,
          "actors": {
            "cocoon1": {
              "visible": false,
              "opacity": 0
            },
            "cocoon2": {
              "visible": false,
              "opacity": 0
            },
            "ot1": {
              "x": 35,
              "y": 44
            },
            "m1": {
              "x": 43,
              "y": 55
            },
            "m2": {
              "x": 47,
              "y": 57
            },
            "m3": {
              "x": 53,
              "y": 57
            },
            "m4": {
              "x": 57,
              "y": 55
            },
            "r1": {
              "x": 25,
              "y": 59
            },
            "r2": {
              "x": 31,
              "y": 69
            },
            "r3": {
              "x": 40,
              "y": 76
            },
            "r4": {
              "x": 50,
              "y": 78
            },
            "r5": {
              "x": 60,
              "y": 76
            },
            "r6": {
              "x": 69,
              "y": 69
            },
            "r7": {
              "x": 75,
              "y": 59
            }
          },
          "zones": [
            {
              "id": "slam",
              "kind": "circle",
              "x": 50,
              "y": 46,
              "r": 13.5,
              "tone": "danger",
              "label": "15yd Savage Slam (Kaç!)",
              "opacity": 0.78
            }
          ]
        }
      ]
    },
    {
      "id": "raven-form",
      "index": 4,
      "title": "Dread Raven (Bleed Swap & Fear)",
      "shortSubtitle": "Dire Laceration Swap · ~16sn Screech (Dispel / Tremor)",
      "startSec": 46.27,
      "endSec": 57.1,
      "fightTimeStartSec": 80,
      "fightTimeEndSec": 105,
      "bullets": [
        "Dire Laceration (30sn bleed + -%50 heal): Her vuruştan sonra tank swap!",
        "~16. saniyede Screech (5 kişiye Magic Fear): Tremor Totem koy veya hemen Magic dispel at — üstünde Spirit varken korkuyla içine koşma."
      ],
      "transcript": "Dread Raven formunda Dire Laceration kanaması vuran tank hemen değişir ve on altıncı saniyedeki korkuyu Tremor Totem veya Magic dispelle bozarsınız.",
      "captions": [
        {
          "startSec": 46.27,
          "endSec": 56.74,
          "text": "Dread Raven formunda Dire Laceration kanaması vuran tank hemen değişir ve on altıncı saniyedeki korkuyu Tremor Totem veya Magic dispelle bozarsınız."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 29,
          "text": "Dire Laceration SWAP + Screech Dispel/Tremor!",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.92
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "ot1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.3,
          "endU": 0.55,
          "label": "Laceration Swap"
        },
        {
          "fromActorId": "h3",
          "toActorId": "r4",
          "tone": "emerald",
          "startU": 0.5,
          "endU": 0.85,
          "label": "Screech Dispel / Tremor"
        }
      ],
      "keyframes": [
        {
          "u": 0.35,
          "actors": {
            "mt1": {
              "x": 39,
              "y": 44,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 50,
              "y": 36,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "hp-phases",
      "index": 5,
      "title": "%85 Dreamfall · %65 Spirits · %44 Wild Form",
      "shortSubtitle": "Ruhu Boss İçinden Kitelayarak Geç · Havuzdan Çık!",
      "startSec": 57.1,
      "endSec": 79.94,
      "fightTimeStartSec": 110,
      "fightTimeEndSec": 165,
      "bullets": [
        "%85 Dreamfall: Savaş sonuna kadar 2sn’de bir tüm 20 kişiye ~110 Nature vurur (Nature Resistance yardımcı olur).",
        "%65 Wild Spirits (her 8sn · 14.000 HP): Kime kitlenirse bossu teğet geçip yürümeye devam eder (melee cleave + ranged burn; değerse 10yd ~3.400 patlar!).",
        "%44 Wild Form (15sn cast → Kill): Chain Lightning (13sn), Malignancy/Laceration (20sn), Screech, Spiritler ve 10sn’de bir Assimilation havuzları (~1.700 + bossu iyileştirir) — havuzdan anında çık!"
      ],
      "transcript": "Yüzde seksen beşte Dreamfall tüm raide sürekli doğa hasarı başlatır; yüzde altmış beşte ise her sekiz saniyede bir doğan Wild Spiritler hedeflerine kilitlenir. Hedeflenen oyuncu ruhu melee cleave’i için bossun içinden geçirip yürümeye devam eder; yüzde kırk dörtte Wild Form açılınca tüm mekaniklerle birlikte yeşil Assimilation havuzlarından çıkarak finali alırsınız.",
      "captions": [
        {
          "startSec": 57.1,
          "endSec": 67.44,
          "text": "Yüzde seksen beşte Dreamfall tüm raide sürekli doğa hasarı başlatır; yüzde altmış beşte ise her sekiz saniyede bir doğan Wild Spiritler hedeflerine kilitlenir."
        },
        {
          "startSec": 67.44,
          "endSec": 79.94,
          "text": "Hedeflenen oyuncu ruhu melee cleave’i için bossun içinden geçirip yürümeye devam eder; yüzde kırk dörtte Wild Form açılınca tüm mekaniklerle birlikte yeşil Assimilation havuzlarından çıkarak finali alırsınız."
        }
      ],
      "castBar": {
        "spellName": "%44 Wild Form (15sn Cast)",
        "durationSec": 15,
        "startU": 0.45,
        "endU": 0.85,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 64,
          "y": 40,
          "text": "%65 Spirit → Boss İçinden Kite (Cleave)!",
          "tone": "emerald",
          "startU": 0.1,
          "endU": 0.52
        },
        {
          "x": 48,
          "y": 32,
          "text": "%44 Assimilation Havuzundan Çek!",
          "tone": "danger",
          "startU": 0.55,
          "endU": 0.96
        }
      ],
      "keyframes": [
        {
          "u": 0.25,
          "actors": {
            "spirit1": {
              "visible": true,
              "x": 56,
              "y": 50,
              "opacity": 1,
              "glowing": "gold"
            },
            "r7": {
              "x": 42,
              "y": 55,
              "glowing": "emerald"
            }
          },
          "zones": [
            {
              "id": "dream",
              "kind": "ring",
              "x": 50,
              "y": 52,
              "r": 22,
              "tone": "emerald",
              "label": "%85 Dreamfall · %65 Spirit Cleave-Kite",
              "dashed": true,
              "opacity": 0.7
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "boss": {
              "x": 61,
              "y": 46,
              "scale": 1.12,
              "glowing": "crimson"
            },
            "mt1": {
              "x": 65,
              "y": 37
            },
            "spirit1": {
              "visible": false,
              "opacity": 0
            }
          },
          "zones": [
            {
              "id": "assim",
              "kind": "circle",
              "x": 48,
              "y": 48,
              "r": 7.5,
              "tone": "danger",
              "label": "Assimilation Havuzu (Çık!)",
              "opacity": 0.82
            }
          ]
        }
      ]
    }
  ]
}
