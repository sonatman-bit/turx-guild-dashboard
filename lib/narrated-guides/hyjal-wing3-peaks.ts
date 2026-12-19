import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_ANARA_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-anara",
  "raidId": "hyjal",
  "bossName": "Anara Chillwind",
  "biomeLabel": "3. Bölge (Southern Peaks) · 8. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-anara.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-anara-tr.mp3?v=3",
  "totalDurationSec": 70.97,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#anara",
  "tokenScale": 0.82,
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
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 37,
      "y": 27,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 33,
      "y": 40.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 36,
      "y": 40.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 39,
      "y": 40.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 33.5,
      "y": 43.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 36.5,
      "y": 43.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 39.5,
      "y": 43.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 40.8,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 42.8,
      "y": 49.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 45.2,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 47.2,
      "y": 49.2,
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
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Anara Chillwind",
      "shortSubtitle": "Lunar → Umbral → Singularity → Tekrar",
      "stepBannerTitle": "Anara Chillwind",
      "startSec": 0,
      "endSec": 7.66,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Saat yönünde tekrarlayan 2:20 ay döngüsü.",
        "2 tank gereklidir; sabit hard wipe enrage yoktur."
      ],
      "transcript": "Anara Chillwind saat yönünde ilerleyen Lunar, Umbral ve Singularity döngüsüyle oynanır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 6.74,
          "text": "Anara Chillwind saat yönünde ilerleyen Lunar, Umbral ve Singularity döngüsüyle oynanır."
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
      "shortSubtitle": "Kenar boyunca saat yönünde kayış",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 7.66,
      "endSec": 14.88,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "2 tank kenarda tutar, melee arkada, ranged geride.",
        "Her fazda temiz kenar boyunca saat yönünde dönülür."
      ],
      "transcript": "İki tank bossu kenarda tutar ve tüm ekip saat yönünde hareket etmeye hazır dizilir.",
      "captions": [
        {
          "startSec": 7.66,
          "endSec": 13.97,
          "text": "İki tank bossu kenarda tutar ve tüm ekip saat yönünde hareket etmeye hazır dizilir."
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
              "dashed": true,
              "label": "Saat Yönü Kenar Rotasyonu",
              "startU": 0.15,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "lunar-fire",
      "index": 3,
      "title": "Lunar Fire",
      "shortSubtitle": "0:10 & 0:42 · Tank dışa çık · <=4sn Dispel",
      "stepBannerTitle": "Lunar Fire",
      "startSec": 14.88,
      "endSec": 22.51,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 20,
      "bullets": [
        "~1.200/4sn raid vent; OT tauntlar.",
        "4sn içinde dispel edilmezse ~2.400 patlar."
      ],
      "transcript": "Lunar Fire gelince aktif tank dışa çıkar, off-tank tauntlar ve dört saniye dolmadan dispel atılır.",
      "captions": [
        {
          "startSec": 14.88,
          "endSec": 21.6,
          "text": "Lunar Fire gelince aktif tank dışa çıkar, off-tank tauntlar ve dört saniye dolmadan dispel atılır."
        }
      ],
      "arrows": [
        {
          "fromX": 28,
          "fromY": 28,
          "toX": 21,
          "toY": 22,
          "tone": "blue",
          "dashed": true,
          "label": "Tank Dışa → <=4sn Dispel",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0.5,
          "actors": {
            "mt1": {
              "x": 21,
              "y": 22,
              "glowing": "blue"
            },
            "ot1": {
              "x": 28,
              "y": 28,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "lunar-mark",
      "index": 4,
      "title": "Lunar Mark",
      "shortSubtitle": "0:14 · 0:36 · 1:00 · Kenarda yakın ama ayrık",
      "stepBannerTitle": "Lunar Mark",
      "startSec": 22.51,
      "endSec": 30.07,
      "fightTimeStartSec": 14,
      "fightTimeEndSec": 26,
      "bullets": [
        "İşaretliler dümdüz kenara koşar, üst üste binmez.",
        "Sadece kenara ulaşınca dispelleyin (Collapsing Star)."
      ],
      "transcript": "Lunar Mark alanlar kenara koşup yakın ama üst üste binmeden durur; sadece kenarda dispelleyin.",
      "captions": [
        {
          "startSec": 22.51,
          "endSec": 29.16,
          "text": "Lunar Mark alanlar kenara koşup yakın ama üst üste binmeden durur; sadece kenarda dispelleyin."
        }
      ],
      "arrows": [
        {
          "fromX": 26,
          "fromY": 46,
          "toX": 18,
          "toY": 36,
          "tone": "blue",
          "dashed": true,
          "label": "Yakın ama Üst Üste Binme!",
          "startU": 0.2,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0.55,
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
            }
          }
        }
      ]
    },
    {
      "id": "starfall",
      "index": 5,
      "title": "Starfall",
      "shortSubtitle": "0:21 · 0:40 · 0:58 · Saat yönü kay",
      "stepBannerTitle": "Starfall",
      "startSec": 30.07,
      "endSec": 36.84,
      "fightTimeStartSec": 21,
      "fightTimeEndSec": 32,
      "bullets": [
        "Cast bitişinde ~2.500 vurmadan önce saat yönünde kayın."
      ],
      "transcript": "Starfall casti bitmek üzereyken tüm raid saat yönünde ilerleyip patlamadan çıkar.",
      "captions": [
        {
          "startSec": 30.07,
          "endSec": 35.93,
          "text": "Starfall casti bitmek üzereyken tüm raid saat yönünde ilerleyip patlamadan çıkar."
        }
      ],
      "arrows": [
        {
          "fromX": 34,
          "fromY": 34,
          "toX": 56,
          "toY": 26,
          "tone": "gold",
          "strokeWidth": 0.65,
          "label": "Cast Bitince Saat Yönü!",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0.65,
          "actors": {
            "boss": {
              "x": 56,
              "y": 26,
              "facingDeg": -65
            }
          }
        }
      ]
    },
    {
      "id": "cascade",
      "index": 6,
      "title": "Astral Bulwark & Cascade",
      "shortSubtitle": "~1:03 · Ortada Umbral tarafa toplan",
      "stepBannerTitle": "Astral Bulwark & Cascade",
      "startSec": 36.84,
      "endSec": 45.62,
      "fightTimeStartSec": 63,
      "fightTimeEndSec": 75,
      "bullets": [
        "Ortada DPS sürerken herkes Umbral tarafta stack olur.",
        "Birlikte güvenli kenara fırlatılırsınız."
      ],
      "transcript": "Bir dakika üçte boss ortaya geçer. Vurmaya devam ederek Umbral tarafta toplanın ve birlikte itilin.",
      "captions": [
        {
          "startSec": 36.84,
          "endSec": 44.71,
          "text": "Bir dakika üçte boss ortaya geçer. Vurmaya devam ederek Umbral tarafta toplanın ve birlikte itilin."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 50,
              "y": 50
            }
          },
          "zones": [
            {
              "id": "um",
              "kind": "circle",
              "x": 55,
              "y": 50,
              "r": 8,
              "tone": "purple",
              "label": "Umbral Tarafta Toplan",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "umbral-mark",
      "index": 7,
      "title": "Umbral Mark (Black Hole)",
      "shortSubtitle": "1:24 & 1:55 · Kenarda düz çizgi yayıl",
      "stepBannerTitle": "Umbral Mark (Black Hole)",
      "startSec": 45.62,
      "endSec": 53.76,
      "fightTimeStartSec": 84,
      "fightTimeEndSec": 100,
      "bullets": [
        "Dispel sonrası çeken Black Hole (~3.000) bırakır.",
        "Kenar boyunca çizgi halinde ayrı durup dispel isteyin."
      ],
      "transcript": "Umbral Mark dispel sonrası çeken bir kara delik açar; bu yüzden kenarda düz bir çizgi halinde ayrı durun.",
      "captions": [
        {
          "startSec": 45.62,
          "endSec": 52.85,
          "text": "Umbral Mark dispel sonrası çeken bir kara delik açar; bu yüzden kenarda düz bir çizgi halinde ayrı durun."
        }
      ],
      "arrows": [
        {
          "fromX": 52,
          "fromY": 51,
          "toX": 80,
          "toY": 42,
          "tone": "blue",
          "dashed": true,
          "label": "Kenarda Düz Çizgi (Black Hole)",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "bh",
              "kind": "circle",
              "x": 80,
              "y": 42,
              "r": 6.5,
              "tone": "purple",
              "dashed": true,
              "label": "Çeken Black Hole",
              "startU": 0.4,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "singularity",
      "index": 8,
      "title": "Umbral Fire & Singularity",
      "shortSubtitle": "1:33 / 2:05 Fire · ~2:20 15sn çekim",
      "stepBannerTitle": "Umbral Fire & Singularity",
      "startSec": 53.76,
      "endSec": 62.42,
      "fightTimeStartSec": 135,
      "fightTimeEndSec": 155,
      "bullets": [
        "Umbral Fire (~2.200) tank swap + <=4sn dispel.",
        "~2:20’de 15sn Singularity sonrası döngü tekrar Lunar’a döner."
      ],
      "transcript": "İki yirmide on beş saniyelik Singularity başlar; bu çekimi atlattıktan sonra savaş tekrar Lunar fazına döner.",
      "captions": [
        {
          "startSec": 53.76,
          "endSec": 61.51,
          "text": "İki yirmide on beş saniyelik Singularity başlar; bu çekimi atlattıktan sonra savaş tekrar Lunar fazına döner."
        }
      ],
      "castBar": {
        "spellName": "Singularity (15sn Çekim)",
        "durationSec": 15,
        "startU": 0.15,
        "endU": 0.82,
        "isChannel": true,
        "tone": "blue"
      },
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "sg",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 16,
              "tone": "blue",
              "label": "15sn Sonra Döngü Tekrar!",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": 9,
      "title": "Savaş Özeti",
      "shortSubtitle": "Fire swap · Mark kenar · Cascade Umbral · Tekrar",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 62.42,
      "endSec": 70.97,
      "fightTimeStartSec": 155,
      "fightTimeEndSec": 155,
      "bullets": [
        "Fire gelince dışa çık, swap ve <=4sn dispel.",
        "Lunar Mark kenarda yakın ama ayrık; Umbral Mark düz çizgi.",
        "~1:03 Umbral tarafta itil; ~2:20 15sn Singularity sonrası başa dön."
      ],
      "transcript": "Özetle: Fire’da tank swaplayıp hızlı dispelleyin, Markları kenarda bırakın, bir üçte Umbral tarafta toplanın ve döngüyü tekrarlayın.",
      "captions": [
        {
          "startSec": 62.42,
          "endSec": 70.97,
          "text": "Özetle: Fire’da tank swaplayıp hızlı dispelleyin, Markları kenarda bırakın, bir üçte Umbral tarafta toplanın ve döngüyü tekrarlayın."
        }
      ],
      "summaryItems": [
        {
          "text": "Fire’da tank dışa çık, swap ve <=4sn dispel",
          "revealU": 0.06
        },
        {
          "text": "Lunar Mark kenarda yakın ama ayrık · Starfall saat yönü",
          "revealU": 0.32
        },
        {
          "text": "~1:03 Cascade’de ortada Umbral tarafa toplan",
          "revealU": 0.58
        },
        {
          "text": "Umbral Mark düz çizgi (Black Hole) · ~2:20 Singularity tekrar",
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

export const HYJAL_MINDEREL_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-minderel",
  "raidId": "hyjal",
  "bossName": "Elder Minderel",
  "biomeLabel": "3. Bölge (Southern Peaks) · 9. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-minderel.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-minderel-tr.mp3?v=3",
  "totalDurationSec": 86.47,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#minderel",
  "tokenScale": 0.82,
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
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 58,
      "y": 44,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 44,
      "y": 51.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 47,
      "y": 51.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 50,
      "y": 51.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 44.5,
      "y": 54.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 47.5,
      "y": 54.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 50.5,
      "y": 54.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 44.8,
      "y": 64.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 46.8,
      "y": 67.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 49.2,
      "y": 64.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 51.2,
      "y": 67.2,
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
      "id": "aelandra",
      "role": "add",
      "bossVariant": "elder-druid",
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
      "label": "Ala'ro",
      "x": 50,
      "y": 78,
      "visible": true,
      "scale": 0.72,
      "opacity": 1
    },
    {
      "id": "tal1",
      "role": "add",
      "label": "KB Talon",
      "x": 24,
      "y": 24,
      "visible": false,
      "scale": 0.6,
      "opacity": 0
    },
    {
      "id": "tal2",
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
      "label": "Claw",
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
      "shortSubtitle": "Önce iki Huntress & Ala’ro, sonra Minderel",
      "stepBannerTitle": "Elder Minderel",
      "startSec": 0,
      "endSec": 8.59,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Güneydeki dost ayı Ala’ro %100 cana gelince Faz 2 başlar."
      ],
      "transcript": "Elder Minderel önce iki avcı ve add dalgalarıyla başlar; güneydeki Ala’ro’yu iyileştirdiğinizde Minderel iner.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 7.68,
          "text": "Elder Minderel önce iki avcı ve add dalgalarıyla başlar; güneydeki Ala’ro’yu iyileştirdiğinizde Minderel iner."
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
      "shortSubtitle": "2 tank ayrık · Ranged 15–20yd kuzeyde",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 8.59,
      "endSec": 16.37,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Tanklar Sylandris ve Aelandra’yı biraz ayrık tutar.",
        "Healerlar en baştan Ala’ro’yu iyileştirir."
      ],
      "transcript": "İki tank avcıları biraz ayrık tutar; ranged kuzeyde yayılır ve healerlar Ala’ro’yu doldurmaya başlar.",
      "captions": [
        {
          "startSec": 8.59,
          "endSec": 15.46,
          "text": "İki tank avcıları biraz ayrık tutar; ranged kuzeyde yayılır ve healerlar Ala’ro’yu doldurmaya başlar."
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h2",
          "toActorId": "alaro",
          "tone": "emerald",
          "startU": 0.25,
          "endU": 0.9,
          "label": "Ala'ro %100 Heal"
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "huntresses",
      "index": 3,
      "title": "İki Huntress",
      "shortSubtitle": "Sylandris → Aelandra · Glaive spread",
      "stepBannerTitle": "İki Huntress",
      "startSec": 16.37,
      "endSec": 25.85,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 22,
      "bullets": [
        "Glaive sıçramaması için ayrı durun.",
        "Lucent Beam 3sn sonra ~1.600 patlar; noktadan çıkın."
      ],
      "transcript": "Önce Sylandris kesilir. Glaive sekmemesi için ayrı durun ve üç saniyede patlayan Lucent Beam alanından çıkın.",
      "captions": [
        {
          "startSec": 16.37,
          "endSec": 24.94,
          "text": "Önce Sylandris kesilir. Glaive sekmemesi için ayrı durun ve üç saniyede patlayan Lucent Beam alanından çıkın."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "lb",
              "kind": "circle",
              "x": 42,
              "y": 26,
              "r": 6,
              "tone": "blue",
              "label": "Lucent Beam (3sn Çık)",
              "startU": 0.2,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "lunar-rage",
      "index": 4,
      "title": "Lunar Rage (%50 Swap)",
      "shortSubtitle": "5sn AoE cast · Diğer avcıya geç",
      "stepBannerTitle": "Lunar Rage (%50 Swap)",
      "startSec": 25.85,
      "endSec": 33.41,
      "fightTimeStartSec": 25,
      "fightTimeEndSec": 36,
      "bullets": [
        "%50’de cast başladığı an diğer Huntress’a dönün."
      ],
      "transcript": "Her avcı yarı canda beş saniyelik Lunar Rage atar; cast başlayınca hemen diğer avcıya dönün.",
      "captions": [
        {
          "startSec": 25.85,
          "endSec": 32.5,
          "text": "Her avcı yarı canda beş saniyelik Lunar Rage atar; cast başlayınca hemen diğer avcıya dönün."
        }
      ],
      "castBar": {
        "spellName": "Lunar Rage (%50 Swap)",
        "durationSec": 5,
        "startU": 0.15,
        "endU": 0.8,
        "tone": "gold"
      },
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "aelandra": {
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "sentinels",
      "index": 5,
      "title": "Sentinels & Talons",
      "shortSubtitle": "0:24 doğu Sentinels · 0:37 KB/KD buz adaları",
      "stepBannerTitle": "Sentinels & Talons",
      "startSec": 33.41,
      "endSec": 42.43,
      "fightTimeStartSec": 24,
      "fightTimeEndSec": 45,
      "bullets": [
        "Sentinelleri MT boss üstünde cleave’e toplar.",
        "KB/KD buz adalarındaki Talonları ranged veya Water Walking melee keser."
      ],
      "transcript": "Doğudan gelen Sentinelleri tank toplar. Otuz yedinci saniyede buz adalarında doğan Talonları hızla kesin.",
      "captions": [
        {
          "startSec": 33.41,
          "endSec": 41.52,
          "text": "Doğudan gelen Sentinelleri tank toplar. Otuz yedinci saniyede buz adalarında doğan Talonları hızla kesin."
        }
      ],
      "arrows": [
        {
          "fromX": 74,
          "fromY": 50,
          "toX": 54,
          "toY": 48,
          "tone": "gold",
          "dashed": true,
          "label": "0:24 Sentinels",
          "startU": 0.15,
          "endU": 0.85
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "tal1": {
              "visible": true,
              "opacity": 1
            },
            "tal2": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "claws",
      "index": 6,
      "title": "Druids of the Claw",
      "shortSubtitle": "1:07 & 60sn · Tanklama! Hunter kite",
      "stepBannerTitle": "Druids of the Claw",
      "startSec": 42.43,
      "endSec": 50.45,
      "fightTimeStartSec": 67,
      "fightTimeEndSec": 82,
      "bullets": [
        "Claw tanklara 2 vuruşta tek atar.",
        "Bir Hunter yavaşlatıp buz göleti çevresinde kite’lar."
      ],
      "transcript": "Druid of the Claw tanklara iki vuruşta tek atar; asla tanklamayın, bir Hunter yavaşlatarak kite’lasın.",
      "captions": [
        {
          "startSec": 42.43,
          "endSec": 49.54,
          "text": "Druid of the Claw tanklara iki vuruşta tek atar; asla tanklamayın, bir Hunter yavaşlatarak kite’lasın."
        }
      ],
      "arrows": [
        {
          "fromX": 30,
          "fromY": 60,
          "toX": 70,
          "toY": 60,
          "tone": "danger",
          "dashed": true,
          "label": "Tanka 2-Shot → Hunter Kite!",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "tal1": {
              "visible": false,
              "opacity": 0
            },
            "tal2": {
              "visible": false,
              "opacity": 0
            },
            "claw": {
              "visible": true,
              "opacity": 1,
              "glowing": "crimson"
            }
          }
        }
      ]
    },
    {
      "id": "elder",
      "index": 7,
      "title": "Elder Minderel (Faz 2)",
      "shortSubtitle": "Crystallize 10sn · +%25 Fire hasarı!",
      "stepBannerTitle": "Elder Minderel (Faz 2)",
      "startSec": 50.45,
      "endSec": 60.34,
      "fightTimeStartSec": 100,
      "fightTimeEndSec": 115,
      "bullets": [
        "Girişte ve her 45sn 10sn donar ve +%25 Fire hasarı alır.",
        "Fire büyüleriyle burst açın!"
      ],
      "transcript": "Ala’ro dolunca Minderel iner ve on saniye donar. Donukken yüzde yirmi beş fazla ateş hasarı alır; cooldown basın.",
      "captions": [
        {
          "startSec": 50.45,
          "endSec": 59.42,
          "text": "Ala’ro dolunca Minderel iner ve on saniye donar. Donukken yüzde yirmi beş fazla ateş hasarı alır; cooldown basın."
        }
      ],
      "castBar": {
        "spellName": "Crystallize (+%25 Fire!)",
        "durationSec": 10,
        "startU": 0.12,
        "endU": 0.8,
        "tone": "blue"
      },
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "aelandra": {
              "visible": false,
              "opacity": 0
            },
            "alaro": {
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
              "glowing": "blue"
            }
          },
          "zones": [
            {
              "id": "cr",
              "kind": "circle",
              "x": 50,
              "y": 48,
              "r": 8.5,
              "tone": "blue",
              "label": "+%25 Fire Burn!",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "moonfire",
      "index": 8,
      "title": "Moonfire, Cyclone & Faerie Fire",
      "shortSubtitle": "Yan adım at · Faerie Fire’da swap",
      "stepBannerTitle": "Moonfire, Cyclone & Faerie Fire",
      "startSec": 60.34,
      "endSec": 68.93,
      "fightTimeStartSec": 115,
      "fightTimeEndSec": 130,
      "bullets": [
        "7 hedef Moonfire iyileştirilir; Cyclone’dan yan adım (6sn stun).",
        "Her 25sn Faerie Fire zırh kırmasında tank swap!"
      ],
      "transcript": "Cyclone’dan yan adım atın ve her Faerie Fire’da tank değiştirin. Moonfire alan yedi oyuncuyu dolu tutun.",
      "captions": [
        {
          "startSec": 60.34,
          "endSec": 68.02,
          "text": "Cyclone’dan yan adım atın ve her Faerie Fire’da tank değiştirin. Moonfire alan yedi oyuncuyu dolu tutun."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 34,
          "text": "Cyclone Kaç · Faerie Fire Swap!",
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
      "id": "prismatic",
      "index": 9,
      "title": "Prismatic Affliction",
      "shortSubtitle": "Her 47sn · Enfeeble Curse’ü İLK sil (~3.7k)",
      "stepBannerTitle": "Prismatic Affliction",
      "startSec": 68.93,
      "endSec": 78.26,
      "fightTimeStartSec": 135,
      "fightTimeEndSec": 150,
      "bullets": [
        "Bloom (Poison), Enfeeble (Curse 10sn=~3.7k!), Wither (Slow).",
        "Birinci öncelik Enfeeble decurse!"
      ],
      "transcript": "Her kırk yedi saniyede üçlü debuff gelir. Önce on saniyede üç bin yedi yüz vuran Enfeeble lanetini silin.",
      "captions": [
        {
          "startSec": 68.93,
          "endSec": 77.35,
          "text": "Her kırk yedi saniyede üçlü debuff gelir. Önce on saniyede üç bin yedi yüz vuran Enfeeble lanetini silin."
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h3",
          "toActorId": "r3",
          "tone": "emerald",
          "startU": 0.25,
          "endU": 0.85,
          "label": "Enfeeble Curse İLK!"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r3": {
              "glowing": "crimson"
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 10,
      "title": "Savaş Özeti",
      "shortSubtitle": "Ala’ro · Talon · Claw kite · Crystallize",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 78.26,
      "endSec": 86.47,
      "fightTimeStartSec": 150,
      "fightTimeEndSec": 150,
      "bullets": [
        "Ala’ro’yu iyileştir; %50 Rage’de Huntress değiştir.",
        "Adalardaki Talonları kes; Claw’ı Hunter ile kite’la.",
        "Faz 2: Crystallize Fire burn, Faerie swap, Enfeeble ilk decurse."
      ],
      "transcript": "Özetle: Ala’ro’yu doldurun, Talonları kesin, Claw’ı kite’layın ve Faz ikide donuk Minderel’i yakıp Enfeeble lanetlerini hemen silin.",
      "captions": [
        {
          "startSec": 78.26,
          "endSec": 86.47,
          "text": "Özetle: Ala’ro’yu doldurun, Talonları kesin, Claw’ı kite’layın ve Faz ikide donuk Minderel’i yakıp Enfeeble lanetlerini hemen silin."
        }
      ],
      "summaryItems": [
        {
          "text": "Güneydeki Ala’ro’yu baştan %100’e iyileştir",
          "revealU": 0.06
        },
        {
          "text": "Huntress %50 Lunar Rage’de hedef değiştir",
          "revealU": 0.32
        },
        {
          "text": "KB/KD buz adalarındaki Talonları kes · Claw’ı Hunter kite’la",
          "revealU": 0.58
        },
        {
          "text": "Faz 2: Crystallize Fire burn · Faerie swap · Enfeeble ilk decurse",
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

export const HYJAL_STILLWIND_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-stillwind",
  "raidId": "hyjal",
  "bossName": "Tracker Stillwind",
  "biomeLabel": "3. Bölge (Southern Peaks) · 10. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-stillwind.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-stillwind-tr.mp3?v=3",
  "totalDurationSec": 91.22,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#stillwind",
  "tokenScale": 0.82,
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
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 49,
      "y": 35,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 46,
      "y": 47.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 49,
      "y": 47.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 52,
      "y": 47.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 46.5,
      "y": 50.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 49.5,
      "y": 50.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 52.5,
      "y": 50.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 50.8,
      "y": 54.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 52.8,
      "y": 57.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 55.2,
      "y": 54.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 57.2,
      "y": 57.2,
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
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Tracker Stillwind",
      "shortSubtitle": "46sn Fire ↔ Frost · ~4:30 Enrage",
      "stepBannerTitle": "Tracker Stillwind",
      "startSec": 0,
      "endSec": 9.1,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Uçurum tepesinde 46 saniyelik ateş ve buz yarıları.",
        "Multi-Shot, tuzaklar, kanamalar ve rüzgar."
      ],
      "transcript": "Tracker Stillwind uçurum kenarında geçen ve kırk altı saniyede bir ateşle buz değiştiren bir DPS yarışıdır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 8.18,
          "text": "Tracker Stillwind uçurum kenarında geçen ve kırk altı saniyede bir ateşle buz değiştiren bir DPS yarışıdır."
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
      "shortSubtitle": "Melee arkada · Ranged 12–18yd güneydoğu",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 9.1,
      "endSec": 17.9,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "2 tank bossu dışa çevirir; kimse öne geçmez.",
        "Healerlar ortada, ranged 12–18yd güneydoğuda."
      ],
      "transcript": "Melee bossun arkasında, healerlar ortada, ranged ise on iki ila on sekiz yard güneydoğuda konumlanır.",
      "captions": [
        {
          "startSec": 9.1,
          "endSec": 16.99,
          "text": "Melee bossun arkasında, healerlar ortada, ranged ise on iki ila on sekiz yard güneydoğuda konumlanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "gd",
              "kind": "circle",
              "x": 62,
              "y": 65,
              "r": 9,
              "tone": "blue",
              "dashed": true,
              "label": "12–18yd GD Spread",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "blade",
      "index": 3,
      "title": "Burning Blade",
      "shortSubtitle": "Fire yarısı · Tankın 5 yardına girme",
      "stepBannerTitle": "Burning Blade",
      "startSec": 17.9,
      "endSec": 25.56,
      "fightTimeStartSec": 5,
      "fightTimeEndSec": 14,
      "bullets": [
        "Tanka ve 5 yard çevresine ~3.000 vurur.",
        "Melee kesinlikle arkada kalır."
      ],
      "transcript": "Ateş yarısında Burning Blade tank çevresindeki beş yarda üç bin vurur; melee daima arkada durur.",
      "captions": [
        {
          "startSec": 17.9,
          "endSec": 24.65,
          "text": "Ateş yarısında Burning Blade tank çevresindeki beş yarda üç bin vurur; melee daima arkada durur."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "bb",
              "kind": "circle",
              "x": 41,
              "y": 36,
              "r": 5.5,
              "tone": "danger",
              "label": "5yd Burning Blade",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "barb",
      "index": 4,
      "title": "Serrated Barb",
      "shortSubtitle": "5 oyuncuya ağır kanama (15sn)",
      "stepBannerTitle": "Serrated Barb",
      "startSec": 25.56,
      "endSec": 33.17,
      "fightTimeStartSec": 16,
      "fightTimeEndSec": 26,
      "bullets": [
        "~2.100 ilk darbe + 15sn boyunca ~840/3sn.",
        "Healerlar kanayan oyuncuları dolu tutar."
      ],
      "transcript": "Serrated Barb beş oyuncuya on beş saniyelik ağır kanama bırakır; healerlar sürekli destekler.",
      "captions": [
        {
          "startSec": 25.56,
          "endSec": 32.26,
          "text": "Serrated Barb beş oyuncuya on beş saniyelik ağır kanama bırakır; healerlar sürekli destekler."
        }
      ],
      "popups": [
        {
          "x": 54,
          "y": 48,
          "text": "5 Kanama (~2.1k + 840/3sn)",
          "tone": "danger",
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
      "id": "multishot",
      "index": 5,
      "title": "Multi-Shot",
      "shortSubtitle": "0:11 & 0:32 · 4sn koni · Yana çık",
      "stepBannerTitle": "Multi-Shot",
      "startSec": 33.17,
      "endSec": 40.08,
      "fightTimeStartSec": 11,
      "fightTimeEndSec": 36,
      "bullets": [
        "Her Fire fazında 2 kez 4sn ~850/sn koni tarar.",
        "Koni başlarken hızla yana kayın."
      ],
      "transcript": "Her ateş fazında iki kez gelen Multi-Shot konisinden vakit kaybetmeden yana adım atın.",
      "captions": [
        {
          "startSec": 33.17,
          "endSec": 39.17,
          "text": "Her ateş fazında iki kez gelen Multi-Shot konisinden vakit kaybetmeden yana adım atın."
        }
      ],
      "castBar": {
        "spellName": "Multi-Shot (4sn Koni)",
        "durationSec": 4,
        "startU": 0.15,
        "endU": 0.72,
        "tone": "danger"
      },
      "arrows": [
        {
          "fromX": 62,
          "fromY": 65,
          "toX": 68,
          "toY": 56,
          "tone": "white",
          "dashed": true,
          "label": "Yana Kay!",
          "startU": 0.3,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "ms",
              "kind": "cone",
              "x": 46,
              "y": 42,
              "angleDeg": 42,
              "spreadDeg": 48,
              "length": 26,
              "tone": "danger",
              "label": "Multi-Shot",
              "startU": 0.15,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "frost",
      "index": 6,
      "title": "Frost Yarısı (0:46)",
      "shortSubtitle": "Pierce Armor veya 2x Chilling’de swap",
      "stepBannerTitle": "Frost Yarısı (0:46)",
      "startSec": 40.08,
      "endSec": 49.13,
      "fightTimeStartSec": 46,
      "fightTimeEndSec": 64,
      "bullets": [
        "Chilling Blade tankta birikir.",
        "Pierce Armor (~1:02 / +23sn) veya 2 stackte tank swap!"
      ],
      "transcript": "Kırk altıncı saniyede buz yarısı başlar. Pierce Armor geldiğinde veya iki stackte diğer tank tauntlar.",
      "captions": [
        {
          "startSec": 40.08,
          "endSec": 48.22,
          "text": "Kırk altıncı saniyede buz yarısı başlar. Pierce Armor geldiğinde veya iki stackte diğer tank tauntlar."
        }
      ],
      "arrows": [
        {
          "fromX": 49,
          "fromY": 35,
          "toX": 41,
          "toY": 36,
          "tone": "gold",
          "label": "Pierce / 2 Stack Swap",
          "startU": 0.25,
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
      "id": "trap",
      "index": 7,
      "title": "Freezing Arrow",
      "shortSubtitle": "0:55 · 3sn kurulma · Orta tuzağı bilinçli aç",
      "stepBannerTitle": "Freezing Arrow",
      "startSec": 49.13,
      "endSec": 59.5,
      "fightTimeStartSec": 55,
      "fightTimeEndSec": 68,
      "bullets": [
        "3sn içinde tuzaktan çıkın (yoksa 6sn donma).",
        "Atanan oyuncu orta tuzağı patlatıp güvenli buz yaması bırakır."
      ],
      "transcript": "Freezing Arrow üç saniye sonra donma tuzağına döner. Görevli oyuncu ortadaki tuzağı tetikleyip rüzgar için buz yaması hazırlar.",
      "captions": [
        {
          "startSec": 49.13,
          "endSec": 58.58,
          "text": "Freezing Arrow üç saniye sonra donma tuzağına döner. Görevli oyuncu ortadaki tuzağı tetikleyip rüzgar için buz yaması hazırlar."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "ft",
              "kind": "circle",
              "x": 51,
              "y": 50,
              "r": 7.5,
              "tone": "blue",
              "label": "Orta Frost Yaması Aç",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "wind",
      "index": 8,
      "title": "Howling Wind",
      "shortSubtitle": "1:00 & 1:29 · Rüzgara yürü + frost yama",
      "stepBannerTitle": "Howling Wind",
      "startSec": 59.5,
      "endSec": 68.59,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 78,
      "bullets": [
        "K/D/B yönünden hafif itişle başlar; +7sn sonra uçurumdan atar!",
        "Rüzgara doğru yürüyüp orta frost yamasında kalın."
      ],
      "transcript": "Bir sıfır ve bir yirmi dokuzdaki rüzgarda içeri doğru yürüyün ve ağır itiş gelmeden orta buz yamasının içinde sabit kalın.",
      "captions": [
        {
          "startSec": 59.5,
          "endSec": 67.68,
          "text": "Bir sıfır ve bir yirmi dokuzdaki rüzgarda içeri doğru yürüyün ve ağır itiş gelmeden orta buz yamasının içinde sabit kalın."
        }
      ],
      "arrows": [
        {
          "fromX": 54,
          "fromY": 56,
          "toX": 46,
          "toY": 38,
          "tone": "blue",
          "label": "Rüzgara Doğru Yürü!",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "ft2",
              "kind": "circle",
              "x": 51,
              "y": 50,
              "r": 8,
              "tone": "blue",
              "label": "Buz Yamasında Tutun",
              "startU": 0.15,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "fire-again",
      "index": 9,
      "title": "Ateşe Dönüş (1:32)",
      "shortSubtitle": "Geçişte tankı dolu tut!",
      "stepBannerTitle": "Ateşe Dönüş (1:32)",
      "startSec": 68.59,
      "endSec": 75.48,
      "fightTimeStartSec": 92,
      "fightTimeEndSec": 108,
      "bullets": [
        "Frost stackleri sürerken Burning Blade başlar; tank CD açın."
      ],
      "transcript": "Bir otuz ikide ateşe dönerken buz hasarı sürdüğü için tankı mutlaka dolu tutun.",
      "captions": [
        {
          "startSec": 68.59,
          "endSec": 74.57,
          "text": "Bir otuz ikide ateşe dönerken buz hasarı sürdüğü için tankı mutlaka dolu tutun."
        }
      ],
      "popups": [
        {
          "x": 41,
          "y": 28,
          "text": "1:32 Geçişte Tankı Full Tut!",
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
      "id": "enrage",
      "index": 10,
      "title": "Enrage (~4:30 Berserk)",
      "shortSubtitle": "%15 HP’de cooldownları aç, 4:30 öncesi kes",
      "stepBannerTitle": "Enrage (~4:30 Berserk)",
      "startSec": 75.48,
      "endSec": 83.38,
      "fightTimeStartSec": 250,
      "fightTimeEndSec": 270,
      "bullets": [
        "%15’te enrage olur; ~4:30’da raid düşer."
      ],
      "transcript": "Yüzde on beşte enrage başlar; tüm cooldownları açıp dört dakika otuz saniye dolmadan bossu bitirin.",
      "captions": [
        {
          "startSec": 75.48,
          "endSec": 82.46,
          "text": "Yüzde on beşte enrage başlar; tüm cooldownları açıp dört dakika otuz saniye dolmadan bossu bitirin."
        }
      ],
      "healthBars": [
        {
          "title": "Stillwind (~4:30 Berserk)",
          "startPct": 18,
          "endPct": 8,
          "thresholdPct": 15,
          "thresholdLabel": "%15: Enrage",
          "tone": "danger",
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
      "id": "summary",
      "index": 11,
      "title": "Savaş Özeti",
      "shortSubtitle": "Arkada kal · Multi-Shot · Buz yaması · 4:30",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 83.38,
      "endSec": 91.22,
      "fightTimeStartSec": 270,
      "fightTimeEndSec": 270,
      "bullets": [
        "Asla önüne geçme; kanamaları ve geçiş tankını iyileştir.",
        "Multi-Shot yan adım; Howling Wind’de orta frost yaması.",
        "Pierce Armor swap ve 4:30 öncesi kill!"
      ],
      "transcript": "Özetle: Arkada kalın, Multi-Shot’tan yana kaçın, rüzgarda orta buz yamasına girin ve dört otuz öncesi bossu indirin.",
      "captions": [
        {
          "startSec": 83.38,
          "endSec": 91.22,
          "text": "Özetle: Arkada kalın, Multi-Shot’tan yana kaçın, rüzgarda orta buz yamasına girin ve dört otuz öncesi bossu indirin."
        }
      ],
      "summaryItems": [
        {
          "text": "Önüne ve tankın 5 yardına geçme",
          "revealU": 0.06
        },
        {
          "text": "Multi-Shot konisinden yana kay · Kanamaları iyileştir",
          "revealU": 0.26
        },
        {
          "text": "Frost yarısında Pierce Armor / 2 stackte swap",
          "revealU": 0.45
        },
        {
          "text": "Howling Wind’de orta frost yamasında rüzgara yürü",
          "revealU": 0.65
        },
        {
          "text": "%15 enrage CD bas ve ~4:30 öncesi kes!",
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
