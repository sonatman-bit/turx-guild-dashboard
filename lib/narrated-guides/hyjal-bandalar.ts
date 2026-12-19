import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_BANDALAR_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-bandalar",
  "raidId": "hyjal",
  "bossName": "Bandalar, Summit Guardian",
  "biomeLabel": "Rootspire · Hyjal Summit (1. Boss)",
  "arenaImage": "/images/raids/hyjal-summit/boss-bandalar.svg?v=3",
  "audioUrl": "/audio/tactics/hyjal-bandalar-tr.mp3?v=3",
  "totalDurationSec": 91.85,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#bandalar",
  "tokenScale": 0.82,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "keeper-stag",
      "label": "Bandalar",
      "x": 64,
      "y": 48,
      "facingDeg": 0,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 70,
      "y": 48,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 55,
      "y": 48,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 54,
      "y": 46.2,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 57,
      "y": 46.2,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 60,
      "y": 46.2,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 54.5,
      "y": 49.8,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 57.5,
      "y": 49.8,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 60.5,
      "y": 49.8,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 47.8,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 49.8,
      "y": 49.2,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 52.2,
      "y": 46.8,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 54.2,
      "y": 49.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 42,
      "y": 34,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 38,
      "y": 39,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 37,
      "y": 45,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 37,
      "y": 51,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 38,
      "y": 57,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 42,
      "y": 62,
      "visible": true
    },
    {
      "id": "tr1",
      "role": "add",
      "label": "Treant",
      "x": 46,
      "y": 36,
      "visible": false,
      "scale": 0.55,
      "opacity": 0
    },
    {
      "id": "tr2",
      "role": "add",
      "label": "Treant",
      "x": 44,
      "y": 58,
      "visible": false,
      "scale": 0.55,
      "opacity": 0
    },
    {
      "id": "tr3",
      "role": "add",
      "label": "Treant",
      "x": 52,
      "y": 39,
      "visible": false,
      "scale": 0.55,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Bandalar, Summit Guardian",
      "shortSubtitle": "Rootspire · 1. Boss · Sabit 60sn Döngü",
      "stepBannerTitle": "Bandalar, Summit Guardian",
      "startSec": 0,
      "endSec": 7.82,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 8,
      "bullets": [
        "Faz geçişi ve enrage yoktur — sabit ~60 saniyelik döngü.",
        "Tek wipe sebebi: biriken Treantlar ve grupta patlayan mavi bomba."
      ],
      "transcript": "Bandalar, Hyjal Summit’in ilk bossudur ve enrage olmadan altmış saniyelik sabit bir döngüyle ilerler.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 6.91,
          "text": "Bandalar, Hyjal Summit’in ilk bossudur ve enrage olmadan altmış saniyelik sabit bir döngüyle ilerler."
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
      "shortSubtitle": "MT doğu kenar · Arka stack · Batı 10yd yayılım",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 7.82,
      "endSec": 24.46,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "MT bossu doğu kenarına çeker ve yüzünü dışa çevirir.",
        "Melee, healer ve OT arkasında sıkı toplanır.",
        "Ranged batı yayında baştan 10+ yard ayrı dizilir."
      ],
      "transcript": "Ana tank Bandalar’ı doğu kenara sabitleyip yüzünü dışa çevirir; melee, healer ve off-tank hemen arkasında sıkı toplanır. Ranged DPS batı yayında en az on yard ayrık dizilerek neredeyse hiç hareket etmeden vurur.",
      "captions": [
        {
          "startSec": 7.82,
          "endSec": 16.25,
          "text": "Ana tank Bandalar’ı doğu kenara sabitleyip yüzünü dışa çevirir; melee, healer ve off-tank hemen arkasında sıkı toplanır."
        },
        {
          "startSec": 16.63,
          "endSec": 23.54,
          "text": "Ranged DPS batı yayında en az on yard ayrık dizilerek neredeyse hiç hareket etmeden vurur."
        }
      ],
      "arrows": [
        {
          "fromX": 64,
          "fromY": 48,
          "toX": 73,
          "toY": 48,
          "tone": "gold",
          "label": "Doğu Kenar (Dışa)",
          "startU": 0.15,
          "endU": 0.72
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 52,
            "y": 48,
            "zoom": 1.12
          },
          "zones": [
            {
              "id": "st",
              "kind": "circle",
              "x": 54,
              "y": 48,
              "r": 8,
              "tone": "emerald",
              "dashed": true,
              "label": "Arka Stack",
              "startU": 0.3,
              "endU": 0.95
            },
            {
              "id": "rw",
              "kind": "ring",
              "x": 39,
              "y": 48,
              "r": 12,
              "tone": "blue",
              "dashed": true,
              "label": "Batı 10yd Spread",
              "startU": 0.35,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "wild-slash",
      "index": 3,
      "title": "Wild Slash",
      "shortSubtitle": "0:14 & ~20sn · 15yd ön koni (~4.000)",
      "stepBannerTitle": "Wild Slash",
      "startSec": 24.46,
      "endSec": 36.05,
      "fightTimeStartSec": 14,
      "fightTimeEndSec": 20,
      "bullets": [
        "1sn cast sonrası ön 15 yarda ~4.000 Nature vurur.",
        "Tank güvenle alır; başka kimse öne geçmez."
      ],
      "transcript": "On dördüncü saniyede başlayan Wild Slash her yirmi saniyede bir ön on beş yarda yaklaşık dört bin Nature vurur. Tank dışında kimse öne geçmez.",
      "captions": [
        {
          "startSec": 24.46,
          "endSec": 35.14,
          "text": "On dördüncü saniyede başlayan Wild Slash her yirmi saniyede bir ön on beş yarda yaklaşık dört bin Nature vurur. Tank dışında kimse öne geçmez."
        }
      ],
      "castBar": {
        "spellName": "Wild Slash (~4.000)",
        "durationSec": 1,
        "startU": 0.12,
        "endU": 0.48,
        "tone": "danger"
      },
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 64,
            "y": 48,
            "zoom": 1.25
          },
          "zones": [
            {
              "id": "ws",
              "kind": "cone",
              "x": 64,
              "y": 48,
              "angleDeg": 0,
              "spreadDeg": 70,
              "length": 18,
              "tone": "danger",
              "label": "15yd Ön Koni",
              "startU": 0.15,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "treants",
      "index": 4,
      "title": "Force of Nature",
      "shortSubtitle": "0:20 & 1:21 · 7 Treant · OT melee üstüne taşır",
      "stepBannerTitle": "Force of Nature",
      "startSec": 36.05,
      "endSec": 47.45,
      "fightTimeStartSec": 20,
      "fightTimeEndSec": 36,
      "bullets": [
        "10sn kanalda sırayla 7 Treant doğar.",
        "OT hepsini melee yığınına toplar; agro alan melee üstüne gelir."
      ],
      "transcript": "Yirminci saniyede ve bir yirmi birde on saniyelik kanal boyunca yedi Treant doğar. Off-tank hepsini melee yığınına taşır ve cleave ile hızla kesilir.",
      "captions": [
        {
          "startSec": 36.05,
          "endSec": 46.54,
          "text": "Yirminci saniyede ve bir yirmi birde on saniyelik kanal boyunca yedi Treant doğar. Off-tank hepsini melee yığınına taşır ve cleave ile hızla kesilir."
        }
      ],
      "castBar": {
        "spellName": "Force of Nature (7 Treant)",
        "durationSec": 10,
        "startU": 0.08,
        "endU": 0.65,
        "isChannel": true,
        "tone": "emerald"
      },
      "arrows": [
        {
          "fromX": 46,
          "fromY": 36,
          "toX": 55,
          "toY": 46,
          "tone": "gold",
          "dashed": true,
          "label": "OT Melee’ye Çeker",
          "startU": 0.3,
          "endU": 0.92
        },
        {
          "fromX": 44,
          "fromY": 58,
          "toX": 55,
          "toY": 50,
          "tone": "gold",
          "dashed": true,
          "startU": 0.3,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 52,
            "y": 48,
            "zoom": 1.16
          },
          "actors": {
            "tr1": {
              "visible": true,
              "opacity": 1
            },
            "tr2": {
              "visible": true,
              "opacity": 1
            },
            "tr3": {
              "visible": true,
              "opacity": 1
            }
          }
        },
        {
          "u": 0.78,
          "actors": {
            "tr1": {
              "x": 55,
              "y": 45
            },
            "tr2": {
              "x": 55,
              "y": 51
            },
            "tr3": {
              "x": 56,
              "y": 48
            }
          }
        }
      ]
    },
    {
      "id": "roots",
      "index": 5,
      "title": "Entangling Roots",
      "shortSubtitle": "0:49 · 5 oyuncu köklenir (Magic Dispel)",
      "stepBannerTitle": "Entangling Roots",
      "startSec": 47.45,
      "endSec": 58.58,
      "fightTimeStartSec": 49,
      "fightTimeEndSec": 52,
      "bullets": [
        "5 rastgele oyuncu 9sn yere sabitlenir.",
        "3sn sonra mavi bomba geleceği için önce bombalı kökü çözün!"
      ],
      "transcript": "Kırk dokuzuncu saniyede beş oyuncu dokuz saniyeliğine köklenir. Üç saniye sonra mavi bomba geleceği için healerlar dispellemeye hazır bekler.",
      "captions": [
        {
          "startSec": 47.45,
          "endSec": 57.67,
          "text": "Kırk dokuzuncu saniyede beş oyuncu dokuz saniyeliğine köklenir. Üç saniye sonra mavi bomba geleceği için healerlar dispellemeye hazır bekler."
        }
      ],
      "popups": [
        {
          "x": 46,
          "y": 36,
          "text": "5 Köklenme → Bombalıya Öncelik!",
          "tone": "emerald",
          "startU": 0.25,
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
            "r2": {
              "rooted": true
            },
            "r5": {
              "rooted": true
            }
          }
        },
        {
          "u": 0.95,
          "actors": {
            "m2": {
              "rooted": false
            },
            "h2": {
              "rooted": false
            },
            "r2": {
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
      "id": "wrath",
      "index": 6,
      "title": "Heaven's Wrath",
      "shortSubtitle": "0:52 · 3 mavi bomba · 6sn · 10yd dışa kaç",
      "stepBannerTitle": "Heaven's Wrath",
      "startSec": 58.58,
      "endSec": 71.21,
      "fightTimeStartSec": 52,
      "fightTimeEndSec": 60,
      "bullets": [
        "3 oyuncu mavi parlar; 6sn sonra 10yd içine ~2.200 patlar.",
        "Köklü olan bombalıyı anında dispelle; işaretliler 10+ yard ayrılır."
      ],
      "transcript": "Elli ikinci saniyede üç oyuncu mavi parlar. Öncelikle hem köklü hem bombalı olanı dispelleyin; işaretli oyuncular altı saniyede gruptan on yard uzağa açılır.",
      "captions": [
        {
          "startSec": 58.58,
          "endSec": 70.3,
          "text": "Elli ikinci saniyede üç oyuncu mavi parlar. Öncelikle hem köklü hem bombalı olanı dispelleyin; işaretli oyuncular altı saniyede gruptan on yard uzağa açılır."
        }
      ],
      "castBar": {
        "spellName": "Heaven's Wrath (6sn)",
        "durationSec": 6,
        "startU": 0.1,
        "endU": 0.75,
        "tone": "blue"
      },
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "r2",
          "tone": "emerald",
          "startU": 0.22,
          "endU": 0.48,
          "label": "Önce Köklüyü Çöz!"
        }
      ],
      "arrows": [
        {
          "fromX": 38,
          "fromY": 39,
          "toX": 30,
          "toY": 28,
          "tone": "blue",
          "dashed": true,
          "label": "10+ yd Dışa Kaç",
          "startU": 0.42,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r2": {
              "rooted": true,
              "glowing": "blue"
            },
            "r5": {
              "glowing": "blue"
            },
            "m2": {
              "glowing": "blue"
            }
          },
          "zones": [
            {
              "id": "bw",
              "kind": "circle",
              "x": 30,
              "y": 28,
              "r": 7,
              "tone": "blue",
              "dashed": true,
              "label": "10yd Bomba",
              "startU": 0.42,
              "endU": 0.94
            }
          ]
        },
        {
          "u": 0.62,
          "actors": {
            "r2": {
              "x": 30,
              "y": 28,
              "rooted": false
            }
          }
        }
      ]
    },
    {
      "id": "thorns",
      "index": 7,
      "title": "Thorns Aura & Döngü",
      "shortSubtitle": "Sürekli melee Nature yansıması · 1:21 tekrar",
      "stepBannerTitle": "Thorns Aura & Döngü",
      "startSec": 71.21,
      "endSec": 83.18,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 85,
      "bullets": [
        "Bandalar her yakın vuruşta ~70 Nature yansıtır.",
        "Melee stack’e sürekli HoT / grup healing tutun.",
        "1:21’de ikinci Treant dalgasıyla döngü başa döner."
      ],
      "transcript": "Thorns Aura nedeniyle melee grubuna sürekli Nature hasarı yansır; healerlar düzenli grup healing tutar. Bir dakika yirmi birde aynı döngü yeniden başlar.",
      "captions": [
        {
          "startSec": 71.21,
          "endSec": 82.27,
          "text": "Thorns Aura nedeniyle melee grubuna sürekli Nature hasarı yansır; healerlar düzenli grup healing tutar. Bir dakika yirmi birde aynı döngü yeniden başlar."
        }
      ],
      "popups": [
        {
          "x": 57,
          "y": 38,
          "text": "Thorns (~70/vuruş) → Sürekli HoT!",
          "tone": "emerald",
          "startU": 0.2,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r2": {
              "x": 38,
              "y": 39,
              "glowing": null
            },
            "r5": {
              "glowing": null
            },
            "m2": {
              "glowing": null
            }
          },
          "zones": [
            {
              "id": "th",
              "kind": "circle",
              "x": 56,
              "y": 48,
              "r": 8,
              "tone": "emerald",
              "label": "1:21 Tekrar",
              "startU": 0.15,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "summary",
      "index": 8,
      "title": "Savaş Özeti",
      "shortSubtitle": "Doğu tank · Treant cleave · Bombalı kökü çöz",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 83.18,
      "endSec": 91.85,
      "fightTimeStartSec": 85,
      "fightTimeEndSec": 85,
      "bullets": [
        "MT doğu kenarda yüzü dışa; asla Wild Slash önüne geçme.",
        "OT 7 Treant’ı melee üstüne toplar.",
        "Önce hem köklü hem mavi bombalıyı dispelle, 10yd açıl."
      ],
      "transcript": "Özetle: Bandalar’ı doğuda dışa çevirin, yedi Treant’ı melee’de cleave ile eritin ve önce köklü mavi bombalıyı dispelleyip on yard açılın.",
      "captions": [
        {
          "startSec": 83.18,
          "endSec": 91.85,
          "text": "Özetle: Bandalar’ı doğuda dışa çevirin, yedi Treant’ı melee’de cleave ile eritin ve önce köklü mavi bombalıyı dispelleyip on yard açılın."
        }
      ],
      "summaryItems": [
        {
          "text": "MT Bandalar’ı doğu kenarda dışa çevirir",
          "revealU": 0.06
        },
        {
          "text": "Wild Slash önüne kimse geçmez",
          "revealU": 0.26
        },
        {
          "text": "OT 7 Treant’ı melee yığınına cleave için taşır",
          "revealU": 0.45
        },
        {
          "text": "Önce hem köklü hem mavi bombalıyı dispelle",
          "revealU": 0.65
        },
        {
          "text": "Heaven’s Wrath: 6sn içinde 10+ yd açıl",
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
