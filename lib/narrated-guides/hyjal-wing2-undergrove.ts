import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_GLOOMLURKER_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-gloomlurker",
  "raidId": "hyjal",
  "bossName": "Old Gloomlurker",
  "biomeLabel": "2. Bölge (The Undergrove) · 5. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-gloomlurker.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-gloomlurker-tr.mp3?v=3",
  "totalDurationSec": 68.35,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#gloomlurker",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "bog-giant",
      "label": "Gloomlurker",
      "x": 30,
      "y": 27,
      "facingDeg": 45,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 24,
      "y": 21,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 43,
      "y": 21,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 34,
      "y": 32.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 37,
      "y": 32.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 40,
      "y": 32.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 34.5,
      "y": 35.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 37.5,
      "y": 35.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 40.5,
      "y": 35.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 36.8,
      "y": 37.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 38.8,
      "y": 40.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 41.2,
      "y": 37.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 43.2,
      "y": 40.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 42,
      "y": 35,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 44,
      "y": 38,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 45,
      "y": 41,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 42,
      "y": 43,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 39,
      "y": 43,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 36,
      "y": 40,
      "visible": true
    },
    {
      "id": "fog",
      "role": "add",
      "label": "Foglurker",
      "x": 47,
      "y": 20,
      "visible": true,
      "scale": 0.62,
      "opacity": 1
    },
    {
      "id": "horror",
      "role": "add",
      "label": "Horror",
      "x": 67,
      "y": 60,
      "visible": false,
      "scale": 0.8,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Old Gloomlurker",
      "shortSubtitle": "Sis içi savaş · 2 tank · Enrage yok",
      "stepBannerTitle": "Old Gloomlurker",
      "startSec": 0,
      "endSec": 7.56,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Siste kaybolmamak için herkes tek karede toplanır.",
        "44sn arayla çıkan Horrorları hızla kesin."
      ],
      "transcript": "Old Gloomlurker yoğun sis içinde geçen iki tanklı ve enrage’siz bir karşılaşmadır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 6.65,
          "text": "Old Gloomlurker yoğun sis içinde geçen iki tanklı ve enrage’siz bir karşılaşmadır."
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
      "shortSubtitle": "MT sırtı KB duvara · Raid sıkı kare stack",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 7.56,
      "endSec": 16.82,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "MT sırtını KB dağ yamacına yaslar ve işaretlenir.",
        "Tüm raid hemen arkasında sıkı kare oluşturur."
      ],
      "transcript": "Ana tank sırtını kuzeybatı dağ yamacına yaslar; tüm raid sis içinde kaybolmamak için hemen arkasında sıkı toplanır.",
      "captions": [
        {
          "startSec": 7.56,
          "endSec": 15.91,
          "text": "Ana tank sırtını kuzeybatı dağ yamacına yaslar; tüm raid sis içinde kaybolmamak için hemen arkasında sıkı toplanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 42,
            "y": 38,
            "zoom": 1.18
          },
          "zones": [
            {
              "id": "st",
              "kind": "circle",
              "x": 40,
              "y": 39,
              "r": 8.5,
              "tone": "emerald",
              "dashed": true,
              "label": "Siste Sıkı Kare",
              "startU": 0.15,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "foglurker",
      "index": 3,
      "title": "The Foglurker",
      "shortSubtitle": "OT tüm savaş tutar · DPS vurmaz",
      "stepBannerTitle": "The Foglurker",
      "startSec": 16.82,
      "endSec": 24.14,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 18,
      "bullets": [
        "Foglurker’ı off-tank taşır ve sis içinde Horror arar.",
        "DPS asla Foglurker’a vurmaz."
      ],
      "transcript": "Off-tank Foglurker’ı savaş boyu tutar; DPS ona vurmadan boss ve Horrorlara odaklanır.",
      "captions": [
        {
          "startSec": 16.82,
          "endSec": 23.23,
          "text": "Off-tank Foglurker’ı savaş boyu tutar; DPS ona vurmadan boss ve Horrorlara odaklanır."
        }
      ],
      "popups": [
        {
          "x": 48,
          "y": 15,
          "text": "OT Tutar · DPS Vurmaz!",
          "tone": "blue",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "ot1": {
              "glowing": "blue"
            }
          }
        }
      ]
    },
    {
      "id": "wail",
      "index": 4,
      "title": "Gruesome Wail",
      "shortSubtitle": "0:18 & 18sn · 30yd ~1.000 AoE",
      "stepBannerTitle": "Gruesome Wail",
      "startSec": 24.14,
      "endSec": 31.58,
      "fightTimeStartSec": 18,
      "fightTimeEndSec": 28,
      "bullets": [
        "Kaçılmaz grup çığlığı; stack içinde hızlıca iyileştirin."
      ],
      "transcript": "Her on sekiz saniyede Gruesome Wail otuz yard içine bin vurur; toplu halde hızlıca iyileştirin.",
      "captions": [
        {
          "startSec": 24.14,
          "endSec": 30.67,
          "text": "Her on sekiz saniyede Gruesome Wail otuz yard içine bin vurur; toplu halde hızlıca iyileştirin."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "gw",
              "kind": "ring",
              "x": 30,
              "y": 27,
              "r": 22,
              "tone": "danger",
              "label": "30yd Çığlık (~1.000)",
              "startU": 0.18,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "beseech",
      "index": 5,
      "title": "Beseech the Mists",
      "shortSubtitle": "0:33 · 1:17 · 2:01 · 2:44 · Horror avı",
      "stepBannerTitle": "Beseech the Mists",
      "startSec": 31.58,
      "endSec": 42.19,
      "fightTimeStartSec": 33,
      "fightTimeEndSec": 54,
      "bullets": [
        "OT sis içinde çıkan Horror’ı bulup işaretler.",
        "2 healer MT ile kalır; diğerleri koşup Horror’ı keser."
      ],
      "transcript": "Kırk dört saniyede bir rastgele noktada Mist-Forgotten Horror doğar. İki healer tankta kalırken geri kalan raid koşup onu hemen keser.",
      "captions": [
        {
          "startSec": 31.58,
          "endSec": 41.28,
          "text": "Kırk dört saniyede bir rastgele noktada Mist-Forgotten Horror doğar. İki healer tankta kalırken geri kalan raid koşup onu hemen keser."
        }
      ],
      "arrows": [
        {
          "fromX": 42,
          "fromY": 40,
          "toX": 65,
          "toY": 58,
          "tone": "gold",
          "dashed": true,
          "label": "2 Heal Kalır · Raid Koşar!",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 52,
            "y": 48,
            "zoom": 1.08
          },
          "actors": {
            "horror": {
              "visible": true,
              "opacity": 1,
              "glowing": "crimson"
            }
          }
        }
      ]
    },
    {
      "id": "renewing",
      "index": 6,
      "title": "Renewing Fog",
      "shortSubtitle": "30yd içinde +5.600/sn Horror heal!",
      "stepBannerTitle": "Renewing Fog",
      "startSec": 42.19,
      "endSec": 51.19,
      "fightTimeStartSec": 54,
      "fightTimeEndSec": 65,
      "bullets": [
        "Horror bossa 30yd yakınsa hızla iyileşir.",
        "MT bossu hemen 30 yard uzağa çeker."
      ],
      "transcript": "Horror bossun otuz yard yakınındaysa saniyede beş bin altı yüz iyileşir; böyle olursa tank bossu otuz yard uzağa taşır.",
      "captions": [
        {
          "startSec": 42.19,
          "endSec": 50.28,
          "text": "Horror bossun otuz yard yakınındaysa saniyede beş bin altı yüz iyileşir; böyle olursa tank bossu otuz yard uzağa taşır."
        }
      ],
      "arrows": [
        {
          "fromX": 30,
          "fromY": 27,
          "toX": 19,
          "toY": 24,
          "tone": "gold",
          "label": "30yd Uzağa Çek!",
          "startU": 0.35,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "rf",
              "kind": "circle",
              "x": 30,
              "y": 27,
              "r": 21,
              "tone": "emerald",
              "dashed": true,
              "label": "<30yd: +5.600/sn Heal!",
              "startU": 0.12,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "blow",
      "index": 7,
      "title": "Mournful Blow",
      "shortSubtitle": "0:35 & 35sn · Threat sıfırlamaz!",
      "stepBannerTitle": "Mournful Blow",
      "startSec": 51.19,
      "endSec": 60.22,
      "fightTimeStartSec": 35,
      "fightTimeEndSec": 46,
      "bullets": [
        "40yd geri iter ama threat sıfırlamaz.",
        "Dağ duvarı itmeyi kestiği için taunt bile gerekmez."
      ],
      "transcript": "Mournful Blow tankı geri iter ancak threat sıfırlamaz; sırtınız duvardayken yerinizde sabit kalırsınız.",
      "captions": [
        {
          "startSec": 51.19,
          "endSec": 59.3,
          "text": "Mournful Blow tankı geri iter ancak threat sıfırlamaz; sırtınız duvardayken yerinizde sabit kalırsınız."
        }
      ],
      "popups": [
        {
          "x": 26,
          "y": 13,
          "text": "Duvar Tuttu · Threat Sıfırlamaz!",
          "tone": "emerald",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 32,
            "y": 26,
            "zoom": 1.3
          },
          "actors": {
            "mt1": {
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 8,
      "title": "Savaş Özeti",
      "shortSubtitle": "Duvar stack · Foglurker dokunma · Horror kes",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 60.22,
      "endSec": 68.35,
      "fightTimeStartSec": 65,
      "fightTimeEndSec": 65,
      "bullets": [
        "MT sırtı KB duvarda; raid arka karede sıkı toplan.",
        "OT Foglurker’ı tutar ve Horror işaretler; 2 heal MT’de kalır.",
        "Horror <30yd ise bossu çek."
      ],
      "transcript": "Özetle: Duvar önünde sıkı toplanın, Foglurker’a vurmayın, iki healer tankta kalırken Horrorları otuz yard dışında hızla kesin.",
      "captions": [
        {
          "startSec": 60.22,
          "endSec": 68.35,
          "text": "Özetle: Duvar önünde sıkı toplanın, Foglurker’a vurmayın, iki healer tankta kalırken Horrorları otuz yard dışında hızla kesin."
        }
      ],
      "summaryItems": [
        {
          "text": "MT sırtı KB dağ duvarına; Mournful Blow threat sıfırlamaz",
          "revealU": 0.06
        },
        {
          "text": "Siste kaybolmamak için herkes sıkı karede toplanır",
          "revealU": 0.32
        },
        {
          "text": "OT Foglurker’ı tutar (DPS vurmaz) & Horror işaretler",
          "revealU": 0.58
        },
        {
          "text": "2 healer MT’de kalır; Horror >30yd dışında kesilir",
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

export const HYJAL_KATHRIS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-kathris",
  "raidId": "hyjal",
  "bossName": "Kathris the Haunted",
  "biomeLabel": "2. Bölge (The Undergrove) · 7. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-kathris.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-kathris-tr.mp3?v=3",
  "totalDurationSec": 88.03,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#haunted",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "banshee",
      "label": "Kathris (%40)",
      "x": 50,
      "y": 50,
      "facingDeg": -90,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 57,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 47,
      "y": 39.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 39.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 53,
      "y": 39.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 47.5,
      "y": 42.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 50.5,
      "y": 42.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 53.5,
      "y": 42.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 46.8,
      "y": 27.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 48.8,
      "y": 30.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 51.2,
      "y": 27.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 53.2,
      "y": 30.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 39,
      "y": 26,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 44,
      "y": 24,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 48,
      "y": 23,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 52,
      "y": 23,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 56,
      "y": 24,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 61,
      "y": 26,
      "visible": true
    },
    {
      "id": "soul1",
      "role": "add",
      "label": "Soul",
      "x": 68,
      "y": 17,
      "visible": false,
      "scale": 0.56,
      "opacity": 0
    },
    {
      "id": "soul2",
      "role": "add",
      "label": "Soul",
      "x": 50,
      "y": 15,
      "visible": false,
      "scale": 0.56,
      "opacity": 0
    },
    {
      "id": "soul3",
      "role": "add",
      "label": "Soul",
      "x": 32,
      "y": 17,
      "visible": false,
      "scale": 0.56,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Kathris the Haunted",
      "shortSubtitle": "%40 başlangıç · Tek tank merkezde",
      "stepBannerTitle": "Kathris the Haunted",
      "startSec": 0,
      "endSec": 7.32,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Doğrudan %40 canla başlar; tek tank ortada sabit tutar.",
        "Shriek kick, Curse decurse ve %30/%20/%10 ruh dalgaları."
      ],
      "transcript": "Kathris the Haunted doğrudan yüzde kırk canla başlar ve savaş boyu tek tankla merkezde tutulur.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 6.41,
          "text": "Kathris the Haunted doğrudan yüzde kırk canla başlar ve savaş boyu tek tankla merkezde tutulur."
        }
      ],
      "healthBars": [
        {
          "title": "Kathris (%40 Başlar)",
          "startPct": 40,
          "endPct": 38,
          "tone": "blue",
          "startU": 0.1,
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
          }
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Pozisyonlar",
      "shortSubtitle": "Melee maks menzil · Ranged kuzey kemerde",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 7.32,
      "endSec": 16.37,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "1 tank merkezde, melee maks menzilde (iç fear dışı).",
        "Ranged ve healerlar kuzeyde kemere doğru durur."
      ],
      "transcript": "Melee korku halkasının dışında, maksimum menzilden vurur. Ranged ve healerlar kuzey kemere doğru konumlanır.",
      "captions": [
        {
          "startSec": 7.32,
          "endSec": 15.46,
          "text": "Melee korku halkasının dışında, maksimum menzilden vurur. Ranged ve healerlar kuzey kemere doğru konumlanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 42,
            "zoom": 1.15
          },
          "zones": [
            {
              "id": "na",
              "kind": "circle",
              "x": 50,
              "y": 26,
              "r": 12,
              "tone": "blue",
              "dashed": true,
              "label": "Kuzey Kemer",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "bolt",
      "index": 3,
      "title": "Shrouding Bolt",
      "shortSubtitle": "0:06 & >=23sn · 15sn sürer, swap gerekmez",
      "stepBannerTitle": "Shrouding Bolt",
      "startSec": 16.37,
      "endSec": 26.16,
      "fightTimeStartSec": 6,
      "fightTimeEndSec": 15,
      "bullets": [
        "15sn 2x debuff sonraki Bolt öncesi düşer; tek tank yeter."
      ],
      "transcript": "Shrouding Bolt debuffı on beş saniyede bittiği ve sonraki vuruş yirmi üç saniye sonra geldiği için tek tank yeterlidir.",
      "captions": [
        {
          "startSec": 16.37,
          "endSec": 25.25,
          "text": "Shrouding Bolt debuffı on beş saniyede bittiği ve sonraki vuruş yirmi üç saniye sonra geldiği için tek tank yeterlidir."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 63,
          "text": "15sn Biter / >=23sn CD → Tek Tank Yeter!",
          "tone": "emerald",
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
      "id": "shriek",
      "index": 4,
      "title": "Shriek Interrupt",
      "shortSubtitle": "0:07 & ~20sn · 2 kick ekibi · 2sn cast",
      "stepBannerTitle": "Shriek Interrupt",
      "startSec": 26.16,
      "endSec": 34.54,
      "fightTimeStartSec": 7,
      "fightTimeEndSec": 18,
      "bullets": [
        "Kaçarsa ~3.000 + 6sn kilitlenme.",
        "İki dönüşümlü kick ekibiyle tamamını kesin."
      ],
      "transcript": "Her yirmi saniyede gelen iki saniyelik Shriek mutlaka iki dönüşümlü interrupt ekibiyle kesilmelidir.",
      "captions": [
        {
          "startSec": 26.16,
          "endSec": 33.62,
          "text": "Her yirmi saniyede gelen iki saniyelik Shriek mutlaka iki dönüşümlü interrupt ekibiyle kesilmelidir."
        }
      ],
      "castBar": {
        "spellName": "Shriek (2sn — KICK!)",
        "durationSec": 2,
        "startU": 0.12,
        "endU": 0.55,
        "tone": "danger"
      },
      "dispelBeams": [
        {
          "fromActorId": "m2",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.45,
          "endU": 0.85,
          "label": "Kick Ekip 1/2"
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "haunt",
      "index": 5,
      "title": "Haunt",
      "shortSubtitle": "~0:22 & Tether sonrası · ~600/sn (5sn)",
      "stepBannerTitle": "Haunt",
      "startSec": 34.54,
      "endSec": 42.5,
      "fightTimeStartSec": 22,
      "fightTimeEndSec": 30,
      "bullets": [
        "Dakikada bir ve her Tether sonrası ağır raid DoT.",
        "Healer cooldownları sırayla açılır."
      ],
      "transcript": "Haunt beş saniye boyunca yüksek grup hasarı vurur; özellikle ruh dalgaları sonrası healer cooldownı açın.",
      "captions": [
        {
          "startSec": 34.54,
          "endSec": 41.59,
          "text": "Haunt beş saniye boyunca yüksek grup hasarı vurur; özellikle ruh dalgaları sonrası healer cooldownı açın."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 20,
          "text": "Haunt (~600/sn 5sn) → Heal CD!",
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
            }
          }
        }
      ]
    },
    {
      "id": "curse",
      "index": 6,
      "title": "Tortured Mind",
      "shortSubtitle": "~0:16 & 1dk · 5 Curse = 12sn MC",
      "stepBannerTitle": "Tortured Mind",
      "startSec": 42.5,
      "endSec": 50.83,
      "fightTimeStartSec": 16,
      "fightTimeEndSec": 26,
      "bullets": [
        "Temizlenmezse 12 saniyelik Cause Insanity MC!",
        "Mage ve Druidler anında decurse eder."
      ],
      "transcript": "Beş oyuncuya düşen Tortured Mind temizlenmezse on iki saniye zihin kontrolü yapar; derhal decurse edin.",
      "captions": [
        {
          "startSec": 42.5,
          "endSec": 49.92,
          "text": "Beş oyuncuya düşen Tortured Mind temizlenmezse on iki saniye zihin kontrolü yapar; derhal decurse edin."
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "r2",
          "toActorId": "r5",
          "tone": "emerald",
          "startU": 0.35,
          "endU": 0.82,
          "label": "ANINDA Decurse!"
        }
      ],
      "popups": [
        {
          "x": 58,
          "y": 18,
          "text": "12sn Cause Insanity MC Önle!",
          "tone": "danger",
          "startU": 0.15,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r5": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "r5": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "tether",
      "index": 7,
      "title": "Soul Tether (%30 · %20 · %10)",
      "shortSubtitle": "Taş halka dışı: %30 Sağ · %20 Orta · %10 Sol",
      "stepBannerTitle": "Soul Tether (%30 · %20 · %10)",
      "startSec": 50.83,
      "endSec": 60.98,
      "fightTimeStartSec": 40,
      "fightTimeEndSec": 60,
      "bullets": [
        "%30 (5 hedef · Sağ) · %20 (8 · Orta) · %10 (10 · Sol).",
        "Ruhu kopanlar arka taş halkanın dışına yan yana koşar."
      ],
      "transcript": "Yüzde otuz, yirmi ve onda ruhu kopan oyuncular arka taş halkanın dışına yan yana koşar: otuzda sağa, yirmide ortaya, onda sola.",
      "captions": [
        {
          "startSec": 50.83,
          "endSec": 60.07,
          "text": "Yüzde otuz, yirmi ve onda ruhu kopan oyuncular arka taş halkanın dışına yan yana koşar: otuzda sağa, yirmide ortaya, onda sola."
        }
      ],
      "arrows": [
        {
          "fromX": 55,
          "fromY": 42,
          "toX": 68,
          "toY": 17,
          "tone": "gold",
          "dashed": true,
          "label": "%30 Sağ",
          "startU": 0.2,
          "endU": 0.92
        },
        {
          "fromX": 50,
          "fromY": 40,
          "toX": 50,
          "toY": 15,
          "tone": "blue",
          "dashed": true,
          "label": "%20 Orta",
          "startU": 0.2,
          "endU": 0.92
        },
        {
          "fromX": 45,
          "fromY": 42,
          "toX": 32,
          "toY": 17,
          "tone": "emerald",
          "dashed": true,
          "label": "%10 Sol",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 38,
            "zoom": 1.05
          },
          "zones": [
            {
              "id": "fr",
              "kind": "circle",
              "x": 50,
              "y": 50,
              "r": 9,
              "tone": "danger",
              "dashed": true,
              "label": "İç Fear Halkası",
              "startU": 0.15,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "souls",
      "index": 8,
      "title": "Fragmented Souls",
      "shortSubtitle": "Slow/root işlemez · 30sn süre sınırı",
      "stepBannerTitle": "Fragmented Souls",
      "startSec": 60.98,
      "endSec": 69.26,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 72,
      "bullets": [
        "Ruhlar Kathris’e ulaşırsa veya 30sn’de ölmezse wipe!"
      ],
      "transcript": "Yavaşlatma ve root ruhlara işlemez; biri bossa değerse ya da otuz saniye dolarsa wipe yenir.",
      "captions": [
        {
          "startSec": 60.98,
          "endSec": 68.35,
          "text": "Yavaşlatma ve root ruhlara işlemez; biri bossa değerse ya da otuz saniye dolarsa wipe yenir."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 28,
          "text": "Slow İşlemez · 30sn Sınırı = Wipe!",
          "tone": "danger",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "soul1": {
              "visible": true,
              "opacity": 1
            },
            "soul2": {
              "visible": true,
              "opacity": 1
            },
            "soul3": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "holywrath",
      "index": 9,
      "title": "Holy Wrath & Stun",
      "shortSubtitle": "Paladin stun zinciri ile ruhları kilitle",
      "stepBannerTitle": "Holy Wrath & Stun",
      "startSec": 69.26,
      "endSec": 77.9,
      "fightTimeStartSec": 72,
      "fightTimeEndSec": 84,
      "bullets": [
        "Öndeki ruhları tekil stunlayın, Paladinler Holy Wrath zinciri kursun."
      ],
      "transcript": "Paladinler Holy Wrath zinciriyle ruhları kilitlerken tüm DPS otuz saniye dolmadan ruhları temizler.",
      "captions": [
        {
          "startSec": 69.26,
          "endSec": 76.99,
          "text": "Paladinler Holy Wrath zinciriyle ruhları kilitlerken tüm DPS otuz saniye dolmadan ruhları temizler."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 34,
          "text": "Paladin Holy Wrath STUN Zinciri!",
          "tone": "gold",
          "startU": 0.18,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "hw",
              "kind": "ring",
              "x": 50,
              "y": 30,
              "r": 12,
              "tone": "gold",
              "label": "Stunlock & Kes!",
              "startU": 0.18,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": 10,
      "title": "Savaş Özeti",
      "shortSubtitle": "Tek tank · Kick · Decurse · Sağ/Orta/Sol",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 77.9,
      "endSec": 88.03,
      "fightTimeStartSec": 84,
      "fightTimeEndSec": 84,
      "bullets": [
        "1 tank ortada; Shriek 2 kick ekibiyle kes.",
        "Tortured Mind anında decurse; Haunt için Heal CD.",
        "Tether: %30 Sağ · %20 Orta · %10 Sol + Holy Wrath."
      ],
      "transcript": "Özetle: Tek tankla ortada tutun, Shriek’i kesin, lanetleri silin ve yüzde otuz sağ, yirmi orta, on sol şeklinde ruhları Holy Wrath ile kilitleyip yok edin.",
      "captions": [
        {
          "startSec": 77.9,
          "endSec": 88.03,
          "text": "Özetle: Tek tankla ortada tutun, Shriek’i kesin, lanetleri silin ve yüzde otuz sağ, yirmi orta, on sol şeklinde ruhları Holy Wrath ile kilitleyip yok edin."
        }
      ],
      "summaryItems": [
        {
          "text": "Tek tank ortada sabit (%40 HP başlar)",
          "revealU": 0.06
        },
        {
          "text": "Shriek 2 kick ekibiyle kes · Tortured Mind anında decurse",
          "revealU": 0.26
        },
        {
          "text": "Haunt (ve Tether sonrası) için Heal CD",
          "revealU": 0.45
        },
        {
          "text": "Tether: %30 Sağ · %20 Orta · %10 Sol taş halka arkası",
          "revealU": 0.65
        },
        {
          "text": "Slow işlemez: Paladin Holy Wrath & stunla ruhları kes",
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
