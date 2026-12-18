import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_GHARALIS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-gharalis",
  "raidId": "hyjal",
  "bossName": "Gharalis the Abyssal",
  "biomeLabel": "2. Bölge (The Undergrove) · 6. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-gharalis.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-gharalis-tr.mp3?v=3",
  "totalDurationSec": 253.44,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#gharalis",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "sea-serpent",
      "label": "Gharalis",
      "x": 50,
      "y": 50,
      "facingDeg": 180,
      "scale": 0.95,
      "visible": true
    },
    {
      "id": "kathris",
      "role": "add",
      "bossVariant": "banshee",
      "label": "Kathris",
      "x": 53,
      "y": 50,
      "scale": 0.9,
      "visible": true,
      "opacity": 0.9
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 33.5,
      "y": 38.5,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 36.2,
      "y": 39.2,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 31.2,
      "y": 51,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 33,
      "y": 52.5,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 35,
      "y": 52.8,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 36.8,
      "y": 51.6,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 31.6,
      "y": 55.2,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 33.4,
      "y": 56.6,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m7",
      "role": "melee",
      "x": 35.2,
      "y": 56.8,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "m8",
      "role": "melee",
      "x": 37,
      "y": 55.4,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 40.8,
      "y": 42.2,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 41.2,
      "y": 48.8,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 41.6,
      "y": 55.4,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 43.8,
      "y": 58.6,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 43.2,
      "y": 41.2,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 44.2,
      "y": 45.8,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 44.6,
      "y": 51.2,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 45.6,
      "y": 54.6,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 46.8,
      "y": 43.6,
      "visible": false,
      "opacity": 0
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 47.4,
      "y": 48.8,
      "visible": false,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Gharalis the Abyssal",
      "shortSubtitle": "Önce beden, sonra hayalet",
      "stepBannerTitle": "Gharalis the Abyssal",
      "startSec": 0,
      "endSec": 16.7,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 0,
      "bullets": [
        "İçinde Kathris hayaletini taşıyan boğulmuş canavar.",
        "Önce beden, sonra hayalet, gerekirse tekrar beden ve hayalet.",
        "Kathris %40 cana indiğinde karşılaşma kazanılır."
      ],
      "transcript": "Gharalis the Abyssal, içinde Kathris adlı hayaleti taşıyan boğulmuş bir su canavarıdır. Önce canavarın bedenini düşürürsünüz, ardından çıkan hayaleti yakarsınız: Kathris yüzde kırk cana indiğinde savaş sona erer.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 6.74,
          "text": "Gharalis the Abyssal, içinde Kathris adlı hayaleti taşıyan boğulmuş bir su canavarıdır."
        },
        {
          "startSec": 7.2,
          "endSec": 15.6,
          "text": "Önce canavarın bedenini düşürürsünüz, ardından çıkan hayaleti yakarsınız: Kathris yüzde kırk cana indiğinde savaş sona erer."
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
              "y": 50,
              "facingDeg": 180,
              "scale": 0.95,
              "opacity": 1
            },
            "kathris": {
              "visible": true,
              "x": 53,
              "y": 49,
              "opacity": 0.92,
              "scale": 0.9
            }
          }
        },
        {
          "u": 0.72,
          "camera": {
            "x": 48,
            "y": 50,
            "zoom": 1.06
          },
          "actors": {
            "kathris": {
              "visible": false,
              "opacity": 0
            },
            "boss": {
              "scale": 1.02
            }
          }
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Pozisyonlar",
      "shortSubtitle": "İki tank su kıyısında, melee arkada, ranged iç tarafta",
      "stepBannerTitle": "Pozisyonlar · İki Tank Su Kıyısında",
      "startSec": 16.7,
      "endSec": 47.74,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 9,
      "bullets": [
        "İki tank dönüşümlü olarak bossu su kıyısında tutar.",
        "Bossu ortaya çekmeyin; yüzünü kıyı boyunca dışa paralel çevirin.",
        "Melee arkasında, suya yakın ve eşit aralıkla yayılır; böylece Miasma hızlıca yıkanır.",
        "Ranged ve healerlar kara tarafındaki yan kanadında yayılır."
      ],
      "transcript": "Bu karşılaşmada iki tank bossu dönüşümlü olarak tutar. Gharalis’i adanın ortasında değil, doğrudan su kıyısında ve yüzü kıyıya paralel olacak şekilde tanklayın ki hareket ettirildiğinde asla raide dönmesin. Melee oyuncular bosun arkasında, suya yakın ve eşit aralıklarla yayılır; böylece Reeking Miasma çok hızlı yıkanır. Ranged DPS ve healerlar ise bosun kara tarafındaki kanadı boyunca aralı şekilde dizilir.",
      "captions": [
        {
          "startSec": 16.7,
          "endSec": 20.9,
          "text": "Bu karşılaşmada iki tank bossu dönüşümlü olarak tutar."
        },
        {
          "startSec": 21.36,
          "endSec": 30.84,
          "text": "Gharalis’i adanın ortasında değil, doğrudan su kıyısında ve yüzü kıyıya paralel olacak şekilde tanklayın ki hareket ettirildiğinde asla raide dönmesin."
        },
        {
          "startSec": 31.3,
          "endSec": 39.26,
          "text": "Melee oyuncular bosun arkasında, suya yakın ve eşit aralıklarla yayılır; böylece Reeking Miasma çok hızlı yıkanır."
        },
        {
          "startSec": 39.72,
          "endSec": 46.63,
          "text": "Ranged DPS ve healerlar ise bosun kara tarafındaki kanadı boyunca aralı şekilde dizilir."
        }
      ],
      "arrows": [
        {
          "fromX": 31.8,
          "fromY": 54,
          "toX": 28,
          "toY": 54,
          "tone": "blue",
          "dashed": true,
          "strokeWidth": 0.55,
          "label": "Suya yakın",
          "startU": 0.48,
          "endU": 0.85
        },
        {
          "fromX": 31.5,
          "fromY": 51.2,
          "toX": 27.8,
          "toY": 51.2,
          "tone": "blue",
          "dashed": true,
          "strokeWidth": 0.5,
          "startU": 0.48,
          "endU": 0.85
        }
      ],
      "popups": [
        {
          "x": 45.5,
          "y": 37.5,
          "text": "Ranged & Heal iç kanatta yayılır",
          "tone": "blue",
          "startU": 0.65,
          "endU": 0.96
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 41.5,
            "y": 49.5,
            "zoom": 1.32
          },
          "actors": {
            "boss": {
              "x": 33.5,
              "y": 47,
              "facingDeg": -82,
              "scale": 0.92
            },
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 34.5,
              "y": 52
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 35.5,
              "y": 52.5
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 36.5,
              "y": 52.5
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 37.5,
              "y": 52
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 34.5,
              "y": 54
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 35.5,
              "y": 54.5
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 36.5,
              "y": 54.5
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37.5,
              "y": 54
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 42,
              "y": 43
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 43.5,
              "y": 43
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 42,
              "y": 45.5
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.5,
              "y": 45.5
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 45,
              "y": 42.5
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 46.5,
              "y": 42.5
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 45,
              "y": 45
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 46.5,
              "y": 45
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 45,
              "y": 47.5
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 46.5,
              "y": 47.5
            }
          }
        },
        {
          "u": 0.45,
          "camera": {
            "x": 41.5,
            "y": 49.5,
            "zoom": 1.32
          },
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            }
          }
        },
        {
          "u": 0.92,
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            }
          }
        }
      ]
    },
    {
      "id": "rotting-spit",
      "index": 3,
      "title": "Rotting Spit",
      "shortSubtitle": "0:11 & her ~18sn · Herkes yayılır, asitten hemen çık",
      "stepBannerTitle": "Rotting Spit · 0:11, ardından ~18sn",
      "startSec": 47.74,
      "endSec": 73.22,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 18,
      "bullets": [
        "Bir gruba vurur ve yerde mor asit havuzu bırakır.",
        "Herkes yayılı durur: yalnızca tek kişi yakalanır ve anında dışarı adım atar.",
        "Çevresinde asit birikirse bossu su kıyısı boyunca ileri kaydırın."
      ],
      "transcript": "On birinci saniyede ve sonrasında yaklaşık her on sekiz saniyede bir Rotting Spit bir noktaya vurup yerde asit havuzu bırakır. Tüm ekip yayılı kaldığı için asit yalnızca tek bir oyuncuyu yakalar ve o oyuncu vakit kaybetmeden havuzdan dışarı adım atar. Eğer bosun çevresinde çok fazla asit birikirse, tank ekiple birlikte bossu su kıyısı boyunca ileri kaydırır.",
      "captions": [
        {
          "startSec": 47.74,
          "endSec": 55.75,
          "text": "On birinci saniyede ve sonrasında yaklaşık her on sekiz saniyede bir Rotting Spit bir noktaya vurup yerde asit havuzu bırakır."
        },
        {
          "startSec": 56.21,
          "endSec": 64.32,
          "text": "Tüm ekip yayılı kaldığı için asit yalnızca tek bir oyuncuyu yakalar ve o oyuncu vakit kaybetmeden havuzdan dışarı adım atar."
        },
        {
          "startSec": 64.78,
          "endSec": 72.12,
          "text": "Eğer bosun çevresinde çok fazla asit birikirse, tank ekiple birlikte bossu su kıyısı boyunca ileri kaydırır."
        }
      ],
      "castBar": {
        "spellName": "Rotting Spit",
        "durationSec": 0.5,
        "startU": 0.04,
        "endU": 0.18,
        "tone": "purple"
      },
      "arrows": [
        {
          "fromX": 44.6,
          "fromY": 51.2,
          "toX": 48.8,
          "toY": 51.6,
          "tone": "white",
          "dashed": true,
          "strokeWidth": 0.55,
          "label": "Hemen dışarı çık",
          "startU": 0.28,
          "endU": 0.6
        },
        {
          "fromX": 33.5,
          "fromY": 45.5,
          "toX": 34.8,
          "toY": 36.5,
          "tone": "gold",
          "dashed": true,
          "strokeWidth": 0.62,
          "label": "Kıyı boyunca ileri kay",
          "startU": 0.64,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 41.5,
            "y": 49.5,
            "zoom": 1.32
          },
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "boss": {
              "x": 33.5,
              "y": 47,
              "facingDeg": -82
            }
          },
          "zones": [
            {
              "id": "spit-target",
              "kind": "circle",
              "x": 44.6,
              "y": 51.2,
              "r": 3.4,
              "tone": "purple",
              "dashed": true,
              "opacity": 0.9,
              "startU": 0.1,
              "endU": 0.24
            },
            {
              "id": "acid-1",
              "kind": "circle",
              "x": 44.6,
              "y": 51.2,
              "r": 3.2,
              "tone": "purple",
              "opacity": 0.9,
              "fillOpacity": 0.65,
              "label": "Asit Havuzu",
              "startU": 0.22,
              "endU": 0.72
            },
            {
              "id": "acid-old-1",
              "kind": "circle",
              "x": 33.2,
              "y": 54,
              "r": 2.6,
              "tone": "purple",
              "opacity": 0.55,
              "fillOpacity": 0.5,
              "startU": 0.62,
              "endU": 0.96
            },
            {
              "id": "acid-old-2",
              "kind": "circle",
              "x": 35.8,
              "y": 51.5,
              "r": 2.5,
              "tone": "purple",
              "opacity": 0.55,
              "fillOpacity": 0.5,
              "startU": 0.62,
              "endU": 0.96
            },
            {
              "id": "acid-old-3",
              "kind": "circle",
              "x": 31.8,
              "y": 49.5,
              "r": 2.5,
              "tone": "purple",
              "opacity": 0.55,
              "fillOpacity": 0.5,
              "label": "Asit birikirse",
              "startU": 0.65,
              "endU": 0.96
            }
          ]
        },
        {
          "u": 0.36,
          "actors": {
            "r3": {
              "x": 48.8,
              "y": 51.6,
              "glowing": null
            }
          }
        },
        {
          "u": 0.88,
          "actors": {
            "boss": {
              "x": 35.2,
              "y": 38.5,
              "facingDeg": -68
            },
            "mt1": {
              "x": 36.2,
              "y": 30.8
            },
            "ot1": {
              "x": 38.8,
              "y": 32
            },
            "m1": {
              "x": 32.4,
              "y": 43.2
            },
            "m2": {
              "x": 34,
              "y": 44.6
            },
            "m3": {
              "x": 35.8,
              "y": 44.8
            },
            "m4": {
              "x": 37.6,
              "y": 43.8
            },
            "m5": {
              "x": 32.8,
              "y": 47
            },
            "m6": {
              "x": 34.5,
              "y": 48.2
            },
            "m7": {
              "x": 36.2,
              "y": 48.2
            },
            "m8": {
              "x": 38,
              "y": 47.2
            },
            "h1": {
              "x": 42,
              "y": 35
            },
            "h2": {
              "x": 42.5,
              "y": 41
            },
            "h3": {
              "x": 42.8,
              "y": 47.2
            },
            "h4": {
              "x": 44.6,
              "y": 50.2
            },
            "r1": {
              "x": 44.5,
              "y": 34
            },
            "r2": {
              "x": 45.5,
              "y": 38.4
            },
            "r3": {
              "x": 48.5,
              "y": 43.5
            },
            "r4": {
              "x": 46.5,
              "y": 46.6
            },
            "r5": {
              "x": 47.8,
              "y": 36.5
            },
            "r6": {
              "x": 48.2,
              "y": 41.2
            }
          }
        }
      ]
    },
    {
      "id": "boiling-scream",
      "index": 4,
      "title": "Boiling Scream",
      "shortSubtitle": "0:14 & 20–35sn · Raid hasarını toparla",
      "stepBannerTitle": "Boiling Scream · 0:14, 20–35sn",
      "startSec": 73.22,
      "endSec": 96.65,
      "fightTimeStartSec": 14,
      "fightTimeEndSec": 20,
      "bullets": [
        "Tüm raide ~600 anlık vurur, ardından 30sn boyu 2sn’de bir ~100 yakar.",
        "Kimse bu hasardan kaçamaz; kaçınılmaz raid hasarıdır.",
        "Healerlar tüm raid’in canını daima dolu tutar."
      ],
      "transcript": "On dördüncü saniyede ve ardından her yirmi ila otuz beş saniyede bir Boiling Scream tüm raide yaklaşık altı yüz hasar vurur. Sonrasında otuz saniye boyunca iki saniyede bir yaklaşık yüz hasar daha verir ve bu hasardan kimse kaçamaz. Bu yüzden healerlar grubun canını sürekli dolu tutmaya odaklanır.",
      "captions": [
        {
          "startSec": 73.22,
          "endSec": 81.79,
          "text": "On dördüncü saniyede ve ardından her yirmi ila otuz beş saniyede bir Boiling Scream tüm raide yaklaşık altı yüz hasar vurur."
        },
        {
          "startSec": 82.25,
          "endSec": 90.46,
          "text": "Sonrasında otuz saniye boyunca iki saniyede bir yaklaşık yüz hasar daha verir ve bu hasardan kimse kaçamaz."
        },
        {
          "startSec": 90.91,
          "endSec": 95.54,
          "text": "Bu yüzden healerlar grubun canını sürekli dolu tutmaya odaklanır."
        }
      ],
      "popups": [
        {
          "x": 41.5,
          "y": 42,
          "text": "Tüm Raid: -600 (sonra -100/2sn)",
          "tone": "danger",
          "startU": 0.16,
          "endU": 0.62
        },
        {
          "x": 44.5,
          "y": 36,
          "text": "Healerlar grubu dolu tutar",
          "tone": "emerald",
          "startU": 0.68,
          "endU": 0.96
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1.06
          },
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "boss": {
              "x": 33.5,
              "y": 47,
              "facingDeg": -82
            }
          },
          "zones": [
            {
              "id": "boil-moat",
              "kind": "ring",
              "x": 50,
              "y": 50,
              "r": 39.3,
              "strokeWidth": 7.4,
              "tone": "danger",
              "opacity": 0.72,
              "startU": 0.1,
              "endU": 0.68
            }
          ]
        },
        {
          "u": 0.25,
          "actors": {
            "m2": {
              "glowing": "crimson"
            },
            "r2": {
              "glowing": "crimson"
            },
            "r4": {
              "glowing": "crimson"
            },
            "h2": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.72,
          "actors": {
            "m2": {
              "glowing": null
            },
            "r2": {
              "glowing": null
            },
            "r4": {
              "glowing": null
            },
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
        },
        {
          "u": 0.96,
          "actors": {
            "h1": {
              "glowing": null
            },
            "h2": {
              "glowing": null
            },
            "h3": {
              "glowing": null
            },
            "h4": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "reeking-miasma",
      "index": 5,
      "title": "Reeking Miasma",
      "shortSubtitle": "0:15 & ~18sn · 3 Hedef · Suya gir, Scream öncesi çık",
      "stepBannerTitle": "Reeking Miasma · 3 Hedef · Suya Yıka",
      "startSec": 96.65,
      "endSec": 131.26,
      "fightTimeStartSec": 15,
      "fightTimeEndSec": 25,
      "bullets": [
        "Yavaşlatır, yakındaki herkese vurur ve yıkanana kadar gitmez.",
        "Kıyıdaki suya girin: anında temizlenir.",
        "Sonraki Boiling Scream’den önce sudan çıkın: su saniyede ~4.000 kaynar!",
        "Aktif tanka gelirse diğer tank tauntlar; böylece tank suya girip yıkar."
      ],
      "transcript": "On beşinci saniyede ve sonrasında her on sekiz saniyede üç oyuncuya Reeking Miasma bulaşır. Sizi yavaşlatan ve çevrenizdeki herkese hasar veren bu etki, kenardaki suya girip yıkanıncaya kadar üzerinizde kalır. Ancak her Boiling Scream suyu yarım saniyede bir yaklaşık iki bin hasar vuracak şekilde kaynatır; bu yüzden Scream gelmeden sudan mutlaka çıkın. Eğer Miasma o an bossu tutan tanka gelirse, diğer tank anında taunt atar ki debufflı tank gidip suda yıkayabilsin.",
      "captions": [
        {
          "startSec": 96.65,
          "endSec": 103.54,
          "text": "On beşinci saniyede ve sonrasında her on sekiz saniyede üç oyuncuya Reeking Miasma bulaşır."
        },
        {
          "startSec": 103.99,
          "endSec": 112.25,
          "text": "Sizi yavaşlatan ve çevrenizdeki herkese hasar veren bu etki, kenardaki suya girip yıkanıncaya kadar üzerinizde kalır."
        },
        {
          "startSec": 112.7,
          "endSec": 122.16,
          "text": "Ancak her Boiling Scream suyu yarım saniyede bir yaklaşık iki bin hasar vuracak şekilde kaynatır; bu yüzden Scream gelmeden sudan mutlaka çıkın."
        },
        {
          "startSec": 122.62,
          "endSec": 130.15,
          "text": "Eğer Miasma o an bossu tutan tanka gelirse, diğer tank anında taunt atar ki debufflı tank gidip suda yıkayabilsin."
        }
      ],
      "arrows": [
        {
          "fromX": 33,
          "fromY": 52.5,
          "toX": 25.4,
          "toY": 52.5,
          "tone": "blue",
          "dashed": true,
          "strokeWidth": 0.58,
          "startU": 0.12,
          "endU": 0.42
        },
        {
          "fromX": 44.2,
          "fromY": 45.8,
          "toX": 25.5,
          "toY": 44.2,
          "tone": "blue",
          "dashed": true,
          "strokeWidth": 0.58,
          "label": "Suya gir (Yıkanır)",
          "startU": 0.12,
          "endU": 0.42
        },
        {
          "fromX": 45.6,
          "fromY": 54.6,
          "toX": 26.2,
          "toY": 56.5,
          "tone": "blue",
          "dashed": true,
          "strokeWidth": 0.58,
          "startU": 0.12,
          "endU": 0.42
        },
        {
          "fromX": 25.5,
          "fromY": 44.2,
          "toX": 44.2,
          "toY": 45.8,
          "tone": "white",
          "dashed": true,
          "strokeWidth": 0.58,
          "label": "Scream öncesi sudan çık!",
          "startU": 0.52,
          "endU": 0.72
        },
        {
          "fromX": 26.2,
          "fromY": 56.5,
          "toX": 45.6,
          "toY": 54.6,
          "tone": "white",
          "dashed": true,
          "strokeWidth": 0.58,
          "startU": 0.52,
          "endU": 0.72
        },
        {
          "fromX": 33.5,
          "fromY": 38.5,
          "toX": 27,
          "toY": 32.5,
          "tone": "blue",
          "dashed": true,
          "strokeWidth": 0.58,
          "label": "Tank suya yıkar",
          "startU": 0.74,
          "endU": 0.97
        },
        {
          "fromX": 36.2,
          "fromY": 39.2,
          "toX": 33.5,
          "toY": 38.5,
          "tone": "gold",
          "dashed": false,
          "strokeWidth": 0.62,
          "label": "OT tauntlar",
          "startU": 0.74,
          "endU": 0.97
        }
      ],
      "popups": [
        {
          "x": 37,
          "y": 41,
          "text": "-310 (Yakınındakine Vurur)",
          "tone": "emerald",
          "startU": 0.1,
          "endU": 0.38
        },
        {
          "x": 25.5,
          "y": 49,
          "text": "SU KAYNAR: -2.000 / 0.5sn!",
          "tone": "danger",
          "startU": 0.44,
          "endU": 0.68
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 40.5,
            "y": 49,
            "zoom": 1.25
          },
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "boss": {
              "x": 33.5,
              "y": 47,
              "facingDeg": -82
            }
          },
          "zones": [
            {
              "id": "miasma-boil",
              "kind": "ring",
              "x": 50,
              "y": 50,
              "r": 39.3,
              "strokeWidth": 7.4,
              "tone": "danger",
              "opacity": 0.75,
              "startU": 0.44,
              "endU": 0.69
            },
            {
              "id": "tank-wash",
              "kind": "circle",
              "x": 26.8,
              "y": 32,
              "r": 3.3,
              "tone": "blue",
              "dashed": true,
              "label": "Suya gir",
              "startU": 0.74,
              "endU": 0.97
            }
          ]
        },
        {
          "u": 0.15,
          "actors": {
            "m2": {
              "glowing": "emerald"
            },
            "r2": {
              "glowing": "emerald"
            },
            "r4": {
              "glowing": "emerald"
            }
          }
        },
        {
          "u": 0.38,
          "actors": {
            "m2": {
              "x": 25.4,
              "y": 52.5,
              "glowing": "blue"
            },
            "r2": {
              "x": 25.5,
              "y": 44.2,
              "glowing": "blue"
            },
            "r4": {
              "x": 26.2,
              "y": 56.5,
              "glowing": "blue"
            }
          }
        },
        {
          "u": 0.52,
          "actors": {
            "m2": {
              "glowing": "crimson"
            },
            "r2": {
              "glowing": "crimson"
            },
            "r4": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.68,
          "actors": {
            "m2": {
              "x": 33,
              "y": 52.5,
              "glowing": null
            },
            "r2": {
              "x": 44.2,
              "y": 45.8,
              "glowing": null
            },
            "r4": {
              "x": 45.6,
              "y": 54.6,
              "glowing": null
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "mt1": {
              "x": 26.8,
              "y": 32,
              "glowing": "blue"
            },
            "ot1": {
              "x": 33.5,
              "y": 38.5,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "vicious-bite",
      "index": 6,
      "title": "Vicious Bite",
      "shortSubtitle": "0:20 & ~20sn · Kanamada tank swap",
      "stepBannerTitle": "Vicious Bite · 0:20, ~20sn · Tank Swap",
      "startSec": 131.26,
      "endSec": 154.13,
      "fightTimeStartSec": 20,
      "fightTimeEndSec": 32,
      "bullets": [
        "Aktif tanka sert vurur ve 20 saniyelik ağır kanama bırakır.",
        "Kanama gelir gelmez diğer tank tauntlar ve bir sonraki Bite’ı alır.",
        "Kanamalı tanka özel bir healer atanır."
      ],
      "transcript": "Yirminci saniyede ve ardından yaklaşık her yirmi saniyede bir Vicious Bite aktif tanka sert vurup yirmi saniyelik kanama bırakır. Kanama yerleştiği an diğer tank hemen taunt alıp bir sonraki Bite darbesini üzerine çeker. Bu sırada kanamalı tankın düşmemesi için mutlaka bir healer onu iyileştirmeye devam eder.",
      "captions": [
        {
          "startSec": 131.26,
          "endSec": 139.54,
          "text": "Yirminci saniyede ve ardından yaklaşık her yirmi saniyede bir Vicious Bite aktif tanka sert vurup yirmi saniyelik kanama bırakır."
        },
        {
          "startSec": 139.99,
          "endSec": 145.87,
          "text": "Kanama yerleştiği an diğer tank hemen taunt alıp bir sonraki Bite darbesini üzerine çeker."
        },
        {
          "startSec": 146.33,
          "endSec": 153.02,
          "text": "Bu sırada kanamalı tankın düşmemesi için mutlaka bir healer onu iyileştirmeye devam eder."
        }
      ],
      "arrows": [
        {
          "fromX": 36.6,
          "fromY": 39.4,
          "toX": 33.8,
          "toY": 42.5,
          "tone": "gold",
          "dashed": false,
          "strokeWidth": 0.65,
          "label": "Diğer tank tauntlar",
          "startU": 0.34,
          "endU": 0.72
        },
        {
          "fromX": 40.8,
          "fromY": 42.2,
          "toX": 36.2,
          "toY": 39.2,
          "tone": "emerald",
          "dashed": true,
          "strokeWidth": 0.55,
          "label": "Kanayan tanka healer",
          "startU": 0.66,
          "endU": 0.97
        }
      ],
      "popups": [
        {
          "x": 33.5,
          "y": 33,
          "text": "-250 Kanama (20sn)",
          "tone": "danger",
          "startU": 0.14,
          "endU": 0.52
        },
        {
          "x": 37.5,
          "y": 34.5,
          "text": "Sonraki Bite’ı alır",
          "tone": "gold",
          "startU": 0.65,
          "endU": 0.96
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 41,
            "y": 46,
            "zoom": 1.38
          },
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "boss": {
              "x": 33.5,
              "y": 47,
              "facingDeg": -82
            }
          }
        },
        {
          "u": 0.2,
          "actors": {
            "mt1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.56,
          "actors": {
            "mt1": {
              "x": 36.2,
              "y": 39.2,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 33.5,
              "y": 38.5,
              "glowing": "gold"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "h1": {
              "glowing": "emerald"
            },
            "mt1": {
              "glowing": "emerald"
            }
          }
        }
      ]
    },
    {
      "id": "kathris",
      "index": 7,
      "title": "Kathris (<%10 HP)",
      "shortSubtitle": "<%10: Ortaya çek ve hemen yakala",
      "stepBannerTitle": "Kathris · <%10 Ortaya Çek!",
      "startSec": 154.13,
      "endSec": 189.53,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 88,
      "bullets": [
        "Yüzde 10 canın altında tank bossu adanın ortasına getirir.",
        "Beden hareketsiz kalır; Kathris nerede ölürse ölsün DAİMA ortada çıkar (~30sn).",
        "Özel mekaniği yoktur, sadece tanka melee vurur; serbest kalırsa yetiştiğini tekler.",
        "Tank Kathris’i hemen yakalar, tüm raid ona döner; %40’a inerse savaşın geri kalanı atlanır."
      ],
      "transcript": "Gharalis yüzde on canın altına indiğinde tank onu adanın tam ortasına çeker. Çünkü beden neredeyken düşerse düşsün Kathris her zaman ortada çıkar ve tank onu anında yakalamalıdır. Yaklaşık otuz saniye dışarıda kalan Kathris’in hiçbir özel mekaniği yoktur, yalnızca tanka vurur; ancak agro kaçarsa ulaştığı oyuncuyu anında öldürür. Tüm ekip derhal Kathris’e döner; eğer içeri dönmeden canını yüzde kırka indirebilirseniz karşılaşmanın geri kalanını tamamen atlarsınız.",
      "captions": [
        {
          "startSec": 154.13,
          "endSec": 159.55,
          "text": "Gharalis yüzde on canın altına indiğinde tank onu adanın tam ortasına çeker."
        },
        {
          "startSec": 160.01,
          "endSec": 168.22,
          "text": "Çünkü beden neredeyken düşerse düşsün Kathris her zaman ortada çıkar ve tank onu anında yakalamalıdır."
        },
        {
          "startSec": 168.67,
          "endSec": 178.75,
          "text": "Yaklaşık otuz saniye dışarıda kalan Kathris’in hiçbir özel mekaniği yoktur, yalnızca tanka vurur; ancak agro kaçarsa ulaştığı oyuncuyu anında öldürür."
        },
        {
          "startSec": 179.21,
          "endSec": 188.42,
          "text": "Tüm ekip derhal Kathris’e döner; eğer içeri dönmeden canını yüzde kırka indirebilirseniz karşılaşmanın geri kalanını tamamen atlarsınız."
        }
      ],
      "castBar": {
        "spellName": "Kathris Dışarıda (~30sn)",
        "durationSec": 30,
        "startU": 0.28,
        "endU": 0.97,
        "isChannel": true,
        "tone": "blue"
      },
      "healthBars": [
        {
          "title": "Gharalis Bedeni",
          "startPct": 14,
          "endPct": 1,
          "thresholdPct": 10,
          "thresholdLabel": "%10 Ortaya",
          "tone": "emerald",
          "startU": 0.02,
          "endU": 0.48
        },
        {
          "title": "Kathris Canı",
          "startPct": 100,
          "endPct": 48,
          "thresholdPct": 40,
          "thresholdLabel": "%40: Savaş Biter",
          "tone": "blue",
          "startU": 0.64,
          "endU": 0.98
        }
      ],
      "arrows": [
        {
          "fromX": 34.5,
          "fromY": 47,
          "toX": 47,
          "toY": 50,
          "tone": "gold",
          "dashed": false,
          "strokeWidth": 0.68,
          "label": "<%10: Ortaya çek",
          "startU": 0.04,
          "endU": 0.28
        },
        {
          "fromX": 52,
          "fromY": 49.5,
          "toX": 55.2,
          "toY": 58.2,
          "tone": "danger",
          "dashed": true,
          "strokeWidth": 0.58,
          "label": "Serbest kalırsa tek atar!",
          "startU": 0.5,
          "endU": 0.69
        },
        {
          "fromX": 51,
          "fromY": 63,
          "toX": 52,
          "toY": 51,
          "tone": "white",
          "dashed": true,
          "strokeWidth": 0.42,
          "startU": 0.72,
          "endU": 0.97
        },
        {
          "fromX": 55,
          "fromY": 64.5,
          "toX": 52.2,
          "toY": 51,
          "tone": "white",
          "dashed": true,
          "strokeWidth": 0.42,
          "startU": 0.72,
          "endU": 0.97
        },
        {
          "fromX": 59.5,
          "fromY": 63,
          "toX": 52.4,
          "toY": 51,
          "tone": "white",
          "dashed": true,
          "strokeWidth": 0.42,
          "label": "Herkes Kathris’e!",
          "startU": 0.72,
          "endU": 0.97
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1.2
          },
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "boss": {
              "x": 33.5,
              "y": 47,
              "facingDeg": -82
            }
          },
          "zones": [
            {
              "id": "mid-target",
              "kind": "circle",
              "x": 50,
              "y": 50,
              "r": 8.5,
              "tone": "gold",
              "dashed": true,
              "startU": 0.04,
              "endU": 0.28
            }
          ]
        },
        {
          "u": 0.3,
          "actors": {
            "boss": {
              "x": 47,
              "y": 50,
              "facingDeg": 0,
              "opacity": 0.42
            },
            "kathris": {
              "visible": true,
              "x": 52,
              "y": 49.5,
              "opacity": 1,
              "scale": 0.95
            },
            "mt1": {
              "x": 52,
              "y": 44.8,
              "glowing": "gold"
            },
            "ot1": {
              "x": 50.2,
              "y": 45.2,
              "glowing": null
            },
            "m1": {
              "x": 46.8,
              "y": 40.8
            },
            "m2": {
              "x": 49,
              "y": 39.2
            },
            "m3": {
              "x": 51.5,
              "y": 39
            },
            "m4": {
              "x": 54,
              "y": 40.4
            },
            "m5": {
              "x": 46.5,
              "y": 56.5
            },
            "m6": {
              "x": 48.8,
              "y": 58
            },
            "m7": {
              "x": 51.4,
              "y": 58.2
            },
            "m8": {
              "x": 53.8,
              "y": 56.8
            },
            "h1": {
              "x": 50.2,
              "y": 61.5
            },
            "h2": {
              "x": 52.8,
              "y": 61.2
            },
            "h3": {
              "x": 55.2,
              "y": 58.6
            },
            "h4": {
              "x": 57.5,
              "y": 61.8
            },
            "r1": {
              "x": 48.8,
              "y": 64.5
            },
            "r2": {
              "x": 51.2,
              "y": 63.5
            },
            "r3": {
              "x": 53.6,
              "y": 65
            },
            "r4": {
              "x": 55.6,
              "y": 64.2
            },
            "r5": {
              "x": 58,
              "y": 64.5
            },
            "r6": {
              "x": 60.2,
              "y": 62.6
            }
          }
        },
        {
          "u": 0.56,
          "actors": {
            "h3": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.78,
          "actors": {
            "h3": {
              "glowing": null
            },
            "kathris": {
              "glowing": "blue"
            }
          }
        }
      ]
    },
    {
      "id": "unstable-possession",
      "index": 8,
      "title": "Unstable Possession",
      "shortSubtitle": "İçine döner · Kıyıya, sonra tekrar ortaya",
      "stepBannerTitle": "Unstable Possession",
      "startSec": 189.53,
      "endSec": 213.46,
      "fightTimeStartSec": 95,
      "fightTimeEndSec": 144,
      "bullets": [
        "Gharalis %100 cana döner ama artık %20 daha fazla hasar alır.",
        "Bossu hemen tekrar su kıyısına çekip eski düzene geçin.",
        "<%10 olunca tekrar ortaya çekin: Kathris kaldığı can yüzdesiyle geri çıkar."
      ],
      "transcript": "Otuz saniye içinde yüzde kırka inmezse Unstable Possession hayaleti tekrar Gharalis’in içine sokar. Gharalis tam canla uyanır fakat artık yüzde yirmi daha fazla hasar alır; tank onu hemen su kıyısına geri çeker. Tekrar yüzde on altına indiğinde ortaya çekersiniz ve Kathris önceki can yüzdesiyle dışarı çıkar.",
      "captions": [
        {
          "startSec": 189.53,
          "endSec": 196.56,
          "text": "Otuz saniye içinde yüzde kırka inmezse Unstable Possession hayaleti tekrar Gharalis’in içine sokar."
        },
        {
          "startSec": 197.02,
          "endSec": 204.77,
          "text": "Gharalis tam canla uyanır fakat artık yüzde yirmi daha fazla hasar alır; tank onu hemen su kıyısına geri çeker."
        },
        {
          "startSec": 205.22,
          "endSec": 212.35,
          "text": "Tekrar yüzde on altına indiğinde ortaya çekersiniz ve Kathris önceki can yüzdesiyle dışarı çıkar."
        }
      ],
      "healthBars": [
        {
          "title": "Gharalis (+%20 Hasar Alır)",
          "startPct": 1,
          "endPct": 100,
          "tone": "danger",
          "startU": 0.04,
          "endU": 0.4
        }
      ],
      "arrows": [
        {
          "fromX": 47,
          "fromY": 50,
          "toX": 34.5,
          "toY": 47,
          "tone": "gold",
          "dashed": false,
          "strokeWidth": 0.65,
          "label": "Tekrar su kıyısına çek",
          "startU": 0.36,
          "endU": 0.66
        },
        {
          "fromX": 34.5,
          "fromY": 47,
          "toX": 47,
          "toY": 50,
          "tone": "gold",
          "dashed": false,
          "strokeWidth": 0.65,
          "label": "<%10: Tekrar ortaya",
          "startU": 0.72,
          "endU": 0.96
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 39,
          "text": "Kaldığı % canla geri çıkar!",
          "tone": "blue",
          "startU": 0.8,
          "endU": 0.98
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 46,
            "y": 49,
            "zoom": 1.12
          },
          "actors": {
            "boss": {
              "x": 47,
              "y": 50,
              "opacity": 1,
              "scale": 0.98
            },
            "kathris": {
              "visible": false,
              "opacity": 0
            }
          }
        },
        {
          "u": 0.56,
          "camera": {
            "x": 41.5,
            "y": 49.5,
            "zoom": 1.24
          },
          "actors": {
            "mt1": {
              "visible": true,
              "opacity": 1,
              "x": 33.5,
              "y": 38.5,
              "glowing": null,
              "stunned": false
            },
            "ot1": {
              "visible": true,
              "opacity": 1,
              "x": 36.2,
              "y": 39.2,
              "glowing": null,
              "stunned": false
            },
            "m1": {
              "visible": true,
              "opacity": 1,
              "x": 31.2,
              "y": 51,
              "glowing": null,
              "stunned": false
            },
            "m2": {
              "visible": true,
              "opacity": 1,
              "x": 33,
              "y": 52.5,
              "glowing": null,
              "stunned": false
            },
            "m3": {
              "visible": true,
              "opacity": 1,
              "x": 35,
              "y": 52.8,
              "glowing": null,
              "stunned": false
            },
            "m4": {
              "visible": true,
              "opacity": 1,
              "x": 36.8,
              "y": 51.6,
              "glowing": null,
              "stunned": false
            },
            "m5": {
              "visible": true,
              "opacity": 1,
              "x": 31.6,
              "y": 55.2,
              "glowing": null,
              "stunned": false
            },
            "m6": {
              "visible": true,
              "opacity": 1,
              "x": 33.4,
              "y": 56.6,
              "glowing": null,
              "stunned": false
            },
            "m7": {
              "visible": true,
              "opacity": 1,
              "x": 35.2,
              "y": 56.8,
              "glowing": null,
              "stunned": false
            },
            "m8": {
              "visible": true,
              "opacity": 1,
              "x": 37,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h1": {
              "visible": true,
              "opacity": 1,
              "x": 40.8,
              "y": 42.2,
              "glowing": null,
              "stunned": false
            },
            "h2": {
              "visible": true,
              "opacity": 1,
              "x": 41.2,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "h3": {
              "visible": true,
              "opacity": 1,
              "x": 41.6,
              "y": 55.4,
              "glowing": null,
              "stunned": false
            },
            "h4": {
              "visible": true,
              "opacity": 1,
              "x": 43.8,
              "y": 58.6,
              "glowing": null,
              "stunned": false
            },
            "r1": {
              "visible": true,
              "opacity": 1,
              "x": 43.2,
              "y": 41.2,
              "glowing": null,
              "stunned": false
            },
            "r2": {
              "visible": true,
              "opacity": 1,
              "x": 44.2,
              "y": 45.8,
              "glowing": null,
              "stunned": false
            },
            "r3": {
              "visible": true,
              "opacity": 1,
              "x": 44.6,
              "y": 51.2,
              "glowing": null,
              "stunned": false
            },
            "r4": {
              "visible": true,
              "opacity": 1,
              "x": 45.6,
              "y": 54.6,
              "glowing": null,
              "stunned": false
            },
            "r5": {
              "visible": true,
              "opacity": 1,
              "x": 46.8,
              "y": 43.6,
              "glowing": null,
              "stunned": false
            },
            "r6": {
              "visible": true,
              "opacity": 1,
              "x": 47.4,
              "y": 48.8,
              "glowing": null,
              "stunned": false
            },
            "boss": {
              "x": 33.5,
              "y": 47,
              "facingDeg": -82,
              "opacity": 1
            }
          }
        },
        {
          "u": 0.9,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1.2
          },
          "actors": {
            "boss": {
              "x": 47,
              "y": 50,
              "opacity": 0.42
            },
            "kathris": {
              "visible": true,
              "x": 52,
              "y": 49.5,
              "opacity": 1
            },
            "mt1": {
              "x": 52,
              "y": 44.8,
              "glowing": "gold"
            },
            "m1": {
              "x": 46.8,
              "y": 40.8
            },
            "m2": {
              "x": 49,
              "y": 39.2
            },
            "m3": {
              "x": 51.5,
              "y": 39
            },
            "m4": {
              "x": 54,
              "y": 40.4
            },
            "m5": {
              "x": 46.5,
              "y": 56.5
            },
            "m6": {
              "x": 48.8,
              "y": 58
            },
            "m7": {
              "x": 51.4,
              "y": 58.2
            },
            "m8": {
              "x": 53.8,
              "y": 56.8
            },
            "h1": {
              "x": 50.2,
              "y": 61.5
            },
            "h2": {
              "x": 52.8,
              "y": 61.2
            },
            "h3": {
              "x": 55.2,
              "y": 58.6
            },
            "h4": {
              "x": 57.5,
              "y": 61.8
            },
            "r1": {
              "x": 48.8,
              "y": 64.5
            },
            "r2": {
              "x": 51.2,
              "y": 63.5
            },
            "r3": {
              "x": 53.6,
              "y": 65
            },
            "r4": {
              "x": 55.6,
              "y": 64.2
            },
            "r5": {
              "x": 58,
              "y": 64.5
            },
            "r6": {
              "x": 60.2,
              "y": 62.6
            }
          }
        }
      ]
    },
    {
      "id": "piercing-wail",
      "index": 9,
      "title": "Piercing Wail (%40 Zafer)",
      "shortSubtitle": "8sn stun atar, mağaradan kaçar ve kazanılır",
      "stepBannerTitle": "Piercing Wail · %40 Zafer!",
      "startSec": 213.46,
      "endSec": 231.07,
      "fightTimeStartSec": 158,
      "fightTimeEndSec": 162,
      "bullets": [
        "Kathris %40’a inince herkesi 8 saniye stunlayıp mağaradan kaçar.",
        "Bu an karşılaşmanın kazanıldığı andır.",
        "İlk pencerede %40 yapmak ikinci bedeni tamamen atlatır."
      ],
      "transcript": "Kathris yüzde kırk cana ulaştığında Piercing Wail atıp tüm grubu sekiz saniye sersemletir ve mağaradan kaçar. Karşılaşma burada kazanılır; ilk otuz saniyelik pencerede onu yüzde kırka indirirseniz ikinci bedene hiç girmeden bitirirsiniz.",
      "captions": [
        {
          "startSec": 213.46,
          "endSec": 220.82,
          "text": "Kathris yüzde kırk cana ulaştığında Piercing Wail atıp tüm grubu sekiz saniye sersemletir ve mağaradan kaçar."
        },
        {
          "startSec": 221.28,
          "endSec": 229.97,
          "text": "Karşılaşma burada kazanılır; ilk otuz saniyelik pencerede onu yüzde kırka indirirseniz ikinci bedene hiç girmeden bitirirsiniz."
        }
      ],
      "healthBars": [
        {
          "title": "Kathris Canı",
          "startPct": 48,
          "endPct": 40,
          "thresholdPct": 40,
          "thresholdLabel": "%40: Kaçar!",
          "tone": "blue",
          "startU": 0.02,
          "endU": 0.55
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 36,
          "text": "Piercing Wail → Herkes 8sn Stun!",
          "tone": "gold",
          "startU": 0.28,
          "endU": 0.68
        },
        {
          "x": 52,
          "y": 46,
          "text": "KAZANILDI!",
          "tone": "emerald",
          "startU": 0.62,
          "endU": 0.98
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1.22
          },
          "actors": {
            "kathris": {
              "visible": true,
              "x": 52,
              "y": 49.5,
              "opacity": 1
            }
          }
        },
        {
          "u": 0.34,
          "actors": {
            "mt1": {
              "stunned": true,
              "glowing": null
            },
            "ot1": {
              "stunned": true,
              "glowing": null
            },
            "m1": {
              "stunned": true,
              "glowing": null
            },
            "m2": {
              "stunned": true,
              "glowing": null
            },
            "m3": {
              "stunned": true,
              "glowing": null
            },
            "m4": {
              "stunned": true,
              "glowing": null
            },
            "m5": {
              "stunned": true,
              "glowing": null
            },
            "m6": {
              "stunned": true,
              "glowing": null
            },
            "m7": {
              "stunned": true,
              "glowing": null
            },
            "m8": {
              "stunned": true,
              "glowing": null
            },
            "h1": {
              "stunned": true,
              "glowing": null
            },
            "h2": {
              "stunned": true,
              "glowing": null
            },
            "h3": {
              "stunned": true,
              "glowing": null
            },
            "h4": {
              "stunned": true,
              "glowing": null
            },
            "r1": {
              "stunned": true,
              "glowing": null
            },
            "r2": {
              "stunned": true,
              "glowing": null
            },
            "r3": {
              "stunned": true,
              "glowing": null
            },
            "r4": {
              "stunned": true,
              "glowing": null
            },
            "r5": {
              "stunned": true,
              "glowing": null
            },
            "r6": {
              "stunned": true,
              "glowing": null
            },
            "kathris": {
              "scale": 1.15,
              "opacity": 0.85
            }
          }
        },
        {
          "u": 0.64,
          "actors": {
            "kathris": {
              "visible": false,
              "opacity": 0
            },
            "boss": {
              "opacity": 0.25
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 10,
      "title": "Savaş Özeti",
      "shortSubtitle": "Su kıyısı, Scream, asit ve Kathris",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 231.07,
      "endSec": 253.44,
      "fightTimeStartSec": 162,
      "fightTimeEndSec": 162,
      "bullets": [
        "Bossu su kıyısında tut; Bite kanamasında ve tank Miasma alınca swap yap.",
        "Boiling Scream’i iyileştir; yayılı dur ve asit havuzundan anında çık.",
        "Miasma’da suya gir, Scream öncesi sudan çık.",
        "<%10’da ortaya çek ve Kathris’i %40’a indir."
      ],
      "transcript": "Özetle: Gharalis’i su kıyısında tanklayın; her Bite kanamasında ve tank Miasma aldığında swap yapın. Boiling Scream hasarını iyileştirin; herkes yayılı kalsın ve asit havuzundan hemen dışarı çıksın. Miasma için suya girip Scream’den önce çıkın; yüzde on altında ise ortada Kathris’i yüzde kırka indirip kazanın.",
      "captions": [
        {
          "startSec": 231.07,
          "endSec": 237.94,
          "text": "Özetle: Gharalis’i su kıyısında tanklayın; her Bite kanamasında ve tank Miasma aldığında swap yapın."
        },
        {
          "startSec": 238.39,
          "endSec": 245.23,
          "text": "Boiling Scream hasarını iyileştirin; herkes yayılı kalsın ve asit havuzundan hemen dışarı çıksın."
        },
        {
          "startSec": 245.69,
          "endSec": 253.44,
          "text": "Miasma için suya girip Scream’den önce çıkın; yüzde on altında ise ortada Kathris’i yüzde kırka indirip kazanın."
        }
      ],
      "summaryItems": [
        {
          "text": "Bossu su kıyısında tankla (yüzü kıyıya paralel, asla ortada değil)",
          "revealU": 0.05
        },
        {
          "text": "Tank değiş: her Vicious Bite kanamasında ve tank Miasma alınca",
          "revealU": 0.2
        },
        {
          "text": "Boiling Scream hasarını iyileştir (kaçınılmaz raid hasarı)",
          "revealU": 0.34
        },
        {
          "text": "Herkes yayılı dursun; Rotting Spit asidinden anında çık",
          "revealU": 0.48
        },
        {
          "text": "Reeking Miasma: suya girip yıka, Scream kaynamadan çık",
          "revealU": 0.64
        },
        {
          "text": "<%10 canda bossu ortaya çek ve çıkan Kathris’i yakala",
          "revealU": 0.78
        },
        {
          "text": "Herkes Kathris’i %40’a indirir ve savaş kazanılır!",
          "revealU": 0.9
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
