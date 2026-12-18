import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_ANARA_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-anara",
  "raidId": "hyjal",
  "bossName": "Anara Chillwind",
  "biomeLabel": "3. Bölge (Southern Peaks) · 8. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-anara.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-anara-tr.mp3?v=2",
  "totalDurationSec": 57.82,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#anara",
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "moon-priestess",
      "label": "Anara",
      "x": 34,
      "y": 34,
      "facingDeg": -135,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 28,
      "y": 28,
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 37,
      "y": 27,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 33,
      "y": 40,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 36,
      "y": 39.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 39,
      "y": 40,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 33.5,
      "y": 44,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 36.5,
      "y": 44.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 39.5,
      "y": 44,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 40,
      "y": 46.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 42.5,
      "y": 45.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 45.5,
      "y": 46,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 48,
      "y": 47,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 44,
      "y": 50.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 26,
      "y": 46,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 30,
      "y": 52,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 36,
      "y": 56,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 42,
      "y": 58,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 48,
      "y": 56,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 52,
      "y": 51,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 54,
      "y": 44,
      "visible": true
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Anara Chillwind",
      "shortSubtitle": "3. Bölge · 8. Boss · Lunar → Umbral → Singularity",
      "startSec": 0,
      "endSec": 9.02,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "2 Tank · Sabit döngü: Lunar → Umbral → Singularity → başa dön.",
        "Tüm raid Anara etrafında yakın durup saat yönünde döner ki eski yıldızlar arkada kalsın."
      ],
      "transcript": "Anara Chillwind, iki tankla oynanan Lunar, Umbral ve Singularity döngüsüne sahip bir bossdur; tüm raid yakın durup saat yönünde ilerler.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 8.66,
          "text": "Anara Chillwind, iki tankla oynanan Lunar, Umbral ve Singularity döngüsüne sahip bir bossdur; tüm raid yakın durup saat yönünde ilerler."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "cw",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 32,
              "tone": "blue",
              "label": "Lunar → Umbral → Singularity → Tekrar",
              "dashed": true,
              "opacity": 0.6
            }
          ]
        }
      ]
    },
    {
      "id": "lunar-phase",
      "index": 2,
      "title": "Lunar Fazı (Fire, Mark & Starfall)",
      "shortSubtitle": "Fire 4sn Dışarı Swap · Mark Kenarda Dispel · Starfall Yürü",
      "startSec": 9.02,
      "endSec": 28.44,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 36,
      "bullets": [
        "Lunar Fire (10sn & 42sn): Tank 4sn’de ~1.200 yayar; dışarı çık, OT tauntlasın, 4sn içinde dışta dispelle (~2.400 patlama).",
        "Lunar Mark (14sn, 36sn, 60sn · 3 hedef): Dış kenara düz koş (üst üste binme), SADECE kenarda dispelle → kalıcı yıldız bırakır.",
        "Starfall (21sn, 40sn, 58sn): Cast biter bitmez birkaç yard SAAT YÖNÜNDE yürü (~2.500 yıldız 3sn sonra düşer)."
      ],
      "transcript": "Lunar Fire alan tank hemen dışarı yürür, diğer tank tauntlar ve dört saniye içinde dışarda dispellenir; Lunar Mark alan üç kişi ise kenara koşup orada dispellenir. Starfall casti bittiği saniye tüm raid birkaç yard saat yönünde yürüyerek üç saniye sonra düşen yıldızlardan sıyrılır.",
      "captions": [
        {
          "startSec": 9.02,
          "endSec": 19.75,
          "text": "Lunar Fire alan tank hemen dışarı yürür, diğer tank tauntlar ve dört saniye içinde dışarda dispellenir; Lunar Mark alan üç kişi ise kenara koşup orada dispellenir."
        },
        {
          "startSec": 19.75,
          "endSec": 28.08,
          "text": "Starfall casti bittiği saniye tüm raid birkaç yard saat yönünde yürüyerek üç saniye sonra düşen yıldızlardan sıyrılır."
        }
      ],
      "popups": [
        {
          "x": 20,
          "y": 20,
          "text": "Mark Kenarda Yakın ama Üst Üste Binme!",
          "tone": "blue",
          "startU": 0.2,
          "endU": 0.6
        },
        {
          "x": 58,
          "y": 24,
          "text": "Starfall → Saat Yönü Kay!",
          "tone": "gold",
          "startU": 0.6,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "r1",
          "tone": "emerald",
          "startU": 0.45,
          "endU": 0.72,
          "label": "Kenar Dispel"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r1": {
              "x": 18,
              "y": 36,
              "glowing": "blue"
            },
            "r2": {
              "x": 20,
              "y": 41,
              "glowing": "blue"
            },
            "r3": {
              "x": 23,
              "y": 45,
              "glowing": "blue"
            }
          }
        },
        {
          "u": 0.68,
          "actors": {
            "boss": {
              "x": 58,
              "y": 26,
              "facingDeg": -65
            },
            "mt1": {
              "x": 61,
              "y": 18
            },
            "ot1": {
              "x": 55,
              "y": 19
            },
            "r1": {
              "x": 40,
              "y": 36,
              "glowing": null
            },
            "r2": {
              "x": 43,
              "y": 40,
              "glowing": null
            },
            "r3": {
              "x": 46,
              "y": 44,
              "glowing": null
            }
          },
          "zones": [
            {
              "id": "sf",
              "kind": "circle",
              "x": 35,
              "y": 36,
              "r": 9,
              "tone": "danger",
              "label": "Eski Starfall (~2.5k)",
              "dashed": true,
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "cascade-umbral",
      "index": 3,
      "title": "Lunar Cascade & Umbral Fazı",
      "shortSubtitle": "Umbral Tarafında Stack · Black Hole Çizgi Halinde Kenara!",
      "startSec": 28.44,
      "endSec": 47.23,
      "fightTimeStartSec": 63,
      "fightTimeEndSec": 120,
      "bullets": [
        "~1:03 Astral Bulwark: Ortaya sıçrar (kalkanı yok, vurmaya devam!) — Anara’nın Umbral tarafında stack ol, Cascade raidi birlikte geri iter.",
        "Umbral Mark (1:24 & 1:55): Dispel edilen yerde çeken Black Hole (~3.000) çıkar — kenarda DİZİ HALİNDE ayrıl, sakın yığılma!",
        "Umbral Fire (1:33 & 2:05): Aynı tank dışa çek/taunt/dispel (~2.200 daha sert)."
      ],
      "transcript": "Bir dakika üçte Anara ortaya sıçradığında hasarı kesmeden Umbral tarafında toplanın; Lunar Cascade sonrası herkes aynı healer menziline savrulur. Umbral Marklar kenarda kara delik bıraktığı için işaretliler kenar boyunca çizgi halinde açılıp sonra dispellenmelidir.",
      "captions": [
        {
          "startSec": 28.44,
          "endSec": 38.16,
          "text": "Bir dakika üçte Anara ortaya sıçradığında hasarı kesmeden Umbral tarafında toplanın; Lunar Cascade sonrası herkes aynı healer menziline savrulur."
        },
        {
          "startSec": 38.16,
          "endSec": 46.87,
          "text": "Umbral Marklar kenarda kara delik bıraktığı için işaretliler kenar boyunca çizgi halinde açılıp sonra dispellenmelidir."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 38,
          "text": "1:03 Ortada Umbral Tarafa Geç!",
          "tone": "gold",
          "startU": 0.1,
          "endU": 0.5
        },
        {
          "x": 78,
          "y": 38,
          "text": "Umbral Mark → Çizgisel Yayıl (Black Hole)",
          "tone": "danger",
          "startU": 0.52,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0.25,
          "actors": {
            "boss": {
              "x": 50,
              "y": 50
            },
            "mt1": {
              "x": 44,
              "y": 50
            },
            "ot1": {
              "x": 44,
              "y": 46
            },
            "m1": {
              "x": 55,
              "y": 47
            },
            "m2": {
              "x": 56,
              "y": 50
            },
            "m3": {
              "x": 55,
              "y": 53
            },
            "h1": {
              "x": 58,
              "y": 48
            },
            "h2": {
              "x": 58,
              "y": 52
            }
          },
          "zones": [
            {
              "id": "casc",
              "kind": "circle",
              "x": 55,
              "y": 50,
              "r": 8,
              "tone": "blue",
              "label": "Umbral Taraf (Birlikte İtil)",
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.78,
          "actors": {
            "boss": {
              "x": 72,
              "y": 58
            },
            "r4": {
              "x": 79,
              "y": 34,
              "glowing": "crimson"
            },
            "r5": {
              "x": 81,
              "y": 43,
              "glowing": "crimson"
            },
            "r6": {
              "x": 79,
              "y": 52,
              "glowing": "crimson"
            }
          },
          "zones": [
            {
              "id": "bh",
              "kind": "circle",
              "x": 80,
              "y": 43,
              "r": 6.5,
              "tone": "danger",
              "label": "Black Hole Çizgisi (~3k)",
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "singularity",
      "index": 4,
      "title": "Singularity & Döngü",
      "shortSubtitle": "15sn İçe Çekme · Heal CD · Bitişte Ortadan Uzak Dur",
      "startSec": 47.23,
      "endSec": 57.82,
      "fightTimeStartSec": 140,
      "fightTimeEndSec": 165,
      "bullets": [
        "~2:20’de ortaya sıçrayıp 15sn boyunca herkesi içe çeken Singularity açar → Heal CD kullan ve ortaya düşme (bitişte ağır hasar vurur).",
        "Tank Anara’yı ortadan uzak tutar; çekiş bittikten sonra tank üzerindeki Fire dispellenip döngü tekrarlanır."
      ],
      "transcript": "İki dakika yirmide açılan Singularity on beş saniye boyunca raidi ortaya çeker; heal cooldown açıp bossu merkezden uzak tutun ve çekiş bitince Fire’ı dispelle temizleyin.",
      "captions": [
        {
          "startSec": 47.23,
          "endSec": 57.82,
          "text": "İki dakika yirmide açılan Singularity on beş saniye boyunca raidi ortaya çeker; heal cooldown açıp bossu merkezden uzak tutun ve çekiş bitince Fire’ı dispelle temizleyin."
        }
      ],
      "castBar": {
        "spellName": "Singularity (15sn Çekim)",
        "durationSec": 15,
        "startU": 0.15,
        "endU": 0.85,
        "isChannel": true,
        "tone": "blue"
      },
      "popups": [
        {
          "x": 50,
          "y": 35,
          "text": "15sn Sonra Döngü Başa Döner (Wipe Değil!)",
          "tone": "emerald",
          "startU": 0.35,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0.4,
          "zones": [
            {
              "id": "sing",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 16,
              "tone": "blue",
              "label": "Singularity (15sn → Lunar Tekrar)",
              "opacity": 0.85
            }
          ]
        }
      ]
    }
  ]
}

export const HYJAL_MINDEREL_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-minderel",
  "raidId": "hyjal",
  "bossName": "Elder Minderel",
  "biomeLabel": "3. Bölge (Southern Peaks) · 9. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-minderel.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-minderel-tr.mp3?v=2",
  "totalDurationSec": 63.41,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#minderel",
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "elder-druid",
      "label": "Sylandris",
      "x": 46,
      "y": 46,
      "facingDeg": 0,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 40,
      "y": 44,
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 58,
      "y": 44,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 44,
      "y": 51,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 47,
      "y": 50.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 50,
      "y": 51,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 44.5,
      "y": 55,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 47.5,
      "y": 55.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 50.5,
      "y": 55,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 44,
      "y": 64.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 46.5,
      "y": 63.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 49.5,
      "y": 64,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 52,
      "y": 65,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 48,
      "y": 68.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 32,
      "y": 28,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 38,
      "y": 26,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 44,
      "y": 25,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 50,
      "y": 25,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 56,
      "y": 26,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 62,
      "y": 28,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 67,
      "y": 32,
      "visible": true
    },
    {
      "id": "aelandra",
      "role": "add",
      "label": "Aelandra",
      "x": 54,
      "y": 46,
      "visible": true,
      "scale": 0.85,
      "opacity": 1
    },
    {
      "id": "alaro",
      "role": "add",
      "label": "Ala'ro (%60→100)",
      "x": 50,
      "y": 78,
      "visible": true,
      "scale": 0.72,
      "opacity": 1
    },
    {
      "id": "talon1",
      "role": "add",
      "label": "KB Talon",
      "x": 24,
      "y": 24,
      "visible": false,
      "scale": 0.6,
      "opacity": 0
    },
    {
      "id": "talon2",
      "role": "add",
      "label": "KD Talon",
      "x": 76,
      "y": 24,
      "visible": false,
      "scale": 0.6,
      "opacity": 0
    },
    {
      "id": "claw",
      "role": "add",
      "label": "Claw (Kite!)",
      "x": 30,
      "y": 60,
      "visible": false,
      "scale": 0.75,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Elder Minderel",
      "shortSubtitle": "3. Bölge · 9. Boss · 2 Huntress + Ala’ro (%100 Heal)",
      "startSec": 0,
      "endSec": 10.01,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Başta Sylandris & Aelandra ile savaşılırken güneydeki dost ayı Ala’ro sürekli iyileştirilerek %100’e çıkarılır.",
        "Ala’ro %100 olunca Elder Minderel savaşa katılır."
      ],
      "transcript": "Elder Minderel karşılaşmasında ekip önce iki avcıyı ve gelen dalgaları karşılarken healerlar güneydeki dost ayı Ala’ro’yu yüzde yüze çıkarmaya çalışır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.65,
          "text": "Elder Minderel karşılaşmasında ekip önce iki avcıyı ve gelen dalgaları karşılarken healerlar güneydeki dost ayı Ala’ro’yu yüzde yüze çıkarmaya çalışır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "al",
              "kind": "circle",
              "x": 50,
              "y": 78,
              "r": 7,
              "tone": "emerald",
              "label": "Güney Ala'ro (%100 Heal = P2)",
              "opacity": 0.75
            }
          ]
        }
      ]
    },
    {
      "id": "huntresses",
      "index": 2,
      "title": "Sylandris & Aelandra (Lunar Rage Swap)",
      "shortSubtitle": "Önce Sylandris · %50 Rage’de Hedef Değiştir · Spread",
      "startSec": 10.01,
      "endSec": 25.58,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 28,
      "bullets": [
        "2 Tank avcıları biraz ayrık tutar; melee Sylandris’te başlar, ranged/healerlar 15–20yd kuzeyde yayık durur (Glaive sekmesin).",
        "Lucent Beam (~900) vuruşundan 3sn sonra yer patlar (~1.600) — anında yan adım at.",
        "Lunar Rage (%50 HP · 5sn cast → AoE): Sylandris %50’de Aelandra’ya geç; Aelandra %50’de dönüp Sylandris’i bitir."
      ],
      "transcript": "İki tank Sylandris ve Aelandra’yı ayrı tutar, melee Sylandris’ten başlar; yüzde ellide Lunar Rage başladığında hemen diğer avcıya geçin. Glaive sekmemesi için yayık kalın ve Lucent Beam düştüğü yerden üç saniye dolmadan çekilin.",
      "captions": [
        {
          "startSec": 10.01,
          "endSec": 19.06,
          "text": "İki tank Sylandris ve Aelandra’yı ayrı tutar, melee Sylandris’ten başlar; yüzde ellide Lunar Rage başladığında hemen diğer avcıya geçin."
        },
        {
          "startSec": 19.06,
          "endSec": 25.22,
          "text": "Glaive sekmemesi için yayık kalın ve Lucent Beam düştüğü yerden üç saniye dolmadan çekilin."
        }
      ],
      "castBar": {
        "spellName": "Lunar Rage (%50 Swap)",
        "durationSec": 5,
        "startU": 0.45,
        "endU": 0.88,
        "tone": "gold"
      },
      "dispelBeams": [
        {
          "fromActorId": "h2",
          "toActorId": "alaro",
          "tone": "emerald",
          "startU": 0.15,
          "endU": 0.9,
          "label": "Ala'ro Heal"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "glowing": "gold"
            },
            "alaro": {
              "glowing": "emerald"
            }
          },
          "zones": [
            {
              "id": "lucent",
              "kind": "circle",
              "x": 42,
              "y": 28,
              "r": 6,
              "tone": "blue",
              "label": "Lucent Beam (3sn Çık)",
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.6,
          "actors": {
            "boss": {
              "glowing": null
            },
            "aelandra": {
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "adds-alro",
      "index": 3,
      "title": "Sentinel, Talon (Buzdağları) & Claw",
      "shortSubtitle": "Doğu Sentinels · KB/KD Buzdağı Talon · Claw Kite",
      "startSec": 25.58,
      "endSec": 44.59,
      "fightTimeStartSec": 24,
      "fightTimeEndSec": 70,
      "bullets": [
        "Sentinels (0:24+ doğudan): MT toplar, melee cleave ile eritir.",
        "Druids of the Talon (0:37 & her 30sn): KB ve KD buzdağlarında doğup Ala’ro’yu zayıflatır — Ranged hızlı keser (boşta kalan melee Water Walking ile geçebilir).",
        "Druids of the Claw (1:07 & her 60sn): Berserk tankı 2 vuruşta öldürür → Slow (Hamstring/Frost Trap) ile Hunter kitelar."
      ],
      "transcript": "Doğudan gelen Sentinelleri Ana Tank toplayıp melee cleave ile eritirken, kuzeybatı ve kuzeydoğu buzdağlarındaki Talonlar Ala’ro’yu yaralamadan hızla öldürülür. Her dakika çıkan Druids of the Claw berserk atınca tankı iki vuruşta düşürebilir; bu yüzden slow altında avcı tarafından kitelanır.",
      "captions": [
        {
          "startSec": 25.58,
          "endSec": 35.3,
          "text": "Doğudan gelen Sentinelleri Ana Tank toplayıp melee cleave ile eritirken, kuzeybatı ve kuzeydoğu buzdağlarındaki Talonlar Ala’ro’yu yaralamadan hızla öldürülür."
        },
        {
          "startSec": 35.3,
          "endSec": 44.23,
          "text": "Her dakika çıkan Druids of the Claw berserk atınca tankı iki vuruşta düşürebilir; bu yüzden slow altında avcı tarafından kitelanır."
        }
      ],
      "popups": [
        {
          "x": 24,
          "y": 15,
          "text": "0:37 KB/KD Talon Adaları!",
          "tone": "blue",
          "startU": 0.25,
          "endU": 0.7
        },
        {
          "x": 34,
          "y": 55,
          "text": "1:07 Claw ASLA Tanklama → Hunter Kite!",
          "tone": "danger",
          "startU": 0.5,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0.3,
          "actors": {
            "talon1": {
              "visible": true,
              "opacity": 1
            },
            "talon2": {
              "visible": true,
              "opacity": 1
            }
          },
          "zones": [
            {
              "id": "ice1",
              "kind": "circle",
              "x": 24,
              "y": 24,
              "r": 6,
              "tone": "blue",
              "label": "KB Talon",
              "opacity": 0.7
            },
            {
              "id": "ice2",
              "kind": "circle",
              "x": 76,
              "y": 24,
              "r": 6,
              "tone": "blue",
              "label": "KD Talon",
              "opacity": 0.7
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "claw": {
              "visible": true,
              "x": 56,
              "y": 63,
              "opacity": 1,
              "glowing": "crimson"
            },
            "r7": {
              "x": 70,
              "y": 62,
              "glowing": "emerald"
            }
          }
        }
      ]
    },
    {
      "id": "elder-phase",
      "index": 4,
      "title": "Elder Minderel (Crystallize & Prismatic)",
      "shortSubtitle": "Buzda +%25 Fire Hasarı · Faerie Swap · Enfeeble 10sn Decurse",
      "startSec": 44.59,
      "endSec": 63.41,
      "fightTimeStartSec": 90,
      "fightTimeEndSec": 135,
      "bullets": [
        "Crystallize (girişte & her 45sn): Minderel 10sn donar ve +%25 Fire hasarı alır — büyük burn penceresi!",
        "Moonfire (7 kişi 12sn yakar), Cyclone (yan adım veya 6sn stun) ve Faerie Fire (her castte tank swap!).",
        "Prismatic Affliction (47sn): Bloom (Poison cure), Enfeeble (Curse — 10sn içinde silinmezse ~3.700!), Wither (%30 slow)."
      ],
      "transcript": "Ala’ro dolunca katılan Elder Minderel her kırk beş saniyede Crystallize ile on saniye donar ve yüzde yirmi beş ekstra ateş hasarı alır. Faerie Fire’da tank değiştirin, Cyclonelardan yan adım atın ve Prismatic Affliction’daki Enfeeble lanetini on saniye dolmadan mutlaka decurse edin.",
      "captions": [
        {
          "startSec": 44.59,
          "endSec": 54,
          "text": "Ala’ro dolunca katılan Elder Minderel her kırk beş saniyede Crystallize ile on saniye donar ve yüzde yirmi beş ekstra ateş hasarı alır."
        },
        {
          "startSec": 54,
          "endSec": 63.41,
          "text": "Faerie Fire’da tank değiştirin, Cyclonelardan yan adım atın ve Prismatic Affliction’daki Enfeeble lanetini on saniye dolmadan mutlaka decurse edin."
        }
      ],
      "castBar": {
        "spellName": "Crystallize (+%25 Fire Dmg)",
        "durationSec": 10,
        "startU": 0.15,
        "endU": 0.55,
        "tone": "blue"
      },
      "popups": [
        {
          "x": 50,
          "y": 36,
          "text": "+%25 FIRE HASARI — BURN!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.6
        },
        {
          "x": 56,
          "y": 58,
          "text": "Enfeeble Curse (10sn=~3.7k) İLK SİL!",
          "tone": "danger",
          "startU": 0.58,
          "endU": 0.96
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h3",
          "toActorId": "r3",
          "tone": "emerald",
          "startU": 0.62,
          "endU": 0.92,
          "label": "Enfeeble Decurse"
        }
      ],
      "keyframes": [
        {
          "u": 0.15,
          "actors": {
            "aelandra": {
              "visible": false,
              "opacity": 0
            },
            "alaro": {
              "visible": false,
              "opacity": 0
            },
            "talon1": {
              "visible": false,
              "opacity": 0
            },
            "talon2": {
              "visible": false,
              "opacity": 0
            },
            "claw": {
              "visible": false,
              "opacity": 0
            },
            "boss": {
              "label": "Elder Minderel",
              "x": 50,
              "y": 48,
              "glowing": "blue",
              "scale": 1.12
            }
          },
          "zones": [
            {
              "id": "crys",
              "kind": "circle",
              "x": 50,
              "y": 48,
              "r": 9,
              "tone": "blue",
              "label": "Crystallize (+%25 Fire)",
              "opacity": 0.85
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "mt1": {
              "x": 58,
              "y": 44
            },
            "ot1": {
              "x": 40,
              "y": 44,
              "glowing": "gold"
            },
            "r3": {
              "glowing": null
            }
          }
        }
      ]
    }
  ]
}

export const HYJAL_STILLWIND_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-stillwind",
  "raidId": "hyjal",
  "bossName": "Tracker Stillwind",
  "biomeLabel": "3. Bölge (Southern Peaks) · 10. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-stillwind.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-stillwind-tr.mp3?v=2",
  "totalDurationSec": 62.54,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#stillwind",
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "archer-elf",
      "label": "Stillwind",
      "x": 46,
      "y": 42,
      "facingDeg": -135,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 41,
      "y": 36,
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 49,
      "y": 35,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 46,
      "y": 47,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 49,
      "y": 46.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 52,
      "y": 47,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 46.5,
      "y": 51,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 49.5,
      "y": 51.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 52.5,
      "y": 51,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 50,
      "y": 54.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 52.5,
      "y": 53.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 55.5,
      "y": 54,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 58,
      "y": 55,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 54,
      "y": 58.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 59,
      "y": 62,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 63,
      "y": 64,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 66,
      "y": 61,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 67,
      "y": 66,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 62,
      "y": 69,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 57,
      "y": 68,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 54,
      "y": 65,
      "visible": true
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Tracker Stillwind",
      "shortSubtitle": "3. Bölge · 10. Boss · Ateş & Buz Yarısı · 4:30 Berserk",
      "startSec": 0,
      "endSec": 9.7,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "2 Tank · 0:00 Fire → 0:46 Frost → 1:32 Fire → 2:18 Frost → 3:04 Fire → ~4:30 Berserk.",
        "%15’te Enrage olur, 4:30 sert berserk öncesi kesilmelidir."
      ],
      "transcript": "Tracker Stillwind kırk altı saniyelik ateş ve buz yarıları arasında gidip gelen, dört dakika otuz saniye berserk süreli tempolu bir karşılaşmadır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.34,
          "text": "Tracker Stillwind kırk altı saniyelik ateş ve buz yarıları arasında gidip gelen, dört dakika otuz saniye berserk süreli tempolu bir karşılaşmadır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "enr",
              "kind": "ring",
              "x": 50,
              "y": 50,
              "r": 28,
              "tone": "danger",
              "label": "46sn Fire ↔ Frost · ~4:30 Enrage",
              "dashed": true,
              "opacity": 0.6
            }
          ]
        }
      ]
    },
    {
      "id": "fire-half",
      "index": 2,
      "title": "Ateş Yarısı: Burning Blade, Barb & Multi-Shot",
      "shortSubtitle": "Tank Önü Yasak · Multi-Shot Koni Yana Çık",
      "startSec": 9.7,
      "endSec": 25.97,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 38,
      "bullets": [
        "Melee arkasında durur (MT önünde 5yd herkese ~3.000 Burning Blade vurur). Ranged güneydoğuda 12–18yd ayrık, uçurumdan uzak.",
        "Serrated Barb (~0:16, 1:02, 1:23, 1:48): 5 oyuncuya 15sn kanama (~2.100 + ~840/3sn) — healerlar korur.",
        "Multi-Shot (0:11, 0:32 & ateş başına 2x): 4sn boyunca koniye ~850/sn atar — hemen yana çık."
      ],
      "transcript": "Ateş yarısında tankı arkaya çevirin; kimse tankın beş yard yakınına veya önüne geçmez, ranged ise güneydoğuda uçurum kenarından uzak durur. Serrated Barb kanamalarını iyileştirin ve dört saniyelik Multi-Shot konisinden hemen yana kaçın.",
      "captions": [
        {
          "startSec": 9.7,
          "endSec": 18.98,
          "text": "Ateş yarısında tankı arkaya çevirin; kimse tankın beş yard yakınına veya önüne geçmez, ranged ise güneydoğuda uçurum kenarından uzak durur."
        },
        {
          "startSec": 18.98,
          "endSec": 25.61,
          "text": "Serrated Barb kanamalarını iyileştirin ve dört saniyelik Multi-Shot konisinden hemen yana kaçın."
        }
      ],
      "castBar": {
        "spellName": "Multi-Shot (4sn Koni)",
        "durationSec": 4,
        "startU": 0.45,
        "endU": 0.85,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 64,
          "y": 54,
          "text": "Multi-Shot: Yana Kay!",
          "tone": "danger",
          "startU": 0.5,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0.15,
          "zones": [
            {
              "id": "burn5",
              "kind": "circle",
              "x": 41,
              "y": 36,
              "r": 5.5,
              "tone": "danger",
              "label": "5yd Burning Blade",
              "opacity": 0.7
            },
            {
              "id": "mshot",
              "kind": "cone",
              "x": 46,
              "y": 42,
              "angleDeg": 42,
              "spreadDeg": 50,
              "length": 28,
              "tone": "danger",
              "label": "Multi-Shot Konisi",
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.72,
          "actors": {
            "r1": {
              "x": 64,
              "y": 53
            },
            "r2": {
              "x": 69,
              "y": 55
            },
            "r5": {
              "x": 56,
              "y": 74
            },
            "r6": {
              "x": 51,
              "y": 72
            }
          }
        }
      ]
    },
    {
      "id": "frost-traps",
      "index": 3,
      "title": "Buz Yarısı & Freezing Arrow Tuzakları",
      "shortSubtitle": "Pierce Armor / 2 Stack Swap · Tuzaktan 3sn’de Çık",
      "startSec": 25.97,
      "endSec": 43.58,
      "fightTimeStartSec": 46,
      "fightTimeEndSec": 60,
      "bullets": [
        "0:46’da Chilling Blade tankta stacklenir; ~1:02 Pierce Armor veya 2 stackte diğer tank taunt-swap yapar.",
        "Freezing Arrow (0:55 & her ~17sn): Oyuncuların altında 3sn’de kurulan buz tuzağı — üstünden 3sn içinde çekilmezsen 6sn donarsın!",
        "Tetiklenen tuzak yerde bir Frost Patch (buz lekesi) bırakır."
      ],
      "transcript": "Kırk altıncı saniyede başlayan buz yarısında Pierce Armor geldiğinde veya iki Chilling Blade stackinde tank değiştirilir. Freezing Arrow tuzaklarından üç saniye dolmadan çıkın; atanan bir oyuncu ise rüzgar öncesi ortada tuzak açıp buz lekesi hazırlar.",
      "captions": [
        {
          "startSec": 25.97,
          "endSec": 34.37,
          "text": "Kırk altıncı saniyede başlayan buz yarısında Pierce Armor geldiğinde veya iki Chilling Blade stackinde tank değiştirilir."
        },
        {
          "startSec": 34.37,
          "endSec": 43.22,
          "text": "Freezing Arrow tuzaklarından üç saniye dolmadan çıkın; atanan bir oyuncu ise rüzgar öncesi ortada tuzak açıp buz lekesi hazırlar."
        }
      ],
      "popups": [
        {
          "x": 45,
          "y": 26,
          "text": "Pierce Armor (~23sn) → Tank Swap!",
          "tone": "gold",
          "startU": 0.15,
          "endU": 0.52
        },
        {
          "x": 52,
          "y": 44,
          "text": "Orta Tuzağı Tetikle → Güvenli Yama!",
          "tone": "blue",
          "startU": 0.52,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "ot1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.48,
          "label": "Pierce Swap"
        }
      ],
      "keyframes": [
        {
          "u": 0.35,
          "actors": {
            "mt1": {
              "x": 49,
              "y": 35,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 41,
              "y": 36,
              "glowing": "gold"
            }
          }
        },
        {
          "u": 0.7,
          "actors": {
            "r1": {
              "x": 51,
              "y": 50,
              "glowing": "blue"
            }
          },
          "zones": [
            {
              "id": "trap",
              "kind": "circle",
              "x": 51,
              "y": 50,
              "r": 7.5,
              "tone": "blue",
              "label": "Güvenli Frost Yaması",
              "opacity": 0.85
            }
          ]
        }
      ]
    },
    {
      "id": "howling-wind",
      "index": 4,
      "title": "Howling Wind & %15 Enrage",
      "shortSubtitle": "1:00 & 1:29 · Buz Lekesine Bas + Rüzgara Yürü · 4:30 Kill",
      "startSec": 43.58,
      "endSec": 62.54,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 105,
      "bullets": [
        "1:00 & 1:29 Howling Wind (Kuzey, Doğu veya Batı’dan): Önce hafif iter (rüzgara doğru yürü), ~7sn sonra sert fırlatır!",
        "Atanan oyuncunun ortada açtığı Frost Patch içine basarak fırlatmayı zayıflat; kenardan düşen ölür.",
        "1:32’de Ateş geri dönerken tank üstündeki Chilling stack nedeniyle tankı tam doldur; %15 Enrage için CD sakla!"
      ],
      "transcript": "Bir sıfır sıfır ve bir yirmi dokuzda gelen Howling Wind rastgele bir yönden eser; herkes ortadaki buz lekesinin içine basıp önce rüzgara doğru yürüyerek uçurumdan düşmekten korunur. Yüzde on beşte Enrage açıldığında tüm cooldownları basıp dört dakika otuz saniye berserk gelmeden Stillwind’i indirin.",
      "captions": [
        {
          "startSec": 43.58,
          "endSec": 54.82,
          "text": "Bir sıfır sıfır ve bir yirmi dokuzda gelen Howling Wind rastgele bir yönden eser; herkes ortadaki buz lekesinin içine basıp önce rüzgara doğru yürüyerek uçurumdan düşmekten korunur."
        },
        {
          "startSec": 54.82,
          "endSec": 62.54,
          "text": "Yüzde on beşte Enrage açıldığında tüm cooldownları basıp dört dakika otuz saniye berserk gelmeden Stillwind’i indirin."
        }
      ],
      "popups": [
        {
          "x": 46,
          "y": 30,
          "text": "Rüzgara Doğru Yürü + Yamaya Gir!",
          "tone": "blue",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0.2,
          "zones": [
            {
              "id": "trap",
              "kind": "circle",
              "x": 51,
              "y": 50,
              "r": 8.5,
              "tone": "blue",
              "label": "Howling Wind → Yamaya Tutun",
              "opacity": 0.85
            }
          ]
        },
        {
          "u": 0.65,
          "actors": {
            "m1": {
              "x": 49,
              "y": 47
            },
            "m2": {
              "x": 51,
              "y": 47
            },
            "m3": {
              "x": 53,
              "y": 48
            },
            "m4": {
              "x": 48,
              "y": 50
            },
            "m5": {
              "x": 51,
              "y": 50
            },
            "m6": {
              "x": 53,
              "y": 51
            },
            "r1": {
              "x": 49,
              "y": 53
            },
            "r2": {
              "x": 52,
              "y": 53
            },
            "r3": {
              "x": 54,
              "y": 52
            }
          }
        }
      ]
    }
  ]
}
