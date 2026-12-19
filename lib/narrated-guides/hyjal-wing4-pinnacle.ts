import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_COUNCIL_OF_THORNS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-council-of-thorns",
  "raidId": "hyjal",
  "bossName": "Council of Thorns",
  "biomeLabel": "4. Bölge (The Pinnacle) · 11. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-council-of-thorns.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-council-of-thorns-tr.mp3?v=3",
  "totalDurationSec": 78.41,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#council",
  "tokenScale": 0.82,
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
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 22,
      "y": 45,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 64,
      "y": 48.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 67,
      "y": 48.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 70,
      "y": 48.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 64.5,
      "y": 51.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 67.5,
      "y": 51.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 70.5,
      "y": 51.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 61.8,
      "y": 56.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 63.8,
      "y": 59.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 66.2,
      "y": 56.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 68.2,
      "y": 59.2,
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
      "id": "sendariel",
      "role": "add",
      "bossVariant": "elder-druid",
      "label": "Sendariel",
      "x": 24,
      "y": 48,
      "visible": true,
      "scale": 0.85,
      "opacity": 1
    },
    {
      "id": "starsong",
      "role": "add",
      "bossVariant": "elder-druid",
      "label": "Starsong",
      "x": 75,
      "y": 65,
      "visible": true,
      "scale": 0.85,
      "opacity": 1
    },
    {
      "id": "tr1",
      "role": "add",
      "label": "Treant",
      "x": 18,
      "y": 52,
      "visible": false,
      "scale": 0.5,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Council of Thorns",
      "shortSubtitle": "4 Druid · Ortak can · 2 cephe",
      "stepBannerTitle": "Council of Thorns",
      "startSec": 0,
      "endSec": 8.9,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Batı platformda Sendariel; ~60yd doğuda diğer 3 druid.",
        "4 tank gerekir."
      ],
      "transcript": "Council of Thorns ortak can barlı dört druidden oluşur ve batı ile doğu olmak üzere iki ayrı cephede oynanır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 7.99,
          "text": "Council of Thorns ortak can barlı dört druidden oluşur ve batı ile doğu olmak üzere iki ayrı cephede oynanır."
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
      "shortSubtitle": "Batı: 1T+2H+Kite · Doğu: 3T+Raid kalanı",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 8.9,
      "endSec": 18.89,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "Sendariel batı halkada; Mave, Baelin ve Starsong doğuda.",
        "Starsong mutlaka GD sütunun yanında tutulur."
      ],
      "transcript": "Batıya bir tank, iki healer ve kite ekibi geçer. Ana grup doğuda Mave, Baelin ve sütun yanındaki Starsong’a odaklanır.",
      "captions": [
        {
          "startSec": 8.9,
          "endSec": 17.98,
          "text": "Batıya bir tank, iki healer ve kite ekibi geçer. Ana grup doğuda Mave, Baelin ve sütun yanındaki Starsong’a odaklanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "wp",
              "kind": "ring",
              "x": 24,
              "y": 48,
              "r": 11,
              "tone": "blue",
              "dashed": true,
              "label": "Batı: 1T+2H+Kite",
              "startU": 0.15,
              "endU": 0.92
            },
            {
              "id": "ep",
              "kind": "ring",
              "x": 67,
              "y": 52,
              "r": 15,
              "tone": "gold",
              "dashed": true,
              "label": "Doğu (~60yd): 3 Boss",
              "startU": 0.15,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "treants",
      "index": 3,
      "title": "Sendariel & Treantlar",
      "shortSubtitle": "0:16 & ~35sn · ÖLDÜRME, sürekli kite!",
      "stepBannerTitle": "Sendariel & Treantlar",
      "startSec": 18.89,
      "endSec": 26.88,
      "fightTimeStartSec": 16,
      "fightTimeEndSec": 32,
      "bullets": [
        "Hunter ve Frost Mage Frost Trap altında kite’lar.",
        "Treantlara DPS harcamayın."
      ],
      "transcript": "Sendariel’in çağırdığı Treantları öldürmeyin; Hunter ve Frost Mage buz tuzağı altında sürekli kite’lar.",
      "captions": [
        {
          "startSec": 18.89,
          "endSec": 25.97,
          "text": "Sendariel’in çağırdığı Treantları öldürmeyin; Hunter ve Frost Mage buz tuzağı altında sürekli kite’lar."
        }
      ],
      "arrows": [
        {
          "fromX": 18,
          "fromY": 52,
          "toX": 29,
          "toY": 39,
          "tone": "blue",
          "dashed": true,
          "label": "ÖLDÜRME · Frost Kite!",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 26,
            "y": 48,
            "zoom": 1.25
          },
          "actors": {
            "tr1": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "hurricane",
      "index": 4,
      "title": "Hurricane",
      "shortSubtitle": "0:33 & 49sn · Dışına yürü",
      "stepBannerTitle": "Hurricane",
      "startSec": 26.88,
      "endSec": 32.09,
      "fightTimeStartSec": 33,
      "fightTimeEndSec": 44,
      "bullets": [
        "~1.050/3sn + %25 slow fırtınasından dışa çıkın."
      ],
      "transcript": "Batı platforma inen Hurricane alanından yürüyerek çıkın.",
      "captions": [
        {
          "startSec": 26.88,
          "endSec": 31.18,
          "text": "Batı platforma inen Hurricane alanından yürüyerek çıkın."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "hur",
              "kind": "circle",
              "x": 24,
              "y": 48,
              "r": 6.5,
              "tone": "emerald",
              "label": "Hurricane Çık",
              "startU": 0.2,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "tranquility",
      "index": 5,
      "title": "Mave Tranquility",
      "shortSubtitle": "0:21 & ~22sn · 1.5sn KICK! (~350k heal)",
      "stepBannerTitle": "Mave Tranquility",
      "startSec": 32.09,
      "endSec": 40.2,
      "fightTimeStartSec": 21,
      "fightTimeEndSec": 35,
      "bullets": [
        "Kaçarsa ortak canı ~350.000 doldurur!",
        "Sıfır hata ile her casti kesin."
      ],
      "transcript": "Doğuda Mave’in bir buçuk saniyelik Tranquility büyüsü tüm konseyi iyileştirir; tamamını sıfır hatayla kesin.",
      "captions": [
        {
          "startSec": 32.09,
          "endSec": 39.29,
          "text": "Doğuda Mave’in bir buçuk saniyelik Tranquility büyüsü tüm konseyi iyileştirir; tamamını sıfır hatayla kesin."
        }
      ],
      "castBar": {
        "spellName": "Tranquility (1.5sn KICK!)",
        "durationSec": 1.5,
        "startU": 0.15,
        "endU": 0.6,
        "tone": "danger"
      },
      "dispelBeams": [
        {
          "fromActorId": "m1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.35,
          "endU": 0.78,
          "label": "Kick!"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 66,
            "y": 48,
            "zoom": 1.2
          }
        }
      ]
    },
    {
      "id": "baelin",
      "index": 6,
      "title": "Baelin Kedi & Ayı",
      "shortSubtitle": "30sn Cat → 30sn Bear (4x Maul)",
      "stepBannerTitle": "Baelin Kedi & Ayı",
      "startSec": 40.2,
      "endSec": 47.69,
      "fightTimeStartSec": 35,
      "fightTimeEndSec": 48,
      "bullets": [
        "Ayı formunda her 6sn 4x Maul vurur; tank CD açın."
      ],
      "transcript": "Baelin otuz saniyede bir Ayı formuna geçip dörtlü Maul vurur; tank mutlaka savunma cooldownu açar.",
      "captions": [
        {
          "startSec": 40.2,
          "endSec": 46.78,
          "text": "Baelin otuz saniyede bir Ayı formuna geçip dörtlü Maul vurur; tank mutlaka savunma cooldownu açar."
        }
      ],
      "popups": [
        {
          "x": 61,
          "y": 34,
          "text": "30sn Bear: 4x Maul = Tank CD!",
          "tone": "danger",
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
            }
          }
        }
      ]
    },
    {
      "id": "roar",
      "index": 7,
      "title": "Empowering Roar",
      "shortSubtitle": "Kalıcı +%5 hasar & 10sn stun",
      "stepBannerTitle": "Empowering Roar",
      "startSec": 47.69,
      "endSec": 54.5,
      "fightTimeStartSec": 48,
      "fightTimeEndSec": 58,
      "bullets": [
        "Frenzy temizleyin (Tranq Shot / Soothe) ve Roar’ı kontrol edin."
      ],
      "transcript": "Empowering Roar bossların hasarını kalıcı artırır; Frenzy bufflarını hemen temizleyin.",
      "captions": [
        {
          "startSec": 47.69,
          "endSec": 53.59,
          "text": "Empowering Roar bossların hasarını kalıcı artırır; Frenzy bufflarını hemen temizleyin."
        }
      ],
      "popups": [
        {
          "x": 65,
          "y": 36,
          "text": "Frenzy Temizle (Tranq / Soothe)!",
          "tone": "gold",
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
      "id": "starsurge",
      "index": 8,
      "title": "Lady Starsong LOS",
      "shortSubtitle": "3sn Starsurge → GD sütun arkasına geç!",
      "stepBannerTitle": "Lady Starsong LOS",
      "startSec": 54.5,
      "endSec": 62.54,
      "fightTimeStartSec": 58,
      "fightTimeEndSec": 70,
      "bullets": [
        "Cast başlarken tank GD sütun arkasına geçip büyüyü keser."
      ],
      "transcript": "Starsong üç saniyelik Starsurge atarken tank güneydoğu sütunun arkasına geçerek görüş açısını keser.",
      "captions": [
        {
          "startSec": 54.5,
          "endSec": 61.63,
          "text": "Starsong üç saniyelik Starsurge atarken tank güneydoğu sütunun arkasına geçerek görüş açısını keser."
        }
      ],
      "castBar": {
        "spellName": "Starsurge (3sn LOS!)",
        "durationSec": 3,
        "startU": 0.15,
        "endU": 0.7,
        "tone": "danger"
      },
      "arrows": [
        {
          "fromX": 73,
          "fromY": 63,
          "toX": 81,
          "toY": 71,
          "tone": "gold",
          "label": "GD Sütun Arkası LOS!",
          "startU": 0.28,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 74,
            "y": 64,
            "zoom": 1.28
          },
          "zones": [
            {
              "id": "los",
              "kind": "circle",
              "x": 79,
              "y": 69,
              "r": 4.5,
              "tone": "gold",
              "label": "LOS",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "swarm",
      "index": 9,
      "title": "Moonfire & Insect Swarm",
      "shortSubtitle": "0:47 & 47sn · Mor halka + 5 Poison",
      "stepBannerTitle": "Moonfire & Insect Swarm",
      "startSec": 62.54,
      "endSec": 69.98,
      "fightTimeStartSec": 47,
      "fightTimeEndSec": 65,
      "bullets": [
        "Moonfire dispelle ve 3yd mor çemberden çık.",
        "Swarm poisonlarını hızla temizle."
      ],
      "transcript": "Moonfire mor çemberinden çıkın ve kırk yedinci saniyedeki Mass Insect Swarm zehirlerini temizleyin.",
      "captions": [
        {
          "startSec": 62.54,
          "endSec": 69.07,
          "text": "Moonfire mor çemberinden çıkın ve kırk yedinci saniyedeki Mass Insect Swarm zehirlerini temizleyin."
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h4",
          "toActorId": "r5",
          "tone": "emerald",
          "startU": 0.25,
          "endU": 0.85,
          "label": "Swarm Poison"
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
      "index": 10,
      "title": "Savaş Özeti",
      "shortSubtitle": "Batı kite · Tranquility kick · GD sütun LOS",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 69.98,
      "endSec": 78.41,
      "fightTimeStartSec": 70,
      "fightTimeEndSec": 70,
      "bullets": [
        "Batı: Sendariel Treantlarını öldürmeden kite’la.",
        "Doğu: Mave Tranquility kesin kick; Baelin Ayı CD.",
        "Starsong: Starsurge için GD sütun LOS; poison/Moonfire sil."
      ],
      "transcript": "Özetle: Batıda Treantları kite’layın, doğuda Tranquility’i kesin, Baelin’de CD açın ve Starsurge için sütun arkasına geçin.",
      "captions": [
        {
          "startSec": 69.98,
          "endSec": 78.41,
          "text": "Özetle: Batıda Treantları kite’layın, doğuda Tranquility’i kesin, Baelin’de CD açın ve Starsurge için sütun arkasına geçin."
        }
      ],
      "summaryItems": [
        {
          "text": "Batı: Sendariel Treantlarını öldürmeden Frost Trap kite",
          "revealU": 0.06
        },
        {
          "text": "Doğu: Mave 1.5sn Tranquility sıfır hata kick (~350k heal!)",
          "revealU": 0.32
        },
        {
          "text": "Baelin 30sn Ayı formunda tank CD + Frenzy temizliği",
          "revealU": 0.58
        },
        {
          "text": "Starsong Starsurge için GD sütun arkası LOS · Poison sil",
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

export const HYJAL_NYTHUS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-nythus",
  "raidId": "hyjal",
  "bossName": "Nythus the Dreambound",
  "biomeLabel": "4. Bölge (The Pinnacle) · 12. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-nythus.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-nythus-tr.mp3?v=3",
  "totalDurationSec": 67.15,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#nythus",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "dragon",
      "label": "Nythus",
      "x": 26,
      "y": 28,
      "facingDeg": 90,
      "scale": 1.08,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 24,
      "y": 44,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 30,
      "y": 43,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 44,
      "y": 34.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 47,
      "y": 34.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 50,
      "y": 34.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 44.5,
      "y": 37.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 47.5,
      "y": 37.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 50.5,
      "y": 37.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 49.8,
      "y": 37.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 51.8,
      "y": 40.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 54.2,
      "y": 37.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 56.2,
      "y": 40.2,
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
      "x": 75,
      "y": 65,
      "visible": true
    },
    {
      "id": "r6",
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
      "shortSubtitle": "Sabit KB · %10 canda kazanılır",
      "stepBannerTitle": "Nythus the Dreambound",
      "startSec": 0,
      "endSec": 6.41,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Nythus hareket etmez ve %10 HP’de biter.",
        "Doğuda tek stack, güneydoğuda >=13yd uzak yem."
      ],
      "transcript": "Nythus kuzeybatıda sabit uyur ve yüzde on cana indiğinde savaş kazanılır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 5.5,
          "text": "Nythus kuzeybatıda sabit uyur ve yüzde on cana indiğinde savaş kazanılır."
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
      "shortSubtitle": "Tank güney · Raid doğu stack · Yem GD",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 6.41,
      "endSec": 16.66,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "2 tank güneyde (~25yd).",
        "Raid ve healerlar doğuda tek stack (~20yd).",
        "1–2 ranged GD madalyonunda >=13yd tek başına."
      ],
      "transcript": "Tanklar güneyde, ana grup doğuda tek yığın halinde durur. Bir veya iki ranged ise güneydoğuda en az on üç yard uzağa açılır.",
      "captions": [
        {
          "startSec": 6.41,
          "endSec": 15.74,
          "text": "Tanklar güneyde, ana grup doğuda tek yığın halinde durur. Bir veya iki ranged ise güneydoğuda en az on üç yard uzağa açılır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "es",
              "kind": "circle",
              "x": 52,
              "y": 38,
              "r": 9,
              "tone": "emerald",
              "dashed": true,
              "label": "Doğu Tek Stack",
              "startU": 0.15,
              "endU": 0.92
            },
            {
              "id": "sb",
              "kind": "circle",
              "x": 77,
              "y": 67,
              "r": 6.5,
              "tone": "blue",
              "dashed": true,
              "label": "GD >=13yd Yem",
              "startU": 0.25,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "lightning",
      "index": 3,
      "title": "Emerald Lightning",
      "shortSubtitle": "~16sn · En uzak hedefe 12yd zincir",
      "stepBannerTitle": "Emerald Lightning",
      "startSec": 16.66,
      "endSec": 26.78,
      "fightTimeStartSec": 16,
      "fightTimeEndSec": 28,
      "bullets": [
        "12yd zincir vurduğu için GD yem >=13yd uzak durur."
      ],
      "transcript": "Emerald Lightning en uzaktaki oyuncuya vurur ve on iki yard sıçrar. Güneydoğudaki yem bu sayede şimşeği tek başına emer.",
      "captions": [
        {
          "startSec": 16.66,
          "endSec": 25.87,
          "text": "Emerald Lightning en uzaktaki oyuncuya vurur ve on iki yard sıçrar. Güneydoğudaki yem bu sayede şimşeği tek başına emer."
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "boss",
          "toActorId": "r5",
          "tone": "blue",
          "startU": 0.2,
          "endU": 0.85,
          "label": "12yd Zincir"
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "breath",
      "index": 4,
      "title": "Breath of Decay",
      "shortSubtitle": "Her 18sn · +%60 Nature · Tank Swap",
      "stepBannerTitle": "Breath of Decay",
      "startSec": 26.78,
      "endSec": 34.46,
      "fightTimeStartSec": 18,
      "fightTimeEndSec": 28,
      "bullets": [
        "~3.700 Nature + 30sn +%60 alınan Nature hasarı.",
        "Her nefesten sonra taunt-swap yapın."
      ],
      "transcript": "Her on sekiz saniyede Breath of Decay tanka yüzde altmış doğa debuffı bırakır; derhal swap yapın.",
      "captions": [
        {
          "startSec": 26.78,
          "endSec": 33.55,
          "text": "Her on sekiz saniyede Breath of Decay tanka yüzde altmış doğa debuffı bırakır; derhal swap yapın."
        }
      ],
      "arrows": [
        {
          "fromX": 30,
          "fromY": 43,
          "toX": 24,
          "toY": 44,
          "tone": "gold",
          "label": "18sn Swap!",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "br",
              "kind": "cone",
              "x": 26,
              "y": 28,
              "angleDeg": 90,
              "spreadDeg": 55,
              "length": 18,
              "tone": "danger",
              "label": "+%60 Nature",
              "startU": 0.15,
              "endU": 0.85
            }
          ]
        }
      ]
    },
    {
      "id": "brambles",
      "index": 5,
      "title": "Crushing Brambles",
      "shortSubtitle": "0:30 & 51sn · 25sn kırılmazsa öldürür!",
      "stepBannerTitle": "Crushing Brambles",
      "startSec": 34.46,
      "endSec": 43.32,
      "fightTimeStartSec": 30,
      "fightTimeEndSec": 46,
      "bullets": [
        "5 oyuncuyu kökler (~1.600/1.5sn).",
        "Doğu stack’te AoE cleave ile hemen kırın; uzak yemi ranged kırar."
      ],
      "transcript": "Otuzuncu saniyede beş oyuncu dikenlerle köklenir; yığın içindekileri cleave ile, uzak yemdekini ranged hızla kırar.",
      "captions": [
        {
          "startSec": 34.46,
          "endSec": 42.41,
          "text": "Otuzuncu saniyede beş oyuncu dikenlerle köklenir; yığın içindekileri cleave ile, uzak yemdekini ranged hızla kırar."
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 26,
          "text": "Cleave ile Kır (25sn Ölüm!)",
          "tone": "danger",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "m2": {
              "rooted": true
            },
            "h2": {
              "rooted": true
            },
            "r5": {
              "rooted": true
            }
          }
        },
        {
          "u": 0.88,
          "actors": {
            "m2": {
              "rooted": false
            },
            "h2": {
              "rooted": false
            },
            "r5": {
              "rooted": false
            }
          }
        }
      ]
    },
    {
      "id": "dream",
      "index": 6,
      "title": "Unstable Dream",
      "shortSubtitle": "~0:51 · 30sn haste & dev mana regen",
      "stepBannerTitle": "Unstable Dream",
      "startSec": 43.32,
      "endSec": 51.24,
      "fightTimeStartSec": 51,
      "fightTimeEndSec": 75,
      "bullets": [
        "+%15 haste ve mana yenilenmesi (+%15 alınan hasar).",
        "Healerlar bu pencerede manayı fuller."
      ],
      "transcript": "Elli birinci saniyede Unstable Dream açılır; healerlar hızla manasını doldurup grubu ayakta tutar.",
      "captions": [
        {
          "startSec": 43.32,
          "endSec": 50.33,
          "text": "Elli birinci saniyede Unstable Dream açılır; healerlar hızla manasını doldurup grubu ayakta tutar."
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 28,
          "text": "~0:51 Mana Full + +%15 Haste!",
          "tone": "emerald",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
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
            }
          }
        }
      ]
    },
    {
      "id": "waking",
      "index": 7,
      "title": "Dreamless Waking",
      "shortSubtitle": "~1:26 · 10sn stun + 2x hasar → %10",
      "stepBannerTitle": "Dreamless Waking",
      "startSec": 51.24,
      "endSec": 59.26,
      "fightTimeStartSec": 86,
      "fightTimeEndSec": 100,
      "bullets": [
        "10sn boyunca iki kat hasar alır; tüm CD ile %10’a yak!"
      ],
      "transcript": "Bir yirmi altıda Nythus on saniye sersemler ve iki kat hasar alır; tüm cooldownlarla yüzde ona bitirin.",
      "captions": [
        {
          "startSec": 51.24,
          "endSec": 58.34,
          "text": "Bir yirmi altıda Nythus on saniye sersemler ve iki kat hasar alır; tüm cooldownlarla yüzde ona bitirin."
        }
      ],
      "healthBars": [
        {
          "title": "Nythus (%10 Zafer!)",
          "startPct": 24,
          "endPct": 10,
          "thresholdPct": 10,
          "thresholdLabel": "%10: Biter!",
          "tone": "gold",
          "startU": 0.05,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "glowing": "gold",
              "stunned": true
            }
          },
          "zones": [
            {
              "id": "wk",
              "kind": "circle",
              "x": 26,
              "y": 28,
              "r": 10.5,
              "tone": "gold",
              "label": "2x HASAR → %10!",
              "startU": 0.15,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": 8,
      "title": "Savaş Özeti",
      "shortSubtitle": "Doğu stack · GD yem · 18sn swap · 2x burn",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 59.26,
      "endSec": 67.15,
      "fightTimeStartSec": 100,
      "fightTimeEndSec": 100,
      "bullets": [
        "2 tank güneyde her Breath’te swap.",
        "Doğu tek yığında Brambles cleave; GD >=13yd yem.",
        "Dream’de mana doldur, Waking’de 2x hasarla %10 yap!"
      ],
      "transcript": "Özetle: Her nefeste swap yapın, doğu yığınında kökleri kırın, güneydoğuda yem bırakın ve çift hasarda yüzde ona indirin.",
      "captions": [
        {
          "startSec": 59.26,
          "endSec": 67.15,
          "text": "Özetle: Her nefeste swap yapın, doğu yığınında kökleri kırın, güneydoğuda yem bırakın ve çift hasarda yüzde ona indirin."
        }
      ],
      "summaryItems": [
        {
          "text": "2 tank güneyde her 18sn Breath of Decay swap",
          "revealU": 0.06
        },
        {
          "text": "Raid doğuda tek stack · Crushing Brambles cleave kır",
          "revealU": 0.32
        },
        {
          "text": "GD madalyonunda 1–2 ranged >=13yd şimşek yemi",
          "revealU": 0.58
        },
        {
          "text": "~0:51 Unstable Dream mana doldur · ~1:26 2x hasar %10 zafer!",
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

export const HYJAL_WILD_KING_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-wild-king",
  "raidId": "hyjal",
  "bossName": "The Wild King",
  "biomeLabel": "4. Bölge (The Pinnacle) · Final Boss (13/13)",
  "arenaImage": "/images/raids/hyjal-summit/boss-wild-king.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-wild-king-tr.mp3?v=3",
  "totalDurationSec": 94.2,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#wildking",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "wild-king",
      "label": "Wild King",
      "x": 50,
      "y": 46,
      "facingDeg": -90,
      "scale": 1.05,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 36,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 39,
      "y": 44,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 47,
      "y": 52.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 52.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 53,
      "y": 52.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 47.5,
      "y": 55.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 50.5,
      "y": 55.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 53.5,
      "y": 55.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 46.8,
      "y": 62.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 48.8,
      "y": 65.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 51.2,
      "y": 62.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 53.2,
      "y": 65.2,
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
      "x": 57,
      "y": 73,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 65,
      "y": 68,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 69,
      "y": 61,
      "visible": true
    },
    {
      "id": "coc",
      "role": "add",
      "label": "Koza",
      "x": 46,
      "y": 61,
      "visible": false,
      "scale": 0.55,
      "opacity": 0
    },
    {
      "id": "sp",
      "role": "add",
      "label": "Spirit (14k)",
      "x": 69,
      "y": 61,
      "visible": false,
      "scale": 0.68,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "The Wild King",
      "shortSubtitle": "Final Boss · 3 rastgele form · %85/%65/%44",
      "stepBannerTitle": "The Wild King",
      "startSec": 0,
      "endSec": 9.22,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Kuzey portalından merkeze çekilir.",
        "3 rastgele hayvan formu + 3 can eşiği fazı."
      ],
      "transcript": "Hyjal Summit finali The Wild King üç rastgele biçim ve yüzde seksen beş, altmış beş, kırk dört eşikleriyle ilerler.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 8.3,
          "text": "Hyjal Summit finali The Wild King üç rastgele biçim ve yüzde seksen beş, altmış beş, kırk dört eşikleriyle ilerler."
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
      "shortSubtitle": "Merkezde tankla · MT kuzeyde, raid güneyde",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 9.22,
      "endSec": 17.98,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "2 tank; boss merkez mühürde sabitlenir.",
        "Grounding Totem için tank grubunda Shaman şart."
      ],
      "transcript": "Bossu kuzey portalından merkeze çekin; tank kuzeyde, raid güneyde konumlanır ve tank grubunda Shaman bulunur.",
      "captions": [
        {
          "startSec": 9.22,
          "endSec": 17.06,
          "text": "Bossu kuzey portalından merkeze çekin; tank kuzeyde, raid güneyde konumlanır ve tank grubunda Shaman bulunur."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 18,
          "toX": 50,
          "toY": 44,
          "tone": "gold",
          "label": "Portaldan Merkeze Çek",
          "startU": 0.15,
          "endU": 0.85
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "wrath",
      "index": 3,
      "title": "Cosmic Wrath",
      "shortSubtitle": "Form araları ~6.400 · Grounding Totem yutar!",
      "stepBannerTitle": "Cosmic Wrath",
      "startSec": 17.98,
      "endSec": 24.29,
      "fightTimeStartSec": 12,
      "fightTimeEndSec": 22,
      "bullets": [
        "Formlar arasında yüksek Nature tek darbe vurur.",
        "Grounding Totem sırasıyla karşılanır."
      ],
      "transcript": "Formlar arasındaki Cosmic Wrath’ı tank grubundaki Grounding Totem tamamen emer.",
      "captions": [
        {
          "startSec": 17.98,
          "endSec": 23.38,
          "text": "Formlar arasındaki Cosmic Wrath’ı tank grubundaki Grounding Totem tamamen emer."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "gr",
              "kind": "circle",
              "x": 50,
              "y": 36,
              "r": 5.5,
              "tone": "blue",
              "label": "Grounding Totem (~6.4k)",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "spider",
      "index": 4,
      "title": "Spider Form",
      "shortSubtitle": "10yd toplan · 2x poison · 5x 11k koza",
      "stepBannerTitle": "Spider Form",
      "startSec": 24.29,
      "endSec": 31.32,
      "fightTimeStartSec": 25,
      "fightTimeEndSec": 40,
      "bullets": [
        "10yd stack olun; Malignancy poison silin.",
        "5 kozayı Sapper Charge ve cleave ile kırın."
      ],
      "transcript": "Örümcek formunda on yard içinde toplanın, zehirleri silin ve beş kozayı hızla kırın.",
      "captions": [
        {
          "startSec": 24.29,
          "endSec": 30.41,
          "text": "Örümcek formunda on yard içinde toplanın, zehirleri silin ve beş kozayı hızla kırın."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "coc": {
              "visible": true,
              "opacity": 1
            }
          },
          "zones": [
            {
              "id": "spz",
              "kind": "circle",
              "x": 50,
              "y": 60,
              "r": 10,
              "tone": "emerald",
              "dashed": true,
              "label": "10yd Stack + Sapper",
              "startU": 0.15,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "lizard",
      "index": 5,
      "title": "Thunder Lizard Form",
      "shortSubtitle": "22yd/5yd yayıl · Grounding döndür",
      "stepBannerTitle": "Thunder Lizard Form",
      "startSec": 31.32,
      "endSec": 40.37,
      "fightTimeStartSec": 42,
      "fightTimeEndSec": 56,
      "bullets": [
        "Ranged 22yd geri/5yd ayrı; melee/OT 10+yd uzak.",
        "3x Chain Lightning için Grounding döndürülür."
      ],
      "transcript": "Thunder Lizard formunda ranged yirmi iki yarda yayılır, melee tanktan uzak durur ve şimşekler Grounding ile emilir.",
      "captions": [
        {
          "startSec": 31.32,
          "endSec": 39.46,
          "text": "Thunder Lizard formunda ranged yirmi iki yarda yayılır, melee tanktan uzak durur ve şimşekler Grounding ile emilir."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "coc": {
              "visible": false,
              "opacity": 0
            }
          },
          "zones": [
            {
              "id": "lz",
              "kind": "ring",
              "x": 50,
              "y": 68,
              "r": 22,
              "tone": "blue",
              "dashed": true,
              "label": "22yd/5yd Spread + Grounding",
              "startU": 0.15,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "slam",
      "index": 6,
      "title": "Savage Slam",
      "shortSubtitle": "2 kez 15yd sıçrama (~3.350 + 4sn stun)",
      "stepBannerTitle": "Savage Slam",
      "startSec": 40.37,
      "endSec": 47.83,
      "fightTimeStartSec": 56,
      "fightTimeEndSec": 68,
      "bullets": [
        "15 yard dışına hızla kaçın."
      ],
      "transcript": "Sıçramalı Savage Slam on beş yard içine ağır hasar ve stun vurur; anında dışına kaçın.",
      "captions": [
        {
          "startSec": 40.37,
          "endSec": 46.92,
          "text": "Sıçramalı Savage Slam on beş yard içine ağır hasar ve stun vurur; anında dışına kaçın."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 54,
          "toX": 50,
          "toY": 69,
          "tone": "danger",
          "dashed": true,
          "label": "15yd Kaç!",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "sl",
              "kind": "circle",
              "x": 50,
              "y": 46,
              "r": 13.5,
              "tone": "danger",
              "label": "15yd Savage Slam",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "raven",
      "index": 7,
      "title": "Dread Raven Form",
      "shortSubtitle": "Dire Laceration swap · Screech korku sil",
      "stepBannerTitle": "Dread Raven Form",
      "startSec": 47.83,
      "endSec": 56.21,
      "fightTimeStartSec": 70,
      "fightTimeEndSec": 84,
      "bullets": [
        "-%50 heal kanamasında hemen swap atın.",
        "5x Screech korkusunu dispel/Tremor ile açın."
      ],
      "transcript": "Kuzgun formunda Dire Laceration gelince hemen tank swap yapın; Screech korkularını Tremor ve dispelle temizleyin.",
      "captions": [
        {
          "startSec": 47.83,
          "endSec": 55.3,
          "text": "Kuzgun formunda Dire Laceration gelince hemen tank swap yapın; Screech korkularını Tremor ve dispelle temizleyin."
        }
      ],
      "arrows": [
        {
          "fromX": 39,
          "fromY": 44,
          "toX": 50,
          "toY": 36,
          "tone": "gold",
          "label": "Laceration Swap!",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h2",
          "toActorId": "r4",
          "tone": "emerald",
          "startU": 0.45,
          "endU": 0.88,
          "label": "Screech / Tremor"
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "dreamfall",
      "index": 8,
      "title": "%85 Dreamfall",
      "shortSubtitle": "Kalıcı ~110/2sn x 20 kişi",
      "stepBannerTitle": "%85 Dreamfall",
      "startSec": 56.21,
      "endSec": 65.02,
      "fightTimeStartSec": 90,
      "fightTimeEndSec": 102,
      "bullets": [
        "Nature Resistance Totem/Aspect açık kalsın.",
        "Healer mana döngüsü başlar."
      ],
      "transcript": "Yüzde seksen beşte Dreamfall tüm raide savaş sonuna kadar doğa hasarı vurmaya başlar; direnç auralarını açık tutun.",
      "captions": [
        {
          "startSec": 56.21,
          "endSec": 64.1,
          "text": "Yüzde seksen beşte Dreamfall tüm raide savaş sonuna kadar doğa hasarı vurmaya başlar; direnç auralarını açık tutun."
        }
      ],
      "healthBars": [
        {
          "title": "Wild King (%85 Dreamfall)",
          "startPct": 87,
          "endPct": 82,
          "thresholdPct": 85,
          "thresholdLabel": "%85: DoT",
          "tone": "emerald",
          "startU": 0.05,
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
      "id": "spirits",
      "index": 9,
      "title": "%65 Wild Spirits",
      "shortSubtitle": "Her 8sn ~14k · Boss içinden kite’la!",
      "stepBannerTitle": "%65 Wild Spirits",
      "startSec": 65.02,
      "endSec": 74.93,
      "fightTimeStartSec": 110,
      "fightTimeEndSec": 128,
      "bullets": [
        "Hedef yürüyerek ruhu boss içinden geçirir (cleave!).",
        "Değerse 10yd ~3.400 patlar; durmadan yürüyün."
      ],
      "transcript": "Yüzde altmış beşte her sekiz saniyede bir ruh hedefe kitlenir. Değmeden yürüyüp bossun içinden geçirin ki cleave ile erisin.",
      "captions": [
        {
          "startSec": 65.02,
          "endSec": 74.02,
          "text": "Yüzde altmış beşte her sekiz saniyede bir ruh hedefe kitlenir. Değmeden yürüyüp bossun içinden geçirin ki cleave ile erisin."
        }
      ],
      "healthBars": [
        {
          "title": "Wild King (%65 Spirits)",
          "startPct": 68,
          "endPct": 62,
          "thresholdPct": 65,
          "thresholdLabel": "%65: Spirit",
          "tone": "gold",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "arrows": [
        {
          "fromX": 69,
          "fromY": 61,
          "toX": 46,
          "toY": 49,
          "tone": "emerald",
          "dashed": true,
          "label": "Boss İçinden Kite!",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "sp": {
              "visible": true,
              "opacity": 1,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "wildform",
      "index": 10,
      "title": "%44 Wild Form",
      "shortSubtitle": "15sn dönüşüm · Assimilation havuzları",
      "stepBannerTitle": "%44 Wild Form",
      "startSec": 74.93,
      "endSec": 85.37,
      "fightTimeStartSec": 140,
      "fightTimeEndSec": 165,
      "bullets": [
        "Tüm form mekanikleri birleşir!",
        "Assimilation havuzlarından (~1.700 + boss heal) hemen çekin."
      ],
      "transcript": "Yüzde kırk dörtte tüm biçim yetenekleri birleşir. Assimilation havuzları bossu iyileştirir; anında dışına çekin ve savaşı bitirin.",
      "captions": [
        {
          "startSec": 74.93,
          "endSec": 84.46,
          "text": "Yüzde kırk dörtte tüm biçim yetenekleri birleşir. Assimilation havuzları bossu iyileştirir; anında dışına çekin ve savaşı bitirin."
        }
      ],
      "healthBars": [
        {
          "title": "Wild King (%44 Final!)",
          "startPct": 46,
          "endPct": 40,
          "thresholdPct": 44,
          "thresholdLabel": "%44: Wild Form",
          "tone": "danger",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "castBar": {
        "spellName": "Wild Form (15sn)",
        "durationSec": 15,
        "startU": 0.15,
        "endU": 0.72,
        "tone": "danger"
      },
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "sp": {
              "visible": false,
              "opacity": 0
            },
            "boss": {
              "x": 60,
              "y": 46
            }
          },
          "zones": [
            {
              "id": "as",
              "kind": "circle",
              "x": 48,
              "y": 48,
              "r": 7.5,
              "tone": "danger",
              "label": "Assimilation (Çık!)",
              "startU": 0.25,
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
      "shortSubtitle": "Grounding · Formlar · Spirit kite · %44",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 85.37,
      "endSec": 94.2,
      "fightTimeStartSec": 165,
      "fightTimeEndSec": 165,
      "bullets": [
        "Tank grubunda Grounding Totem döndür.",
        "Spider=10yd+Koza · Lizard=Yayıl+Slam kaç · Raven=Swap+Fear.",
        "%65 Spirit boss içinden kite; %44 Assimilation havuzundan çık!"
      ],
      "transcript": "Özetle: Grounding döndürün, her forma uygun dizilin, ruhları boss içinden kite’layın ve kırk dörtte havuzlardan uzak durarak zaferi alın.",
      "captions": [
        {
          "startSec": 85.37,
          "endSec": 94.2,
          "text": "Özetle: Grounding döndürün, her forma uygun dizilin, ruhları boss içinden kite’layın ve kırk dörtte havuzlardan uzak durarak zaferi alın."
        }
      ],
      "summaryItems": [
        {
          "text": "Tank grubunda Grounding Totem döndür (~6.4k Wrath)",
          "revealU": 0.06
        },
        {
          "text": "Spider: 10yd stack + Sapper koza kır",
          "revealU": 0.26
        },
        {
          "text": "Lizard: 22yd/5yd yayıl + 15yd Slam kaç",
          "revealU": 0.45
        },
        {
          "text": "Raven: Dire Laceration swap + Screech/Tremor",
          "revealU": 0.65
        },
        {
          "text": "%65 Spirits boss içinden kite · %44 Assimilation havuzundan çık!",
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
