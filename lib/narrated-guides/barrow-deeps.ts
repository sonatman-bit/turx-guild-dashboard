import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const BARROW_CHILLHOWL_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "chillhowl",
  "raidId": "barrow",
  "bossName": "Chillhowl",
  "biomeLabel": "Barrow Deeps · 1. Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-chillhowl.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-chillhowl-tr.mp3?v=3",
  "totalDurationSec": 125.3,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#chillhowl",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "yeti",
      "label": "Chillhowl",
      "x": 50,
      "y": 27,
      "facingDeg": -90,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 18,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 55,
      "y": 22,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 44,
      "y": 34,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 36,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 56,
      "y": 34,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 45,
      "y": 52,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 55,
      "y": 52,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 39,
      "y": 60,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 50,
      "y": 64,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 61,
      "y": 60,
      "visible": true,
      "opacity": 1
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Chillhowl",
      "shortSubtitle": "51sn döngü · Frigid Squall merkezli",
      "stepBannerTitle": "Chillhowl",
      "startSec": 0,
      "endSec": 7.51,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 5,
      "bullets": [
        "Frigid Squall etrafında 51 saniyelik tek döngü.",
        "0:40, 1:30 ve 2:20 civarında aynı döngü tekrarlanır.",
        "1 veya 2 tank; iki tankla ~10 stackte bir kez swap."
      ],
      "transcript": "Chillhowl karşılaşması Frigid Squall etrafında dönen elli bir saniyelik tek bir döngüden oluşur.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 6.6,
          "text": "Chillhowl karşılaşması Frigid Squall etrafında dönen elli bir saniyelik tek bir döngüden oluşur."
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
      "shortSubtitle": "Tank önde, melee yarım ay, ranged 5yd açık",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 7.51,
      "endSec": 24.74,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Tank bossu raid’den dışa çevirir.",
        "Melee bossun arkasında yarım ay dizilir.",
        "Ranged ve healerlar geride, herkes 5 yard ayrı durur."
      ],
      "transcript": "Ana tank Chillhowl’u raid’den dışa çevirir, melee arkasında yarım daire şeklinde dizilir. Ranged ve healerlar daha geride yayılır. Herkes beş yard ayrı durmalıdır çünkü iki yetenek çevresindeki herkese sıçrar.",
      "captions": [
        {
          "startSec": 7.51,
          "endSec": 14.23,
          "text": "Ana tank Chillhowl’u raid’den dışa çevirir, melee arkasında yarım daire şeklinde dizilir."
        },
        {
          "startSec": 14.62,
          "endSec": 23.83,
          "text": "Ranged ve healerlar daha geride yayılır. Herkes beş yard ayrı durmalıdır çünkü iki yetenek çevresindeki herkese sıçrar."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 22,
          "toX": 50,
          "toY": 14,
          "tone": "gold",
          "label": "Raid’den dışa çevir",
          "startU": 0.15,
          "endU": 0.6
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 44,
            "zoom": 1.15
          },
          "zones": [
            {
              "id": "sp5",
              "kind": "ring",
              "x": 50,
              "y": 58,
              "r": 16,
              "tone": "blue",
              "dashed": true,
              "label": "Ranged 5yd Yayıl",
              "startU": 0.45,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "rime-slam",
      "index": 3,
      "title": "Rime Slam",
      "shortSubtitle": "Tank vuruşu & kalıcı Bitter Cold",
      "stepBannerTitle": "Rime Slam",
      "startSec": 24.74,
      "endSec": 37.78,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 20,
      "bullets": [
        "Her 10sn tanka ~2.200 Frost vurur.",
        "Her melee vuruş kalıcı Bitter Cold (+%2 Rime Slam) ekler.",
        "Stackler düşmez; hasar sürekli artar."
      ],
      "transcript": "Her on saniyede bir gelen Rime Slam tanka yaklaşık iki bin iki yüz Frost vurur. Her normal vuruş düşmeyen Bitter Cold stacki ekler ve sonraki darbe yüzde iki sertleşir.",
      "captions": [
        {
          "startSec": 24.74,
          "endSec": 36.86,
          "text": "Her on saniyede bir gelen Rime Slam tanka yaklaşık iki bin iki yüz Frost vurur. Her normal vuruş düşmeyen Bitter Cold stacki ekler ve sonraki darbe yüzde iki sertleşir."
        }
      ],
      "healthBars": [
        {
          "title": "Bitter Cold (Tank Stack)",
          "startPct": 12,
          "endPct": 50,
          "thresholdPct": 50,
          "thresholdLabel": "10 Stack: Swap",
          "tone": "blue",
          "startU": 0.1,
          "endU": 0.92
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 12,
          "text": "-2.200 Frost (+%2/stack)",
          "tone": "danger",
          "startU": 0.25,
          "endU": 0.85
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 30,
            "zoom": 1.3
          },
          "actors": {
            "mt1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.9,
          "actors": {
            "mt1": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "stalagmite",
      "index": 4,
      "title": "Stalagmite Upheaval",
      "shortSubtitle": "0:12 & her 10sn · 5yd sıçrama",
      "stepBannerTitle": "Stalagmite Upheaval",
      "startSec": 37.78,
      "endSec": 52.01,
      "fightTimeStartSec": 12,
      "fightTimeEndSec": 22,
      "bullets": [
        "Rastgele oyuncuya ve 5 yard çevresine ~1.300 Frost.",
        "Toplu durursanız iki kişi vurulur; yayılırsanız tek kişi.",
        "Tüm raid hasarının %36’sını oluşturur."
      ],
      "transcript": "On ikinci saniyeden itibaren her on saniyede Stalagmite Upheaval rastgele bir oyuncuya ve beş yard yakınındakilere yaklaşık bin üç yüz Frost vurur. Ayrı durun ki sadece bir kişi hasar alsın.",
      "captions": [
        {
          "startSec": 37.78,
          "endSec": 51.1,
          "text": "On ikinci saniyeden itibaren her on saniyede Stalagmite Upheaval rastgele bir oyuncuya ve beş yard yakınındakilere yaklaşık bin üç yüz Frost vurur. Ayrı durun ki sadece bir kişi hasar alsın."
        }
      ],
      "popups": [
        {
          "x": 39,
          "y": 52,
          "text": "~1.300 (5yd Splash)",
          "tone": "blue",
          "startU": 0.25,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 56,
            "zoom": 1.2
          },
          "zones": [
            {
              "id": "st",
              "kind": "circle",
              "x": 39,
              "y": 60,
              "r": 5.5,
              "tone": "blue",
              "dashed": true,
              "label": "5yd Splash",
              "startU": 0.18,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "snowlder",
      "index": 5,
      "title": "Snowlder Toss",
      "shortSubtitle": "0:16 & ~25sn · Kartopundan yana kaç",
      "stepBannerTitle": "Snowlder Toss",
      "startSec": 52.01,
      "endSec": 65.69,
      "fightTimeStartSec": 16,
      "fightTimeEndSec": 25,
      "bullets": [
        "1.5sn cast ile hedeflediği oyuncuya kartopu atar.",
        "5 yard içine ~3.500 Frost vurur.",
        "6 yard yana yürürseniz kimse hasar almaz."
      ],
      "transcript": "On altıncı saniyede ve yaklaşık her yirmi beş saniyede Snowlder Toss için bir oyuncuya döner. Bir buçuk saniye sonra beş yard içine üç bin beş yüz Frost düşer; altı yard yana kayın.",
      "captions": [
        {
          "startSec": 52.01,
          "endSec": 64.78,
          "text": "On altıncı saniyede ve yaklaşık her yirmi beş saniyede Snowlder Toss için bir oyuncuya döner. Bir buçuk saniye sonra beş yard içine üç bin beş yüz Frost düşer; altı yard yana kayın."
        }
      ],
      "castBar": {
        "spellName": "Snowlder Toss",
        "durationSec": 1.5,
        "startU": 0.1,
        "endU": 0.48,
        "tone": "blue"
      },
      "arrows": [
        {
          "fromX": 61,
          "fromY": 60,
          "toX": 69,
          "toY": 59,
          "tone": "white",
          "dashed": true,
          "label": "6yd Yana Kaç!",
          "startU": 0.3,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 56,
            "y": 52,
            "zoom": 1.2
          },
          "zones": [
            {
              "id": "sb",
              "kind": "circle",
              "x": 61,
              "y": 60,
              "r": 5.2,
              "tone": "danger",
              "label": "-3.500 Kartopu",
              "startU": 0.28,
              "endU": 0.88
            }
          ]
        },
        {
          "u": 0.58,
          "actors": {
            "r3": {
              "x": 69,
              "y": 59
            }
          }
        }
      ]
    },
    {
      "id": "squall",
      "index": 6,
      "title": "Frigid Squall",
      "shortSubtitle": "0:40 · 1:30 · 2:20 · Çekime karşı dışa koş",
      "stepBannerTitle": "Frigid Squall",
      "startSec": 65.69,
      "endSec": 80.76,
      "fightTimeStartSec": 40,
      "fightTimeEndSec": 50,
      "bullets": [
        "10sn kanal boyunca tüm raid’i kendine çeker.",
        "Blizzard her 2sn tüm raide ~525 vurur.",
        "Tanklar dahil herkes 20+ yard dışarı koşar."
      ],
      "transcript": "Kırkıncı saniyede, bir buçuk ve iki yirmide Frigid Squall on saniye boyunca tüm raid’i içeri çeker ve Blizzard herkese iki saniyede bir vurur. Tanklar dahil herkes çekime karşı yirmi yard dışa koşmalıdır.",
      "captions": [
        {
          "startSec": 65.69,
          "endSec": 79.85,
          "text": "Kırkıncı saniyede, bir buçuk ve iki yirmide Frigid Squall on saniye boyunca tüm raid’i içeri çeker ve Blizzard herkese iki saniyede bir vurur. Tanklar dahil herkes çekime karşı yirmi yard dışa koşmalıdır."
        }
      ],
      "castBar": {
        "spellName": "Frigid Squall (10sn)",
        "durationSec": 10,
        "startU": 0.08,
        "endU": 0.88,
        "isChannel": true,
        "tone": "blue"
      },
      "arrows": [
        {
          "fromX": 50,
          "fromY": 36,
          "toX": 50,
          "toY": 54,
          "tone": "danger",
          "dashed": true,
          "label": "20+ yd Dışa Koş!",
          "startU": 0.2,
          "endU": 0.9
        },
        {
          "fromX": 50,
          "fromY": 18,
          "toX": 35,
          "toY": 15,
          "tone": "gold",
          "dashed": true,
          "label": "Tank da Kaçar",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 42,
            "zoom": 1.1
          },
          "zones": [
            {
              "id": "sq",
              "kind": "ring",
              "x": 50,
              "y": 27,
              "r": 22,
              "tone": "blue",
              "label": "Çekim + Blizzard (~525/2sn)",
              "startU": 0.1,
              "endU": 0.92
            }
          ]
        },
        {
          "u": 0.72,
          "actors": {
            "m1": {
              "x": 33,
              "y": 44
            },
            "m2": {
              "x": 50,
              "y": 54
            },
            "m3": {
              "x": 66,
              "y": 44
            },
            "mt1": {
              "x": 34,
              "y": 15
            }
          }
        }
      ]
    },
    {
      "id": "smash",
      "index": 7,
      "title": "Furious Smash",
      "shortSubtitle": "20yd patlama & kalıcı Snowdrift",
      "stepBannerTitle": "Furious Smash",
      "startSec": 80.76,
      "endSec": 92.62,
      "fightTimeStartSec": 50,
      "fightTimeEndSec": 56,
      "bullets": [
        "Squall bitince 20 yard içine ~2.500 Frost vurur.",
        "Durduğu yerde kalıcı Snowdrift buz yaması bırakır.",
        "Yama üzerinde durmayın (2sn’de bir ~1.250)."
      ],
      "transcript": "Squall sona erdiğinde Furious Smash yirmi yard içindeki herkese iki bin beş yüz vurur ve yerde kalıcı bir Snowdrift buz yaması bırakır. Üzerinde durmayın.",
      "captions": [
        {
          "startSec": 80.76,
          "endSec": 91.7,
          "text": "Squall sona erdiğinde Furious Smash yirmi yard içindeki herkese iki bin beş yüz vurur ve yerde kalıcı bir Snowdrift buz yaması bırakır. Üzerinde durmayın."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 20,
          "text": "Furious Smash: 20yd (~2.500)",
          "tone": "danger",
          "startU": 0.15,
          "endU": 0.6
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 38,
            "zoom": 1.15
          },
          "zones": [
            {
              "id": "sm",
              "kind": "circle",
              "x": 50,
              "y": 27,
              "r": 19,
              "tone": "danger",
              "label": "20yd Smash",
              "startU": 0.08,
              "endU": 0.45
            },
            {
              "id": "drift",
              "kind": "circle",
              "x": 50,
              "y": 27,
              "r": 10.5,
              "tone": "blue",
              "fillOpacity": 0.7,
              "label": "Kalıcı Snowdrift",
              "startU": 0.4,
              "endU": 0.96
            }
          ]
        }
      ]
    },
    {
      "id": "move",
      "index": 8,
      "title": "Bossu Kaydır",
      "shortSubtitle": "30–55yd buz yamasından uzağa çek",
      "stepBannerTitle": "Bossu Kaydır",
      "startSec": 92.62,
      "endSec": 103.03,
      "fightTimeStartSec": 56,
      "fightTimeEndSec": 65,
      "bullets": [
        "Tank bossu raid’e doğru 30–50 yard kaydırır.",
        "Herkes yeni noktada tekrar dizilir.",
        "Aynı yönde dönün ki eski buz yamaları geride kalsın."
      ],
      "transcript": "Buz yaması kalıcıdır; tank Chillhowl’u otuz ila elli yard raid’e doğru çekip yeni bir noktaya taşır ve ekip aynı yönde dönerek yeniden dizilir.",
      "captions": [
        {
          "startSec": 92.62,
          "endSec": 102.12,
          "text": "Buz yaması kalıcıdır; tank Chillhowl’u otuz ila elli yard raid’e doğru çekip yeni bir noktaya taşır ve ekip aynı yönde dönerek yeniden dizilir."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 27,
          "toX": 70,
          "toY": 50,
          "tone": "gold",
          "dashed": false,
          "strokeWidth": 0.65,
          "label": "30–50yd Raid’e Doğru Kaydır",
          "startU": 0.18,
          "endU": 0.85
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 56,
            "y": 46,
            "zoom": 1.1
          },
          "zones": [
            {
              "id": "drift2",
              "kind": "circle",
              "x": 50,
              "y": 27,
              "r": 10,
              "tone": "blue",
              "opacity": 0.5,
              "label": "Eski Buz",
              "startU": 0.05,
              "endU": 0.95
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "boss": {
              "x": 70,
              "y": 50,
              "facingDeg": 35
            },
            "mt1": {
              "x": 75,
              "y": 54
            },
            "ot1": {
              "x": 64,
              "y": 55
            },
            "m1": {
              "x": 64,
              "y": 46
            },
            "m2": {
              "x": 66,
              "y": 42
            },
            "m3": {
              "x": 68,
              "y": 40
            }
          }
        }
      ]
    },
    {
      "id": "swap",
      "index": 9,
      "title": "Tank Swap",
      "shortSubtitle": "~10 Bitter Cold stackte bir kez değiş",
      "stepBannerTitle": "Tank Swap",
      "startSec": 103.03,
      "endSec": 114.96,
      "fightTimeStartSec": 65,
      "fightTimeEndSec": 75,
      "bullets": [
        "İki tank varsa ~10 stackte OT tauntlayıp sonuna kadar tutar.",
        "Tek tank varsa 15+ stack için büyük savunma CD saklayın."
      ],
      "transcript": "Yaklaşık on Bitter Cold stackinde off-tank taunt atıp bossu savaş sonuna kadar tutar. Tek tank oynuyorsanız on beş stack sonrası için büyük cooldown saklayın.",
      "captions": [
        {
          "startSec": 103.03,
          "endSec": 114.05,
          "text": "Yaklaşık on Bitter Cold stackinde off-tank taunt atıp bossu savaş sonuna kadar tutar. Tek tank oynuyorsanız on beş stack sonrası için büyük cooldown saklayın."
        }
      ],
      "healthBars": [
        {
          "title": "Bitter Cold",
          "startPct": 50,
          "endPct": 55,
          "thresholdPct": 50,
          "thresholdLabel": "10 Stack: Swap!",
          "tone": "gold",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "arrows": [
        {
          "fromX": 64,
          "fromY": 55,
          "toX": 75,
          "toY": 54,
          "tone": "gold",
          "dashed": false,
          "label": "OT Taunt (Sonuna Kadar)",
          "startU": 0.2,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 68,
            "y": 50,
            "zoom": 1.25
          }
        },
        {
          "u": 0.65,
          "actors": {
            "mt1": {
              "x": 64,
              "y": 55
            },
            "ot1": {
              "x": 75,
              "y": 54,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 10,
      "title": "Savaş Özeti",
      "shortSubtitle": "Yayıl, kaç, dışa koş, kaydır",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 114.96,
      "endSec": 125.3,
      "fightTimeStartSec": 75,
      "fightTimeEndSec": 75,
      "bullets": [
        "5 yard yayıl, kartopundan yana kaç.",
        "Squall’da 20+ yard dışa koş, Furious Smash’ten çık.",
        "Bossu buz yamasından uzağa çek ve 10 stackte swap yap."
      ],
      "transcript": "Özetle: Beş yard ayrık durun, kartopundan yana kaçın, Squall sırasında yirmi yard dışarı koşup bossu buz yamasından uzağa taşıyın ve on stackte tank değiştirin.",
      "captions": [
        {
          "startSec": 114.96,
          "endSec": 125.3,
          "text": "Özetle: Beş yard ayrık durun, kartopundan yana kaçın, Squall sırasında yirmi yard dışarı koşup bossu buz yamasından uzağa taşıyın ve on stackte tank değiştirin."
        }
      ],
      "summaryItems": [
        {
          "text": "5 yard ayrı dur (Stalagmite splash)",
          "revealU": 0.06
        },
        {
          "text": "Snowlder Toss kartopundan 6yd yana kaç",
          "revealU": 0.26
        },
        {
          "text": "Frigid Squall’da 20+ yard dışa koş (tanklar dahil)",
          "revealU": 0.45
        },
        {
          "text": "Furious Smash sonrası bossu Snowdrift’ten uzağa çek",
          "revealU": 0.65
        },
        {
          "text": "İki tankla ~10 Bitter Cold stackte bir kez swap yap",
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

export const BARROW_TANGLECLAW_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "elder-tangleclaw",
  "raidId": "barrow",
  "bossName": "Elder Tangleclaw",
  "biomeLabel": "Barrow Deeps · 2. Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-tangleclaw.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-tangleclaw-tr.mp3?v=3",
  "totalDurationSec": 113.23,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#tangleclaw",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "ancient-treant",
      "label": "Tangleclaw",
      "x": 50,
      "y": 34,
      "facingDeg": -90,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 26,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 44,
      "y": 38,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 41,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 56,
      "y": 38,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 46,
      "y": 31,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 44,
      "y": 58,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 56,
      "y": 58,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 37,
      "y": 65,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 50,
      "y": 68,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 63,
      "y": 65,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "tf",
      "role": "add",
      "label": "Ateş",
      "x": 42,
      "y": 32,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    },
    {
      "id": "tw",
      "role": "add",
      "label": "Su",
      "x": 58,
      "y": 32,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    },
    {
      "id": "ta",
      "role": "add",
      "label": "Hava",
      "x": 42,
      "y": 40,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    },
    {
      "id": "te",
      "role": "add",
      "label": "Toprak",
      "x": 58,
      "y": 40,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Elder Tangleclaw",
      "shortSubtitle": "Tek tank · Totemleri sırayla kes",
      "stepBannerTitle": "Elder Tangleclaw",
      "startSec": 0,
      "endSec": 8.54,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Tek tank bossu tüm savaş boyunca tutar.",
        "Geri kalan herkes öncelik sırasıyla totemleri keser.",
        "0:15 ve her 45sn iki totem; %30’da dördü birden."
      ],
      "transcript": "Elder Tangleclaw tek tanklı bir karşılaşmadır: tank bossu tutarken diğer herkes totemleri öncelik sırasıyla keser.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 7.63,
          "text": "Elder Tangleclaw tek tanklı bir karşılaşmadır: tank bossu tutarken diğer herkes totemleri öncelik sırasıyla keser."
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
      "shortSubtitle": "Melee yığın, ranged 5yd ayrık",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 8.54,
      "endSec": 18.07,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Tank bossu sabit tutar, melee üstünde toplanır.",
        "Ranged ve healerlar geride 5 yard ayrı yayılır."
      ],
      "transcript": "Tank bossu sabit tutar, melee onun üzerinde durur. Ranged ve healerlar arkada birbirinden beş yard ayrık dizilir.",
      "captions": [
        {
          "startSec": 8.54,
          "endSec": 17.16,
          "text": "Tank bossu sabit tutar, melee onun üzerinde durur. Ranged ve healerlar arkada birbirinden beş yard ayrık dizilir."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1.15
          },
          "zones": [
            {
              "id": "rs",
              "kind": "ring",
              "x": 50,
              "y": 63,
              "r": 16,
              "tone": "blue",
              "dashed": true,
              "label": "Ranged 5yd Yayıl",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "chain",
      "index": 3,
      "title": "Chain Lightning",
      "shortSubtitle": "0:06 & 14.5sn · 5 oyuncuya sıçrar",
      "stepBannerTitle": "Chain Lightning",
      "startSec": 18.07,
      "endSec": 30.12,
      "fightTimeStartSec": 6,
      "fightTimeEndSec": 16,
      "bullets": [
        "~1.700 Nature, 5 hedefe kadar sıçrar.",
        "5 yard ayrık durursanız sadece tek kişi alır."
      ],
      "transcript": "Altıncı saniyede ve her on dört buçuk saniyede Chain Lightning yaklaşık bin yedi yüz vurup yakındaki beş oyuncuya sıçrar. Ayrı durursanız sadece bir kişiyi vurur.",
      "captions": [
        {
          "startSec": 18.07,
          "endSec": 29.21,
          "text": "Altıncı saniyede ve her on dört buçuk saniyede Chain Lightning yaklaşık bin yedi yüz vurup yakındaki beş oyuncuya sıçrar. Ayrı durursanız sadece bir kişiyi vurur."
        }
      ],
      "castBar": {
        "spellName": "Chain Lightning",
        "durationSec": 3,
        "startU": 0.08,
        "endU": 0.45,
        "tone": "blue"
      },
      "arrows": [
        {
          "fromX": 37,
          "fromY": 65,
          "toX": 50,
          "toY": 68,
          "tone": "danger",
          "dashed": true,
          "label": "Yakınsa Sıçrar (~1.7k)",
          "startU": 0.4,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 54,
            "zoom": 1.2
          }
        }
      ]
    },
    {
      "id": "totems",
      "index": 4,
      "title": "Summon Totem",
      "shortSubtitle": "0:15 & 45sn · Tek hedef · Sıra kritik",
      "stepBannerTitle": "Summon Totem",
      "startSec": 30.12,
      "endSec": 43.54,
      "fightTimeStartSec": 15,
      "fightTimeEndSec": 25,
      "bullets": [
        "8 yard yakında iki rastgele totem çıkar.",
        "Sadece tek hedef hasar yerler (AoE işlemez).",
        "Öncelik: Ateş › Su › Hava › Toprak."
      ],
      "transcript": "On beşinci saniyede ve her kırk beş saniyede iki rastgele totem doğar. Sadece tek hedef hasar alırlar; öncelik sırası Ateş, Su, Hava ve Toprak şeklindedir.",
      "captions": [
        {
          "startSec": 30.12,
          "endSec": 42.62,
          "text": "On beşinci saniyede ve her kırk beş saniyede iki rastgele totem doğar. Sadece tek hedef hasar alırlar; öncelik sırası Ateş, Su, Hava ve Toprak şeklindedir."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 20,
          "text": "Sıra: Ateş › Su › Hava › Toprak",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 36,
            "zoom": 1.28
          },
          "actors": {
            "tf": {
              "visible": true,
              "opacity": 1
            },
            "tw": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "fire",
      "index": 5,
      "title": "Fire Totem",
      "shortSubtitle": "1. öncelik · Artan Flame Nova",
      "stepBannerTitle": "Fire Totem",
      "startSec": 43.54,
      "endSec": 53.5,
      "fightTimeStartSec": 25,
      "fightTimeEndSec": 32,
      "bullets": [
        "Tüm raide ~460 Flame Nova atar; her darbe +%20 sertleşir.",
        "Tüm raid hasarının %35’idir; ilk olarak bunu kesin."
      ],
      "transcript": "Ateş Totemi tüm raide Flame Nova vurur ve her darbe yüzde yirmi daha sertleşir. Mutlaka ilk önce onu yok edin.",
      "captions": [
        {
          "startSec": 43.54,
          "endSec": 52.58,
          "text": "Ateş Totemi tüm raide Flame Nova vurur ve her darbe yüzde yirmi daha sertleşir. Mutlaka ilk önce onu yok edin."
        }
      ],
      "popups": [
        {
          "x": 42,
          "y": 25,
          "text": "1. ÖNCELİK: +%20 Her Flame Nova!",
          "tone": "danger",
          "startU": 0.15,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "tf": {
              "visible": true,
              "opacity": 1,
              "glowing": "crimson"
            }
          },
          "zones": [
            {
              "id": "fn",
              "kind": "ring",
              "x": 42,
              "y": 32,
              "r": 22,
              "tone": "danger",
              "label": "Flame Nova (~460 + %20)",
              "startU": 0.15,
              "endU": 0.85
            }
          ]
        }
      ]
    },
    {
      "id": "water",
      "index": 6,
      "title": "Water Totem",
      "shortSubtitle": "2. öncelik · Oyuncuyu balona hapseder",
      "stepBannerTitle": "Water Totem",
      "startSec": 53.5,
      "endSec": 65.45,
      "fightTimeStartSec": 32,
      "fightTimeEndSec": 40,
      "bullets": [
        "Bir oyuncuyu balona hapseder (~500 / 1.5sn).",
        "Totem ölse bile balon kalır; onu da kırın.",
        "Blessing of Protection balonu anında çözer."
      ],
      "transcript": "Su Totemi bir oyuncuyu balona hapseder ve her bir buçuk saniyede beş yüz vurur. Totem ölünce balon kalır, onu da kırın; healer yakalanırsa ranged balonu kırar.",
      "captions": [
        {
          "startSec": 53.5,
          "endSec": 64.54,
          "text": "Su Totemi bir oyuncuyu balona hapseder ve her bir buçuk saniyede beş yüz vurur. Totem ölünce balon kalır, onu da kırın; healer yakalanırsa ranged balonu kırar."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 68,
          "toX": 56,
          "toY": 58,
          "tone": "blue",
          "dashed": true,
          "label": "Balonu Kır (BoP Çözer)",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "tf": {
              "visible": false,
              "opacity": 0
            },
            "tw": {
              "visible": true,
              "opacity": 1,
              "glowing": "blue"
            },
            "h2": {
              "glowing": "blue"
            }
          },
          "zones": [
            {
              "id": "bub",
              "kind": "circle",
              "x": 56,
              "y": 58,
              "r": 4.5,
              "tone": "blue",
              "label": "Balon (~500/1.5sn)",
              "startU": 0.2,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "wind",
      "index": 7,
      "title": "Wind Totem",
      "shortSubtitle": "3. öncelik · Bossu hızlandırır",
      "stepBannerTitle": "Wind Totem",
      "startSec": 65.45,
      "endSec": 76.56,
      "fightTimeStartSec": 40,
      "fightTimeEndSec": 48,
      "bullets": [
        "Bossun saldırı hızını stack başına %10 artırır.",
        "Tank cooldown açar; totem ölünce stackler sıfırlanır."
      ],
      "transcript": "Hava Totemi bossa stack başına yüzde on saldırı hızı verir. Ayaktayken tank savunma açar; totemi kesince tüm stackler temizlenir.",
      "captions": [
        {
          "startSec": 65.45,
          "endSec": 75.65,
          "text": "Hava Totemi bossa stack başına yüzde on saldırı hızı verir. Ayaktayken tank savunma açar; totemi kesince tüm stackler temizlenir."
        }
      ],
      "popups": [
        {
          "x": 42,
          "y": 34,
          "text": "3. ÖNCELİK: +%10 Saldırı Hızı/Stack",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "tw": {
              "visible": false,
              "opacity": 0
            },
            "h2": {
              "glowing": null
            },
            "ta": {
              "visible": true,
              "opacity": 1,
              "glowing": "gold"
            },
            "mt1": {
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "earth",
      "index": 8,
      "title": "Earth Totem",
      "shortSubtitle": "4. öncelik · Rumbler add dalgası",
      "stepBannerTitle": "Earth Totem",
      "startSec": 76.56,
      "endSec": 89.74,
      "fightTimeStartSec": 48,
      "fightTimeEndSec": 56,
      "bullets": [
        "4 Rumbler doğurur, sonra her 5sn bir yeni add.",
        "Tank addleri tutar; totem ölünce hepsi yok olur."
      ],
      "transcript": "Toprak Totemi dört Rumbler çıkarır ve ardından her beş saniyede bir yenisini ekler. Tank onları tutarken DPS doğrudan totemi keser; totem ölünce hepsi silinir.",
      "captions": [
        {
          "startSec": 76.56,
          "endSec": 88.82,
          "text": "Toprak Totemi dört Rumbler çıkarır ve ardından her beş saniyede bir yenisini ekler. Tank onları tutarken DPS doğrudan totemi keser; totem ölünce hepsi silinir."
        }
      ],
      "popups": [
        {
          "x": 58,
          "y": 34,
          "text": "4. ÖNCELİK: Totem Ölünce Rumbler Silinir!",
          "tone": "emerald",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "ta": {
              "visible": false,
              "opacity": 0
            },
            "mt1": {
              "glowing": null
            },
            "te": {
              "visible": true,
              "opacity": 1,
              "glowing": "emerald"
            }
          }
        }
      ]
    },
    {
      "id": "resurgence",
      "index": 9,
      "title": "Totemic Resurgence (%30)",
      "shortSubtitle": "Dört totem birden geri gelir!",
      "stepBannerTitle": "Totemic Resurgence (%30)",
      "startSec": 89.74,
      "endSec": 102.67,
      "fightTimeStartSec": 90,
      "fightTimeEndSec": 110,
      "bullets": [
        "%30 can eşiğinde eksik totemler geri gelir, yaşayanlar fullenir.",
        "%30’a çok yakınsa totemleri bırakıp bossu itin.",
        "Aynı sırayla (Ateş › Su › Hava › Toprak) cooldown ile kesin."
      ],
      "transcript": "Yüzde otuz canda Totemic Resurgence eksik tüm totemleri geri getirir ve yaşayanları tamamen iyileştirir. Aynı öncelik sırasıyla cooldown basıp dördünü birden indirin.",
      "captions": [
        {
          "startSec": 89.74,
          "endSec": 101.76,
          "text": "Yüzde otuz canda Totemic Resurgence eksik tüm totemleri geri getirir ve yaşayanları tamamen iyileştirir. Aynı öncelik sırasıyla cooldown basıp dördünü birden indirin."
        }
      ],
      "healthBars": [
        {
          "title": "Elder Tangleclaw",
          "startPct": 35,
          "endPct": 26,
          "thresholdPct": 30,
          "thresholdLabel": "%30: 4 Totem!",
          "tone": "danger",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 40,
            "zoom": 1.2
          },
          "actors": {
            "tf": {
              "visible": true,
              "opacity": 1
            },
            "tw": {
              "visible": true,
              "opacity": 1
            },
            "ta": {
              "visible": true,
              "opacity": 1
            },
            "te": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 10,
      "title": "Savaş Özeti",
      "shortSubtitle": "Yayıl, sırayla kes, balonu kır, %30",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 102.67,
      "endSec": 113.23,
      "fightTimeStartSec": 110,
      "fightTimeEndSec": 110,
      "bullets": [
        "Chain Lightning için 5 yard yayıl.",
        "Tek hedef sıra: Ateş › Su › Hava › Toprak.",
        "Balonu kır ve %30’da dört toteme hazır ol."
      ],
      "transcript": "Özetle: Chain Lightning için ayrı durun, totemleri Ateş, Su, Hava, Toprak sırasıyla tek hedef kesin, balonları kırın ve yüzde otuzdaki toplu dönüşe cooldown saklayın.",
      "captions": [
        {
          "startSec": 102.67,
          "endSec": 113.23,
          "text": "Özetle: Chain Lightning için ayrı durun, totemleri Ateş, Su, Hava, Toprak sırasıyla tek hedef kesin, balonları kırın ve yüzde otuzdaki toplu dönüşe cooldown saklayın."
        }
      ],
      "summaryItems": [
        {
          "text": "Chain Lightning için 5 yard yayıl",
          "revealU": 0.06
        },
        {
          "text": "Totemleri tek hedef vur (AoE işlemez)",
          "revealU": 0.26
        },
        {
          "text": "Sıra: Ateş › Su › Hava › Toprak",
          "revealU": 0.45
        },
        {
          "text": "Su balonu totem ölünce de kalır: kır veya BoP at",
          "revealU": 0.65
        },
        {
          "text": "%30 Totemic Resurgence için cooldown sakla",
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

export const BARROW_AMETHRAX_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "amethrax",
  "raidId": "barrow",
  "bossName": "Amethrax",
  "biomeLabel": "Barrow Deeps · 3. Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-amethrax.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-amethrax-tr.mp3?v=3",
  "totalDurationSec": 87.96,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#amethrax",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "crystal-golem",
      "label": "Amethrax",
      "x": 35,
      "y": 30,
      "facingDeg": -135,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 29,
      "y": 24,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 38,
      "y": 35,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 41,
      "y": 32,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 38,
      "y": 38,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 43,
      "y": 36,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 56,
      "y": 52,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 60,
      "y": 56,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 54,
      "y": 62,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 61,
      "y": 64,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 67,
      "y": 58,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "cry1",
      "role": "add",
      "label": "Kristal",
      "x": 32,
      "y": 36,
      "visible": false,
      "scale": 0.7,
      "opacity": 0
    },
    {
      "id": "cry2",
      "role": "add",
      "label": "Kristal",
      "x": 52,
      "y": 21,
      "visible": false,
      "scale": 0.7,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Amethrax",
      "shortSubtitle": "61sn kristal döngüsü · Yumuşak enrage",
      "stepBannerTitle": "Amethrax",
      "startSec": 0,
      "endSec": 8.26,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "61 saniyelik sabit döngü boyunca iki kristal bırakır.",
        "Kristaller asla silinmez; oda dolmadan bossu kesin."
      ],
      "transcript": "Amethrax altmış bir saniyelik bir döngüde çalışır ve her döngüde yakınına hasar veren iki kalıcı kristal bırakır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 7.34,
          "text": "Amethrax altmış bir saniyelik bir döngüde çalışır ve her döngüde yakınına hasar veren iki kalıcı kristal bırakır."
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
      "shortSubtitle": "Tank sırtı duvara · Ranged 25–40yd geri",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 8.26,
      "endSec": 18.5,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Tank A sırtını duvara verir, Tank B ve melee arkadadır.",
        "Ranged ve healerlar 25–40 yard geride durur."
      ],
      "transcript": "Ana tank sırtını dış duvara yaslar; ikinci tank ve melee bossun arkasında, ranged ve healerlar yirmi beş ila kırk yard geride konumlanır.",
      "captions": [
        {
          "startSec": 8.26,
          "endSec": 17.59,
          "text": "Ana tank sırtını dış duvara yaslar; ikinci tank ve melee bossun arkasında, ranged ve healerlar yirmi beş ila kırk yard geride konumlanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 46,
            "y": 44,
            "zoom": 1.15
          }
        }
      ]
    },
    {
      "id": "geode",
      "index": 3,
      "title": "Geode Pulse",
      "shortSubtitle": "0:06 & 0:18 · Ana healing kontrolü",
      "stepBannerTitle": "Geode Pulse",
      "startSec": 18.5,
      "endSec": 29.45,
      "fightTimeStartSec": 6,
      "fightTimeEndSec": 20,
      "bullets": [
        "Döngü başına iki kez (12sn arayla) ~900 Arcane + DoT.",
        "Tüm raid hasarının yarısı (%49) buradan gelir."
      ],
      "transcript": "Altıncı ve on sekizinci saniyede Geode Pulse tüm raide yaklaşık dokuz yüz Arcane ve DoT vurur. Bu karşılaşmanın ana healing kontrolüdür.",
      "captions": [
        {
          "startSec": 18.5,
          "endSec": 28.54,
          "text": "Altıncı ve on sekizinci saniyede Geode Pulse tüm raide yaklaşık dokuz yüz Arcane ve DoT vurur. Bu karşılaşmanın ana healing kontrolüdür."
        }
      ],
      "popups": [
        {
          "x": 56,
          "y": 48,
          "text": "Geode Pulse (~900 + DoT · %49 Hasar)",
          "tone": "purple",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "gp",
              "kind": "ring",
              "x": 50,
              "y": 48,
              "r": 28,
              "tone": "purple",
              "label": "Ana Healing Kontrolü",
              "startU": 0.15,
              "endU": 0.85
            }
          ]
        }
      ]
    },
    {
      "id": "attune",
      "index": 4,
      "title": "Amethyst Attunement",
      "shortSubtitle": "0:30 · Büyük kristal doğar, 25yd yürü",
      "stepBannerTitle": "Amethyst Attunement",
      "startSec": 29.45,
      "endSec": 40.8,
      "fightTimeStartSec": 30,
      "fightTimeEndSec": 38,
      "bullets": [
        "Yanında saniyede ~500 Arcane vuran kristal çıkar.",
        "Bossu duvar boyunca ~25 yard ileri yürütün."
      ],
      "transcript": "Otuzuncu saniyede Amethyst Attunement yanında dev bir kristal çıkarır ve saniyede beş yüz vurur. Tank bossu duvar boyunca yirmi beş yard kaydırır.",
      "captions": [
        {
          "startSec": 29.45,
          "endSec": 39.89,
          "text": "Otuzuncu saniyede Amethyst Attunement yanında dev bir kristal çıkarır ve saniyede beş yüz vurur. Tank bossu duvar boyunca yirmi beş yard kaydırır."
        }
      ],
      "arrows": [
        {
          "fromX": 35,
          "fromY": 30,
          "toX": 54,
          "toY": 22,
          "tone": "gold",
          "dashed": false,
          "label": "~25yd Duvar Boyunca Kaydır",
          "startU": 0.28,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "cry1": {
              "visible": true,
              "opacity": 1,
              "glowing": "blue"
            }
          },
          "zones": [
            {
              "id": "c1",
              "kind": "circle",
              "x": 32,
              "y": 36,
              "r": 7.5,
              "tone": "purple",
              "label": "-500/sn Kristal",
              "startU": 0.1,
              "endU": 0.95
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "boss": {
              "x": 54,
              "y": 22,
              "facingDeg": -90
            },
            "mt1": {
              "x": 54,
              "y": 14
            },
            "ot1": {
              "x": 57,
              "y": 27
            }
          }
        }
      ]
    },
    {
      "id": "breaker",
      "index": 5,
      "title": "Crystal Breaker",
      "shortSubtitle": "0:40 · 0:50 · 1:00 · A → B → A swap",
      "stepBannerTitle": "Crystal Breaker",
      "startSec": 40.8,
      "endSec": 54.65,
      "fightTimeStartSec": 40,
      "fightTimeEndSec": 60,
      "bullets": [
        "Ön açıya ~3.900 fiziksel + geri itme vurur.",
        "Her vuruşta tank değişin: A, B, sonra A.",
        "Priest her Breaker öncesi tanka kalkan atar."
      ],
      "transcript": "Kırk, elli ve altmışıncı saniyede Crystal Breaker önündeki tanka yaklaşık üç bin dokuz yüz vurup geri iter. Tanklar sırayla değişir: A, B ve tekrar A. Melee hep arkada kalır.",
      "captions": [
        {
          "startSec": 40.8,
          "endSec": 53.74,
          "text": "Kırk, elli ve altmışıncı saniyede Crystal Breaker önündeki tanka yaklaşık üç bin dokuz yüz vurup geri iter. Tanklar sırayla değişir: A, B ve tekrar A. Melee hep arkada kalır."
        }
      ],
      "popups": [
        {
          "x": 56,
          "y": 12,
          "text": "Crystal Breaker (~3.900) · A → B → A Swap!",
          "tone": "danger",
          "startU": 0.18,
          "endU": 0.92
        }
      ],
      "arrows": [
        {
          "fromX": 57,
          "fromY": 27,
          "toX": 54,
          "toY": 14,
          "tone": "gold",
          "label": "Her Breaker’da Swap",
          "startU": 0.35,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 54,
            "y": 26,
            "zoom": 1.3
          },
          "zones": [
            {
              "id": "cb",
              "kind": "cone",
              "x": 54,
              "y": 22,
              "angleDeg": -90,
              "spreadDeg": 70,
              "length": 14,
              "tone": "danger",
              "label": "Ön Açı Yasak",
              "startU": 0.15,
              "endU": 0.82
            }
          ]
        }
      ]
    },
    {
      "id": "expulsion",
      "index": 6,
      "title": "Amethyst Expulsion",
      "shortSubtitle": "1:01 · İkinci kristal, 35yd daha yürü",
      "stepBannerTitle": "Amethyst Expulsion",
      "startSec": 54.65,
      "endSec": 66.82,
      "fightTimeStartSec": 61,
      "fightTimeEndSec": 70,
      "bullets": [
        "Durduğu noktada ikinci bir kalıcı kristal çıkar.",
        "Aynı yönde 30–40 yard daha ilerleyin."
      ],
      "transcript": "Bir dakika birinci saniyede Amethyst Expulsion durduğu yerde ikinci bir kristal bırakır. Aynı yönde otuz ila kırk yard daha yürüyerek kristallerden uzaklaşın.",
      "captions": [
        {
          "startSec": 54.65,
          "endSec": 65.9,
          "text": "Bir dakika birinci saniyede Amethyst Expulsion durduğu yerde ikinci bir kristal bırakır. Aynı yönde otuz ila kırk yard daha yürüyerek kristallerden uzaklaşın."
        }
      ],
      "arrows": [
        {
          "fromX": 54,
          "fromY": 22,
          "toX": 72,
          "toY": 36,
          "tone": "gold",
          "dashed": false,
          "label": "35yd Daha İlerle!",
          "startU": 0.28,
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
          },
          "actors": {
            "cry2": {
              "visible": true,
              "opacity": 1
            }
          },
          "zones": [
            {
              "id": "c2",
              "kind": "circle",
              "x": 52,
              "y": 21,
              "r": 7.5,
              "tone": "purple",
              "label": "2. Kalıcı Kristal",
              "startU": 0.1,
              "endU": 0.95
            }
          ]
        },
        {
          "u": 0.78,
          "actors": {
            "boss": {
              "x": 72,
              "y": 36,
              "facingDeg": -35
            },
            "mt1": {
              "x": 78,
              "y": 30
            }
          }
        }
      ]
    },
    {
      "id": "loop",
      "index": 7,
      "title": "Döngü",
      "shortSubtitle": "Kristaller birikir · Eskilere yaklaşma",
      "stepBannerTitle": "Döngü",
      "startSec": 66.82,
      "endSec": 78.67,
      "fightTimeStartSec": 70,
      "fightTimeEndSec": 85,
      "bullets": [
        "İki Pulse, bir kristal, üç Breaker, ikinci kristal tekrar eder.",
        "Oda dolmadan bossu indirin."
      ],
      "transcript": "Döngü aynı ritimle tekrar eder: iki Pulse, kristal, üç Breaker ve yeni kristal. Eski kristaller kaybolmadığı için onlara asla yaklaşmayın.",
      "captions": [
        {
          "startSec": 66.82,
          "endSec": 77.76,
          "text": "Döngü aynı ritimle tekrar eder: iki Pulse, kristal, üç Breaker ve yeni kristal. Eski kristaller kaybolmadığı için onlara asla yaklaşmayın."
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
              "id": "cw",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 30,
              "tone": "purple",
              "dashed": true,
              "label": "Saat Yönü Yumuşak Enrage",
              "startU": 0.1,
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
      "shortSubtitle": "Arkada kal, iyileştir, swapla, yürü",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 78.67,
      "endSec": 87.96,
      "fightTimeStartSec": 85,
      "fightTimeEndSec": 85,
      "bullets": [
        "Tank A sırtı duvara; melee daima arkada.",
        "Geode Pulse’ları iyileştir, Breaker’da A–B–A swap.",
        "Her kristal sonrası aynı yönde duvar boyunca yürü."
      ],
      "transcript": "Özetle: Tank A duvara yaslanır, melee arkada kalır, her Breaker’da tank değişilir ve her kristal çıktığında duvar boyunca aynı yöne yürünür.",
      "captions": [
        {
          "startSec": 78.67,
          "endSec": 87.96,
          "text": "Özetle: Tank A duvara yaslanır, melee arkada kalır, her Breaker’da tank değişilir ve her kristal çıktığında duvar boyunca aynı yöne yürünür."
        }
      ],
      "summaryItems": [
        {
          "text": "Tank A sırtı duvara, melee arkada",
          "revealU": 0.06
        },
        {
          "text": "2 Geode Pulse için güçlü grup healing",
          "revealU": 0.32
        },
        {
          "text": "Crystal Breaker (0:40/50/60): A → B → A swap + Priest kalkan",
          "revealU": 0.58
        },
        {
          "text": "Her kristal sonrası aynı yönde duvar boyunca yürü",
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

export const BARROW_KHALITH_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "khalith-arrax",
  "raidId": "barrow",
  "bossName": "Khalith & Broodweaver Arrax",
  "biomeLabel": "Barrow Deeps · 4. Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-khalith.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-khalith-tr.mp3?v=3",
  "totalDurationSec": 98.71,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#khalith",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "spider",
      "label": "Arrax",
      "x": 50,
      "y": 34,
      "facingDeg": -90,
      "scale": 1.1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 26,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 44,
      "y": 38,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 41,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 56,
      "y": 38,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 46,
      "y": 32,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 44,
      "y": 62,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 56,
      "y": 62,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 37,
      "y": 68,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 50,
      "y": 72,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 63,
      "y": 68,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "khalith",
      "role": "add",
      "bossVariant": "spider",
      "label": "Khalith",
      "x": 50,
      "y": 50,
      "visible": true,
      "scale": 0.85,
      "opacity": 1
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Khalith the Dreadspinner",
      "shortSubtitle": "İki örümcek · Birlikte öldür",
      "stepBannerTitle": "Khalith the Dreadspinner",
      "startSec": 0,
      "endSec": 11.74,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Büyük örümcek Arrax sabit tanklanır.",
        "Küçük örümcek Khalith tek oyuncuyu kovalar.",
        "Biri ölünce diğeri ~10sn sonra enrage olur."
      ],
      "transcript": "Bu karşılaşmada iki örümcek vardır: sabit tanklanan Broodweaver Arrax ve rastgele oyuncuyu kovalayan Khalith. İkisini aynı anda öldürmelisiniz.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 10.82,
          "text": "Bu karşılaşmada iki örümcek vardır: sabit tanklanan Broodweaver Arrax ve rastgele oyuncuyu kovalayan Khalith. İkisini aynı anda öldürmelisiniz."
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
      "shortSubtitle": "Tank Arrax’ta, ranged 25–35yd güneyde",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 11.74,
      "endSec": 21.48,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Tek tank Arrax’ı sabit tutar, melee üstündedir.",
        "Ranged ve healerlar 25–35 yard güneyde bekler."
      ],
      "transcript": "Tek tank Arrax’ı yerinde tutar ve melee ona vurur. Ranged ile healerlar yirmi beş ila otuz beş yard güneyde toplanır.",
      "captions": [
        {
          "startSec": 11.74,
          "endSec": 20.57,
          "text": "Tek tank Arrax’ı yerinde tutar ve melee ona vurur. Ranged ile healerlar yirmi beş ila otuz beş yard güneyde toplanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1.12
          },
          "zones": [
            {
              "id": "south",
              "kind": "circle",
              "x": 50,
              "y": 66,
              "r": 10,
              "tone": "blue",
              "dashed": true,
              "label": "Ranged 25–35yd Güney",
              "startU": 0.25,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "fixate",
      "index": 3,
      "title": "Fixate",
      "shortSubtitle": "0:00 & 21sn · Khalith’i melee içinden geçir",
      "stepBannerTitle": "Fixate",
      "startSec": 21.48,
      "endSec": 34.39,
      "fightTimeStartSec": 2,
      "fightTimeEndSec": 22,
      "bullets": [
        "20sn boyunca tehdit tanımadan bir oyuncuyu kovalar.",
        "Hedeflenen oyuncu Khalith’i Arrax ve melee içinden kite’lar."
      ],
      "transcript": "Çekimden itibaren her yirmi bir saniyede Khalith bir oyuncuya kitlenip yirmi saniye kovalar. Tehdit tanımaz; hedef olduysanız onu melee ve Arrax içinden geçirerek kite’layın.",
      "captions": [
        {
          "startSec": 21.48,
          "endSec": 33.48,
          "text": "Çekimden itibaren her yirmi bir saniyede Khalith bir oyuncuya kitlenip yirmi saniye kovalar. Tehdit tanımaz; hedef olduysanız onu melee ve Arrax içinden geçirerek kite’layın."
        }
      ],
      "arrows": [
        {
          "fromX": 37,
          "fromY": 68,
          "toX": 50,
          "toY": 38,
          "tone": "gold",
          "dashed": true,
          "label": "Arrax & Melee İçinden Kite!",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1.18
          },
          "actors": {
            "r1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.72,
          "actors": {
            "r1": {
              "x": 59,
              "y": 44
            },
            "khalith": {
              "x": 52,
              "y": 40
            }
          }
        }
      ]
    },
    {
      "id": "slow",
      "index": 4,
      "title": "Yavaşlatmayı Koru",
      "shortSubtitle": "Tek oyuncu slow görevini üstlenir",
      "stepBannerTitle": "Yavaşlatmayı Koru",
      "startSec": 34.39,
      "endSec": 44.62,
      "fightTimeStartSec": 22,
      "fightTimeEndSec": 32,
      "bullets": [
        "Hamstring, Crippling Poison, Frost Shock, Wing Clip.",
        "Yavaşlatma düşerse Khalith hedefi yakalar."
      ],
      "transcript": "Hamstring, Crippling Poison veya Frost Shock ile Khalith’i sürekli yavaşlatın. Bir oyuncu bunu üstlenmeli ve asla düşürmemelidir.",
      "captions": [
        {
          "startSec": 34.39,
          "endSec": 43.7,
          "text": "Hamstring, Crippling Poison veya Frost Shock ile Khalith’i sürekli yavaşlatın. Bir oyuncu bunu üstlenmeli ve asla düşürmemelidir."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 31,
          "text": "Slow %100 Aktif Kalmalı (Hamstring/Frost Shock)",
          "tone": "blue",
          "startU": 0.15,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "khalith": {
              "glowing": "blue"
            }
          }
        }
      ]
    },
    {
      "id": "gallows",
      "index": 5,
      "title": "Coiled Gallows",
      "shortSubtitle": "Ağa yakalananı hemen kurtar",
      "stepBannerTitle": "Coiled Gallows",
      "startSec": 44.62,
      "endSec": 53.88,
      "fightTimeStartSec": 32,
      "fightTimeEndSec": 40,
      "bullets": [
        "Yakalanan oyuncu ağa sarılıp hareketsiz kalır.",
        "Yakındakiler ağı anında kırıp Arrax’a döner."
      ],
      "transcript": "Khalith sizi yakalarsa Coiled Gallows ağa hapseder. Yakındaki oyuncular hemen ağı kırıp ardından Arrax’a döner.",
      "captions": [
        {
          "startSec": 44.62,
          "endSec": 52.97,
          "text": "Khalith sizi yakalarsa Coiled Gallows ağa hapseder. Yakındaki oyuncular hemen ağı kırıp ardından Arrax’a döner."
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 44,
          "text": "Ağı Hemen Kır → Arrax’a Dön!",
          "tone": "danger",
          "startU": 0.18,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r1": {
              "rooted": true,
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "r1": {
              "rooted": false,
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "pierce",
      "index": 6,
      "title": "Dreadful Pierce",
      "shortSubtitle": "0:11 & ~15sn · 2sn tank darbesi",
      "stepBannerTitle": "Dreadful Pierce",
      "startSec": 53.88,
      "endSec": 64.49,
      "fightTimeStartSec": 11,
      "fightTimeEndSec": 26,
      "bullets": [
        "2sn cast sonrası tanka ~2.200 fiziksel vurur.",
        "Her birinde kalkan veya tank savunması hazır tutun."
      ],
      "transcript": "On birinci saniyede ve her on beş saniyede Arrax tanka yaklaşık iki bin iki yüzlük Dreadful Pierce vurur; her castte kalkan veya savunma açın.",
      "captions": [
        {
          "startSec": 53.88,
          "endSec": 63.58,
          "text": "On birinci saniyede ve her on beş saniyede Arrax tanka yaklaşık iki bin iki yüzlük Dreadful Pierce vurur; her castte kalkan veya savunma açın."
        }
      ],
      "castBar": {
        "spellName": "Dreadful Pierce",
        "durationSec": 2,
        "startU": 0.1,
        "endU": 0.5,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 50,
          "y": 18,
          "text": "-2.200 Fiziksel (Kalkan / CD)",
          "tone": "danger",
          "startU": 0.5,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 32,
            "zoom": 1.28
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
      "id": "blight",
      "index": 7,
      "title": "Ruinous Blight",
      "shortSubtitle": "0:20 & 25.5sn · Raid Nature + Poison",
      "stepBannerTitle": "Ruinous Blight",
      "startSec": 64.49,
      "endSec": 76.44,
      "fightTimeStartSec": 20,
      "fightTimeEndSec": 38,
      "bullets": [
        "Tüm raide ~1.700 Nature vurup poison bırakır.",
        "Hızlı dispel veya anti-venom kullanın (%57 hasar)."
      ],
      "transcript": "Yirminci saniyede ve her yirmi beş buçuk saniyede Ruinous Blight tüm raide bin yedi yüz vurup zehir bırakır. Zehirleri anında dispellemeniz şarttır.",
      "captions": [
        {
          "startSec": 64.49,
          "endSec": 75.53,
          "text": "Yirminci saniyede ve her yirmi beş buçuk saniyede Ruinous Blight tüm raide bin yedi yüz vurup zehir bırakır. Zehirleri anında dispellemeniz şarttır."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 56,
          "text": "Ruinous Blight (~1.7k) → Poison Dispel!",
          "tone": "emerald",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "r2",
          "tone": "emerald",
          "startU": 0.45,
          "endU": 0.85,
          "label": "Dispel / Anti-Venom"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1.1
          },
          "zones": [
            {
              "id": "rb",
              "kind": "ring",
              "x": 50,
              "y": 48,
              "r": 28,
              "tone": "emerald",
              "label": "Zehir %57 Hasar!",
              "startU": 0.15,
              "endU": 0.8
            }
          ]
        }
      ]
    },
    {
      "id": "together",
      "index": 8,
      "title": "Birlikte Öldür",
      "shortSubtitle": "Biri ölünce diğeri ~10sn’de enrage olur",
      "stepBannerTitle": "Birlikte Öldür",
      "startSec": 76.44,
      "endSec": 88.99,
      "fightTimeStartSec": 75,
      "fightTimeEndSec": 95,
      "bullets": [
        "Arrax’ın canı daha fazladır; ana odak ona gider.",
        "Khalith geçerken cleave yer; ikisini saniyeler içinde indirin."
      ],
      "transcript": "Örümceklerden biri ölürse diğeri yaklaşık on saniye sonra enrage olur. Ana hasarı daha canlı olan Arrax’a verin ve ikisini birkaç saniye arayla birlikte kesin.",
      "captions": [
        {
          "startSec": 76.44,
          "endSec": 88.08,
          "text": "Örümceklerden biri ölürse diğeri yaklaşık on saniye sonra enrage olur. Ana hasarı daha canlı olan Arrax’a verin ve ikisini birkaç saniye arayla birlikte kesin."
        }
      ],
      "healthBars": [
        {
          "title": "Broodweaver Arrax",
          "startPct": 22,
          "endPct": 5,
          "tone": "purple",
          "startU": 0.05,
          "endU": 0.48
        },
        {
          "title": "Khalith the Dreadspinner",
          "startPct": 18,
          "endPct": 5,
          "tone": "blue",
          "startU": 0.5,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 46,
            "zoom": 1.15
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 9,
      "title": "Savaş Özeti",
      "shortSubtitle": "Kite, slow, ağ, dispel, çift ölüm",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 88.99,
      "endSec": 98.71,
      "fightTimeStartSec": 95,
      "fightTimeEndSec": 95,
      "bullets": [
        "Arrax’ı sabit tankla, Khalith’i melee içinden kite’la.",
        "Slow hiç düşmesin; ağları kır ve Blight zehirlerini sil.",
        "İkisini aynı anda indir."
      ],
      "transcript": "Özetle: Arrax’ı yerinde tanklayın, Khalith’i sürekli yavaşlatıp melee içinden kite’layın, ağları kırıp zehirleri temizleyin ve iki örümceği birlikte öldürün.",
      "captions": [
        {
          "startSec": 88.99,
          "endSec": 98.71,
          "text": "Özetle: Arrax’ı yerinde tanklayın, Khalith’i sürekli yavaşlatıp melee içinden kite’layın, ağları kırıp zehirleri temizleyin ve iki örümceği birlikte öldürün."
        }
      ],
      "summaryItems": [
        {
          "text": "Arrax sabit tanklanır; ranged 25–35yd güneyde durur",
          "revealU": 0.06
        },
        {
          "text": "Fixate alan oyuncu Khalith’i melee içinden kite’lar",
          "revealU": 0.26
        },
        {
          "text": "Slow tek oyuncu sorumluluğunda asla düşmez",
          "revealU": 0.45
        },
        {
          "text": "Ağları hemen kır, Blight zehirlerini hızla temizle",
          "revealU": 0.65
        },
        {
          "text": "İki örümceği birkaç saniye arayla birlikte öldür",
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

export const BARROW_WELL_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "well-of-sorrow",
  "raidId": "barrow",
  "bossName": "Well of Sorrow",
  "biomeLabel": "Barrow Deeps · 5. Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-well-of-sorrow.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-well-tr.mp3?v=3",
  "totalDurationSec": 98.95,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#well",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "water-well",
      "label": "Well of Sorrow",
      "x": 50,
      "y": 38,
      "facingDeg": 90,
      "scale": 1.15,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 50,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 41,
      "y": 44,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 59,
      "y": 44,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 43,
      "y": 33,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 57,
      "y": 33,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 30,
      "y": 54,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 34,
      "y": 62,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 26,
      "y": 44,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 24,
      "y": 58,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 32,
      "y": 70,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "t1",
      "role": "add",
      "label": "Tear",
      "x": 38,
      "y": 40,
      "visible": false,
      "scale": 0.6,
      "opacity": 0
    },
    {
      "id": "t2",
      "role": "add",
      "label": "Tear",
      "x": 35,
      "y": 52,
      "visible": false,
      "scale": 0.6,
      "opacity": 0
    },
    {
      "id": "t3",
      "role": "add",
      "label": "Tear",
      "x": 42,
      "y": 60,
      "visible": false,
      "scale": 0.6,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Well of Sorrow",
      "shortSubtitle": "Sabit boss · Tek tank · 5:00 Enrage",
      "stepBannerTitle": "Well of Sorrow",
      "startSec": 0,
      "endSec": 9.94,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Boss hareket etmez, tek tank tutar.",
        "5 dakika sonunda enrage olur.",
        "Tüm savaş Power Overwhelming etrafında döner."
      ],
      "transcript": "Well of Sorrow tek tanklı ve beş dakika enrage süreli sabit bir bosstur. Savaşın ana mekaniği Power Overwhelming buffıdır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.02,
          "text": "Well of Sorrow tek tanklı ve beş dakika enrage süreli sabit bir bosstur. Savaşın ana mekaniği Power Overwhelming buffıdır."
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
      "shortSubtitle": "Melee kuyu çevresi, ranged 20–35yd batı",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 9.94,
      "endSec": 22.49,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Melee kuyu çevresinde gevşek dizilir (arkasına geçip LoS bozma!).",
        "Ranged ve healerlar 20–35 yard batıda 5 yard ayrı durur."
      ],
      "transcript": "Melee kuyu etrafında gevşek yayılır; arkasındaki sütunlara geçmeyin yoksa healer görüşünden çıkarsınız. Ranged ve healerlar batıda beş yard ayrık durur.",
      "captions": [
        {
          "startSec": 9.94,
          "endSec": 21.58,
          "text": "Melee kuyu etrafında gevşek yayılır; arkasındaki sütunlara geçmeyin yoksa healer görüşünden çıkarsınız. Ranged ve healerlar batıda beş yard ayrık durur."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 17,
          "text": "Kuyu arkasında LoS bozma!",
          "tone": "danger",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 44,
            "y": 48,
            "zoom": 1.15
          },
          "zones": [
            {
              "id": "wr",
              "kind": "circle",
              "x": 29,
              "y": 57,
              "r": 9.5,
              "tone": "blue",
              "dashed": true,
              "label": "Batı 20–35yd Spread",
              "startU": 0.2,
              "endU": 0.92
            }
          ]
        }
      ]
    },
    {
      "id": "power",
      "index": 3,
      "title": "Power Overwhelming",
      "shortSubtitle": "0:11 & 30sn · 3 kişi · Bedava büyü + Frost darbe",
      "stepBannerTitle": "Power Overwhelming",
      "startSec": 22.49,
      "endSec": 35.35,
      "fightTimeStartSec": 11,
      "fightTimeEndSec": 25,
      "bullets": [
        "Vaelastrasz gibi bedava büyü ve artan haste verir.",
        "Her 3sn yeni stack + çevredekilere Frost vurur.",
        "Taşıyıcılar birbirinden ayrı durur."
      ],
      "transcript": "On birinci saniyede ve her otuz saniyede üç oyuncu Power Overwhelming alır. Büyüleriniz bedava olur fakat her üç saniyede çevrenize Frost vurur; mutlaka ayrı durun.",
      "captions": [
        {
          "startSec": 22.49,
          "endSec": 34.44,
          "text": "On birinci saniyede ve her otuz saniyede üç oyuncu Power Overwhelming alır. Büyüleriniz bedava olur fakat her üç saniyede çevrenize Frost vurur; mutlaka ayrı durun."
        }
      ],
      "popups": [
        {
          "x": 28,
          "y": 36,
          "text": "Power Overwhelming (3 Kişi · 5yd Ayrıl!)",
          "tone": "blue",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r1": {
              "glowing": "blue"
            },
            "r2": {
              "glowing": "blue"
            },
            "m1": {
              "glowing": "blue"
            }
          }
        }
      ]
    },
    {
      "id": "hold",
      "index": 4,
      "title": "Tut ve Temizle",
      "shortSubtitle": "~18 stackte temizle · %20 altı Warrior Execute",
      "stepBannerTitle": "Tut ve Temizle",
      "startSec": 35.35,
      "endSec": 46.68,
      "fightTimeStartSec": 25,
      "fightTimeEndSec": 40,
      "bullets": [
        "Healerlar dayanabildiği kadar taşı, ~18 stackte havuzda sil.",
        "%20 altında Warriorlar bırakmaz ve sınırsız Execute atar."
      ],
      "transcript": "Healerlar yetiştikçe buffı tutun ve yaklaşık on sekiz stackte temizleyin. Yüzde yirmi altında Warriorlar bu buffı tutarak kesintisiz Execute spamlar.",
      "captions": [
        {
          "startSec": 35.35,
          "endSec": 45.77,
          "text": "Healerlar yetiştikçe buffı tutun ve yaklaşık on sekiz stackte temizleyin. Yüzde yirmi altında Warriorlar bu buffı tutarak kesintisiz Execute spamlar."
        }
      ],
      "healthBars": [
        {
          "title": "Power Stack Eşiği",
          "startPct": 30,
          "endPct": 90,
          "thresholdPct": 75,
          "thresholdLabel": "~18 Stack: Temizle",
          "tone": "blue",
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
      "id": "tears",
      "index": 5,
      "title": "Corrupted Tears",
      "shortSubtitle": "0:30 & 40sn · Batıda 3 add",
      "stepBannerTitle": "Corrupted Tears",
      "startSec": 46.68,
      "endSec": 56.35,
      "fightTimeStartSec": 30,
      "fightTimeEndSec": 42,
      "bullets": [
        "Kuyunun batısında 3 Corrupted Tear doğar.",
        "Tank üçünü de toplar; raid ayrı ayrı keser."
      ],
      "transcript": "Otuzuncu saniyede ve her kırk saniyede batıda üç Corrupted Tear doğar. Tank üçünü yakalar ve raid onları keser.",
      "captions": [
        {
          "startSec": 46.68,
          "endSec": 55.44,
          "text": "Otuzuncu saniyede ve her kırk saniyede batıda üç Corrupted Tear doğar. Tank üçünü yakalar ve raid onları keser."
        }
      ],
      "popups": [
        {
          "x": 38,
          "y": 32,
          "text": "3 Corrupted Tear → Tank Toplar!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "t1": {
              "visible": true,
              "opacity": 1
            },
            "t2": {
              "visible": true,
              "opacity": 1
            },
            "t3": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "puddles",
      "index": 6,
      "title": "Fel Havuzları",
      "shortSubtitle": "İçine gir: Power temizlenir · Ayrı kes",
      "stepBannerTitle": "Fel Havuzları",
      "startSec": 56.35,
      "endSec": 69.7,
      "fightTimeStartSec": 42,
      "fightTimeEndSec": 54,
      "bullets": [
        "Ölen her Tear yerde tek kullanımlık yeşil havuz bırakır.",
        "Bir havuz bir oyuncuyu temizler; değen havuzlar birlikte silinir!"
      ],
      "transcript": "Her Tear öldüğünde yeşil bir havuz bırakır. İçine girmek Power buffınızı temizler ancak havuzu tüketir. Birbirine değen havuzlar yok olur, bu yüzden addleri ayrı kesin.",
      "captions": [
        {
          "startSec": 56.35,
          "endSec": 68.78,
          "text": "Her Tear öldüğünde yeşil bir havuz bırakır. İçine girmek Power buffınızı temizler ancak havuzu tüketir. Birbirine değen havuzlar yok olur, bu yüzden addleri ayrı kesin."
        }
      ],
      "arrows": [
        {
          "fromX": 26,
          "fromY": 44,
          "toX": 38,
          "toY": 40,
          "tone": "emerald",
          "dashed": true,
          "label": "1 Havuz = 1 Temizlik",
          "startU": 0.28,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "p1",
              "kind": "circle",
              "x": 38,
              "y": 40,
              "r": 3.2,
              "tone": "emerald",
              "fillOpacity": 0.75,
              "startU": 0.1,
              "endU": 0.95
            },
            {
              "id": "p2",
              "kind": "circle",
              "x": 35,
              "y": 52,
              "r": 3.2,
              "tone": "emerald",
              "fillOpacity": 0.75,
              "startU": 0.1,
              "endU": 0.95
            },
            {
              "id": "p3",
              "kind": "circle",
              "x": 42,
              "y": 60,
              "r": 3.2,
              "tone": "emerald",
              "fillOpacity": 0.75,
              "startU": 0.1,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "flood",
      "index": 7,
      "title": "Merciless Flood",
      "shortSubtitle": "0:23 & ~28sn · 2sn raid Frost",
      "stepBannerTitle": "Merciless Flood",
      "startSec": 69.7,
      "endSec": 80.21,
      "fightTimeStartSec": 23,
      "fightTimeEndSec": 35,
      "bullets": [
        "2sn cast sonrası tüm raide ~1.300 Frost vurur.",
        "Vurmadan önce herkesin canını doldurun."
      ],
      "transcript": "Yirmi üçüncü saniyede ve her yirmi sekiz saniyede Merciless Flood tüm raide bin üç yüz Frost vurur. Öncesinde grubu dolu tutun.",
      "captions": [
        {
          "startSec": 69.7,
          "endSec": 79.3,
          "text": "Yirmi üçüncü saniyede ve her yirmi sekiz saniyede Merciless Flood tüm raide bin üç yüz Frost vurur. Öncesinde grubu dolu tutun."
        }
      ],
      "castBar": {
        "spellName": "Merciless Flood",
        "durationSec": 2,
        "startU": 0.1,
        "endU": 0.5,
        "tone": "blue"
      },
      "popups": [
        {
          "x": 50,
          "y": 54,
          "text": "Tüm Raid: ~1.300 Frost",
          "tone": "blue",
          "startU": 0.5,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "mf",
              "kind": "ring",
              "x": 50,
              "y": 38,
              "r": 28,
              "tone": "blue",
              "label": "Önceden Doldur",
              "startU": 0.18,
              "endU": 0.85
            }
          ]
        }
      ]
    },
    {
      "id": "press",
      "index": 8,
      "title": "Hydraulic Press",
      "shortSubtitle": "Her ~18sn · Tank ~2.700 Frost",
      "stepBannerTitle": "Hydraulic Press",
      "startSec": 80.21,
      "endSec": 90.02,
      "fightTimeStartSec": 18,
      "fightTimeEndSec": 30,
      "bullets": [
        "Tanka ~2.700 Frost vurur.",
        "Power taşıyıcıları tanktan uzak tutun."
      ],
      "transcript": "Her on sekiz saniyede Hydraulic Press tanka yaklaşık iki bin yedi yüz vurur. Power taşıyanlar tanka yaklaşmamalıdır.",
      "captions": [
        {
          "startSec": 80.21,
          "endSec": 89.11,
          "text": "Her on sekiz saniyede Hydraulic Press tanka yaklaşık iki bin yedi yüz vurur. Power taşıyanlar tanka yaklaşmamalıdır."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 56,
          "text": "Hydraulic Press (~2.700 Tank)",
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
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.9,
          "actors": {
            "mt1": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 9,
      "title": "Savaş Özeti",
      "shortSubtitle": "Yayıl, Tearları ayrı kes, havuzda sil, 5:00",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 90.02,
      "endSec": 98.95,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 60,
      "bullets": [
        "5 yard yayıl; kuyu arkasında LoS bozma.",
        "Tearları ayrı kes, ~18 stackte havuzda Power sil.",
        "5:00 enrage öncesi bossu bitir."
      ],
      "transcript": "Özetle: Ayrı durun, Tearları birbirinden uzak kesin, on sekiz stackte yeşil havuzda buffınızı silin ve beş dakika dolmadan bossu öldürün.",
      "captions": [
        {
          "startSec": 90.02,
          "endSec": 98.95,
          "text": "Özetle: Ayrı durun, Tearları birbirinden uzak kesin, on sekiz stackte yeşil havuzda buffınızı silin ve beş dakika dolmadan bossu öldürün."
        }
      ],
      "summaryItems": [
        {
          "text": "5 yard ayrı dur; kuyu arkasında LoS bozma",
          "revealU": 0.06
        },
        {
          "text": "Power Overwhelming ~18 stackte havuzda sil",
          "revealU": 0.26
        },
        {
          "text": "%20 altında Warriorlar Execute spamlar",
          "revealU": 0.45
        },
        {
          "text": "3 Tear’ı ayrı kes (değen havuzlar silinir)",
          "revealU": 0.65
        },
        {
          "text": "5:00 enrage öncesi bossu bitir",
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

export const BARROW_DELLYNAR_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "dellynar-songwood",
  "raidId": "barrow",
  "bossName": "Del'lynar Songwood",
  "biomeLabel": "Barrow Deeps · 6. Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-dellynar.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-dellynar-tr.mp3?v=3",
  "totalDurationSec": 97.2,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#dellynar",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "moon-priestess",
      "label": "Del'lynar",
      "x": 50,
      "y": 48,
      "facingDeg": -90,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 50,
      "y": 40,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 50,
      "y": 56,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 43,
      "y": 46,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 42,
      "y": 50,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 43,
      "y": 54,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 58,
      "y": 45,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 58,
      "y": 52,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 61,
      "y": 46,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 62,
      "y": 50,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 61,
      "y": 54,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "im1",
      "role": "add",
      "label": "Kopya",
      "x": 38,
      "y": 36,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    },
    {
      "id": "im2",
      "role": "add",
      "label": "Kopya",
      "x": 62,
      "y": 36,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    },
    {
      "id": "im3",
      "role": "add",
      "label": "Kopya",
      "x": 38,
      "y": 60,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    },
    {
      "id": "im4",
      "role": "add",
      "label": "Kopya",
      "x": 62,
      "y": 60,
      "visible": false,
      "scale": 0.65,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Del'lynar Songwood",
      "shortSubtitle": "4 Arcane Image · %9’da biter",
      "stepBannerTitle": "Del'lynar Songwood",
      "startSec": 0,
      "endSec": 10.15,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Hasar almayan 4 Arcane Image ile savaşır.",
        "Orbları blokla, duvarından kaç, %9’a indir."
      ],
      "transcript": "Del’lynar Songwood dört ölümsüz Arcane Image kullanan bir büyücüdür. Orbları bloklayın, duvarından kaçın ve onu yüzde dokuza indirin.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.24,
          "text": "Del’lynar Songwood dört ölümsüz Arcane Image kullanan bir büyücüdür. Orbları bloklayın, duvarından kaçın ve onu yüzde dokuza indirin."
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
      "shortSubtitle": "Melee bir yanda, ranged karşı yanda",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 10.15,
      "endSec": 22.68,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "İki tank; herkes bossun hemen yanında sıkı toplanır.",
        "Bir yanda en az 3 melee, diğer yanda en az 3 ranged/healer."
      ],
      "transcript": "İki tankla oynanır. Melee bir yanda, ranged ve healerlar ise birkaç yard mesafede karşı yanda sıkı durur; her iki tarafta en az üç oyuncu olmalıdır.",
      "captions": [
        {
          "startSec": 10.15,
          "endSec": 21.77,
          "text": "İki tankla oynanır. Melee bir yanda, ranged ve healerlar ise birkaç yard mesafede karşı yanda sıkı durur; her iki tarafta en az üç oyuncu olmalıdır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1.25
          },
          "zones": [
            {
              "id": "mg",
              "kind": "circle",
              "x": 42.5,
              "y": 50,
              "r": 4.5,
              "tone": "danger",
              "dashed": true,
              "label": "Melee (3+)",
              "startU": 0.2,
              "endU": 0.95
            },
            {
              "id": "rg",
              "kind": "circle",
              "x": 60.5,
              "y": 50,
              "r": 5,
              "tone": "blue",
              "dashed": true,
              "label": "Ranged (3+)",
              "startU": 0.2,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "orb",
      "index": 3,
      "title": "Arcane Orb",
      "shortSubtitle": "4 şarj · Yolundaki her oyuncu birini alır",
      "stepBannerTitle": "Arcane Orb",
      "startSec": 22.68,
      "endSec": 35.74,
      "fightTimeStartSec": 23,
      "fightTimeEndSec": 32,
      "bullets": [
        "0:23’te başlar; tanka 3.5sn cast eder.",
        "Yolundaki her oyuncu ~900 alıp 1 şarj siler.",
        "3 kişi bloklarsa ~1.300; kimse yoksa 4 katı!"
      ],
      "transcript": "Yirmi üçüncü saniyeden itibaren tanka dört şarjlı Arcane Orb atar. İçinden geçtiği her oyuncu dokuz yüz alıp bir şarj düşürür; üç kişi bloklarsa patlama minimuma iner.",
      "captions": [
        {
          "startSec": 22.68,
          "endSec": 34.82,
          "text": "Yirmi üçüncü saniyeden itibaren tanka dört şarjlı Arcane Orb atar. İçinden geçtiği her oyuncu dokuz yüz alıp bir şarj düşürür; üç kişi bloklarsa patlama minimuma iner."
        }
      ],
      "castBar": {
        "spellName": "Arcane Orb (4 Şarj)",
        "durationSec": 3.5,
        "startU": 0.1,
        "endU": 0.65,
        "tone": "purple"
      },
      "popups": [
        {
          "x": 50,
          "y": 28,
          "text": "3 Oyuncu Bloklasın = ~1.300 (Yoksa 4 Katı!)",
          "tone": "purple",
          "startU": 0.35,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1.2
          }
        }
      ]
    },
    {
      "id": "block",
      "index": 4,
      "title": "Orbu Blokla",
      "shortSubtitle": "Tank 1 melee içinden · Tank 2 ranged içinden",
      "stepBannerTitle": "Orbu Blokla",
      "startSec": 35.74,
      "endSec": 47.93,
      "fightTimeStartSec": 32,
      "fightTimeEndSec": 45,
      "bullets": [
        "Cast başlayınca tank 20 yard bir grubun içinden koşar.",
        "Arcane Vulnerability 30sn sürer; her Orb sonrası tank swap!"
      ],
      "transcript": "Cast başlayınca birinci tank melee grubunun, sonraki Orbda ikinci tank ranged grubunun içinden yirmi yard koşar. Her Orb sonrası diğer tank hemen tauntlar.",
      "captions": [
        {
          "startSec": 35.74,
          "endSec": 47.02,
          "text": "Cast başlayınca birinci tank melee grubunun, sonraki Orbda ikinci tank ranged grubunun içinden yirmi yard koşar. Her Orb sonrası diğer tank hemen tauntlar."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 40,
          "toX": 30,
          "toY": 50,
          "tone": "gold",
          "label": "Tank 1: Melee İçinden!",
          "startU": 0.1,
          "endU": 0.5
        },
        {
          "fromX": 50,
          "fromY": 56,
          "toX": 72,
          "toY": 50,
          "tone": "blue",
          "label": "Tank 2: Ranged İçinden!",
          "startU": 0.52,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0.35,
          "actors": {
            "mt1": {
              "x": 31,
              "y": 50,
              "glowing": "gold"
            }
          }
        },
        {
          "u": 0.8,
          "actors": {
            "mt1": {
              "x": 50,
              "y": 56,
              "glowing": null
            },
            "ot1": {
              "x": 71,
              "y": 50,
              "glowing": "blue"
            }
          }
        }
      ]
    },
    {
      "id": "images",
      "index": 5,
      "title": "Arcane Images",
      "shortSubtitle": "Her 22sn · Kopyalardan 8 yard kaç",
      "stepBannerTitle": "Arcane Images",
      "startSec": 47.93,
      "endSec": 59.52,
      "fightTimeStartSec": 45,
      "fightTimeEndSec": 55,
      "bullets": [
        "Orblardan hemen sonra 4 kopya oyunculara ışınlanır.",
        "2sn sonra 8 yard içine Arcane Cascade vurur."
      ],
      "transcript": "Yaklaşık her yirmi iki saniyede dört kopya oyuncuların üstüne ışınlanıp iki saniye sonra sekiz yardlık alanda patlar. Hemen sekiz yard uzaklaşın.",
      "captions": [
        {
          "startSec": 47.93,
          "endSec": 58.61,
          "text": "Yaklaşık her yirmi iki saniyede dört kopya oyuncuların üstüne ışınlanıp iki saniye sonra sekiz yardlık alanda patlar. Hemen sekiz yard uzaklaşın."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 26,
          "text": "Kopya İnerse 8yd Uzaklaş!",
          "tone": "blue",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "im1": {
              "visible": true,
              "opacity": 1
            },
            "im2": {
              "visible": true,
              "opacity": 1
            },
            "im3": {
              "visible": true,
              "opacity": 1
            },
            "im4": {
              "visible": true,
              "opacity": 1
            }
          },
          "zones": [
            {
              "id": "z1",
              "kind": "circle",
              "x": 38,
              "y": 36,
              "r": 6.5,
              "tone": "blue",
              "startU": 0.2,
              "endU": 0.9
            },
            {
              "id": "z2",
              "kind": "circle",
              "x": 62,
              "y": 36,
              "r": 6.5,
              "tone": "blue",
              "startU": 0.2,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "tempest",
      "index": 6,
      "title": "Runic Tempest",
      "shortSubtitle": "Tek vuruş · Yerinde kal",
      "stepBannerTitle": "Runic Tempest",
      "startSec": 59.52,
      "endSec": 68.16,
      "fightTimeStartSec": 55,
      "fightTimeEndSec": 62,
      "bullets": [
        "1sn sonra 5 yard içine ~400 vurur.",
        "Tek seferliktir; hareket etmenize gerek yok."
      ],
      "transcript": "Runic Tempest bir oyuncuya sadece bir kez yaklaşık dört yüz vurur. Yerinizde sabit kalabilirsiniz.",
      "captions": [
        {
          "startSec": 59.52,
          "endSec": 67.25,
          "text": "Runic Tempest bir oyuncuya sadece bir kez yaklaşık dört yüz vurur. Yerinizde sabit kalabilirsiniz."
        }
      ],
      "popups": [
        {
          "x": 60,
          "y": 40,
          "text": "Runic Tempest (~400) — Yerinde Kal",
          "tone": "emerald",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "im1": {
              "visible": false,
              "opacity": 0
            },
            "im2": {
              "visible": false,
              "opacity": 0
            },
            "im3": {
              "visible": false,
              "opacity": 0
            },
            "im4": {
              "visible": false,
              "opacity": 0
            }
          }
        }
      ]
    },
    {
      "id": "advance",
      "index": 7,
      "title": "Inexorable Advance",
      "shortSubtitle": "0:47 & 67sn · Karşı duvara koş",
      "stepBannerTitle": "Inexorable Advance",
      "startSec": 68.16,
      "endSec": 79.34,
      "fightTimeStartSec": 47,
      "fightTimeEndSec": 65,
      "bullets": [
        "Boss bir kenara geçip 5’li duvar kurar.",
        "3 adım boyunca her 10 yardı ~3.100 ezer.",
        "Daima karşı duvarın hemen önünde durur; oraya koşun!"
      ],
      "transcript": "Kırk yedinci saniyede boss bir kenara ışınlanıp beşli bir duvar oluşturur ve üç adımda karşıya yürür. Tüm raid en uzak karşı duvara koşup bekler.",
      "captions": [
        {
          "startSec": 68.16,
          "endSec": 78.43,
          "text": "Kırk yedinci saniyede boss bir kenara ışınlanıp beşli bir duvar oluşturur ve üç adımda karşıya yürür. Tüm raid en uzak karşı duvara koşup bekler."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 48,
          "toX": 50,
          "toY": 82,
          "tone": "gold",
          "strokeWidth": 0.68,
          "label": "Karşı Duvara Koş!",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 50,
            "zoom": 1.05
          },
          "actors": {
            "boss": {
              "x": 50,
              "y": 18
            },
            "im1": {
              "visible": true,
              "opacity": 1,
              "x": 34,
              "y": 18
            },
            "im2": {
              "visible": true,
              "opacity": 1,
              "x": 42,
              "y": 18
            },
            "im3": {
              "visible": true,
              "opacity": 1,
              "x": 58,
              "y": 18
            },
            "im4": {
              "visible": true,
              "opacity": 1,
              "x": 66,
              "y": 18
            }
          },
          "zones": [
            {
              "id": "wall",
              "kind": "circle",
              "x": 50,
              "y": 34,
              "r": 10,
              "tone": "danger",
              "label": "3 Adım (~3.100)",
              "startU": 0.25,
              "endU": 0.88
            }
          ]
        },
        {
          "u": 0.72,
          "actors": {
            "m1": {
              "x": 44,
              "y": 80
            },
            "m2": {
              "x": 50,
              "y": 82
            },
            "m3": {
              "x": 56,
              "y": 80
            },
            "r1": {
              "x": 46,
              "y": 84
            },
            "r2": {
              "x": 54,
              "y": 84
            }
          }
        }
      ]
    },
    {
      "id": "timestop",
      "index": 8,
      "title": "Time Stop (%9 Zafer)",
      "shortSubtitle": "12sn stun sonrası portal açıp gider",
      "stepBannerTitle": "Time Stop (%9 Zafer)",
      "startSec": 79.34,
      "endSec": 87.29,
      "fightTimeStartSec": 120,
      "fightTimeEndSec": 132,
      "bullets": [
        "%9 canda herkes 12sn stunlanır.",
        "Portal açıp çekilir ve savaş kazanılır."
      ],
      "transcript": "Yüzde dokuza indiğinde herkesi on iki saniye dondurur, portal açıp ayrılır ve savaş kazanılır.",
      "captions": [
        {
          "startSec": 79.34,
          "endSec": 86.38,
          "text": "Yüzde dokuza indiğinde herkesi on iki saniye dondurur, portal açıp ayrılır ve savaş kazanılır."
        }
      ],
      "healthBars": [
        {
          "title": "Del'lynar Songwood",
          "startPct": 16,
          "endPct": 9,
          "thresholdPct": 9,
          "thresholdLabel": "%9: Time Stop!",
          "tone": "blue",
          "startU": 0.05,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "glowing": "blue"
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 9,
      "title": "Savaş Özeti",
      "shortSubtitle": "3 kişi blokla · Karşı duvara koş · %9",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 87.29,
      "endSec": 97.2,
      "fightTimeStartSec": 132,
      "fightTimeEndSec": 132,
      "bullets": [
        "Melee bir yanda, ranged karşı yanda: 3 kişi Orbu bloklar.",
        "Her Orb sonrası swap; kopyalardan 8yd kaç.",
        "Duvarda karşı duvara koş ve %9’a indir."
      ],
      "transcript": "Özetle: Her Orbda üç kişi içinden geçsin ve tank değişsin, kopyalardan sekiz yard kaçın, duvarda karşı duvara koşun ve bossu yüzde dokuza indirin.",
      "captions": [
        {
          "startSec": 87.29,
          "endSec": 97.2,
          "text": "Özetle: Her Orbda üç kişi içinden geçsin ve tank değişsin, kopyalardan sekiz yard kaçın, duvarda karşı duvara koşun ve bossu yüzde dokuza indirin."
        }
      ],
      "summaryItems": [
        {
          "text": "Melee bir yanda (3+), ranged karşı yanda (3+)",
          "revealU": 0.06
        },
        {
          "text": "Her Orbda tank 20yd bir grubun içinden koşup sonra swaplar",
          "revealU": 0.26
        },
        {
          "text": "Kopya üstüne inince 8 yard uzaklaş",
          "revealU": 0.45
        },
        {
          "text": "Runic Tempest tek vuruş: sabit kal",
          "revealU": 0.65
        },
        {
          "text": "Inexorable Advance duvarında karşı duvara koş · %9 zafer!",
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

export const BARROW_RAVUS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "ravus-darlissa",
  "raidId": "barrow",
  "bossName": "Ravus and Darlissa",
  "biomeLabel": "Barrow Deeps · 7. Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-ravus.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-ravus-tr.mp3?v=3",
  "totalDurationSec": 106.68,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#ravus",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "demon-elf",
      "label": "Ravus",
      "x": 30,
      "y": 48,
      "facingDeg": 180,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 24,
      "y": 48,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 76,
      "y": 48,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 64,
      "y": 42,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 63,
      "y": 48,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 64,
      "y": 54,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 50,
      "y": 56,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 50,
      "y": 63,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 36,
      "y": 42,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 37,
      "y": 48,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 36,
      "y": 54,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "darlissa",
      "role": "add",
      "bossVariant": "demon-elf",
      "label": "Darlissa",
      "x": 70,
      "y": 48,
      "visible": true,
      "scale": 0.95,
      "opacity": 1
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Ravus and Darlissa",
      "shortSubtitle": "İki iblis · Tek ortak can barı",
      "stepBannerTitle": "Ravus and Darlissa",
      "startSec": 0,
      "endSec": 10.85,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "İki boss tek can barını paylaşır.",
        "Onları 40+ yard ayrı tutun, hasarı bölün, charmları kırın."
      ],
      "transcript": "Ravus ve Darlissa tek bir ortak can barı paylaşan iki iblistir. Onları ayrı tutun, hasarı bölün ve büyülenmiş oyuncuları hemen kurtarın.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.94,
          "text": "Ravus ve Darlissa tek bir ortak can barı paylaşan iki iblistir. Onları ayrı tutun, hasarı bölün ve büyülenmiş oyuncuları hemen kurtarın."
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
      "shortSubtitle": "Ayrı platformlar · Healerlar ortada",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 10.85,
      "endSec": 24.34,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "Ravus sol platforma, Darlissa sağ platforma çekilir.",
        "Fiziksel hasar birine, casterlar diğerine gider.",
        "Healerlar ortada durur (iki Novadan da uzak)."
      ],
      "transcript": "Her tank bir bossu karşılıklı platformlara çeker. Fiziksel hasar birine, büyücüler diğerine gider. Healerlar ise odanın ortasında, her iki Novadan da uzakta durur.",
      "captions": [
        {
          "startSec": 10.85,
          "endSec": 23.42,
          "text": "Her tank bir bossu karşılıklı platformlara çeker. Fiziksel hasar birine, büyücüler diğerine gider. Healerlar ise odanın ortasında, her iki Novadan da uzakta durur."
        }
      ],
      "arrows": [
        {
          "fromX": 44,
          "fromY": 28,
          "toX": 30,
          "toY": 48,
          "tone": "gold",
          "label": "Ravus (Caster)",
          "startU": 0.1,
          "endU": 0.7
        },
        {
          "fromX": 56,
          "fromY": 28,
          "toX": 70,
          "toY": 48,
          "tone": "danger",
          "label": "Darlissa (Fiziksel)",
          "startU": 0.1,
          "endU": 0.7
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 48,
            "zoom": 1.05
          },
          "zones": [
            {
              "id": "hm",
              "kind": "circle",
              "x": 50,
              "y": 60,
              "r": 6.5,
              "tone": "emerald",
              "dashed": true,
              "label": "Healerlar Ortada",
              "startU": 0.3,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "crazed",
      "index": 3,
      "title": "Love Crazed",
      "shortSubtitle": "Bossları daima 40+ yard ayrı tut",
      "stepBannerTitle": "Love Crazed",
      "startSec": 24.34,
      "endSec": 35.95,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "15 yard yaklaşırlarsa +%50 hız ve +300 vuruş alırlar.",
        "Başta 20yd aralıklıdırlar; hemen ayırın."
      ],
      "transcript": "İki boss on beş yard yaklaşırsa çılgına dönüp yüzde elli hızlı ve üç yüz fazla vururlar. Başlangıçtan itibaren en az kırk yard ayrı tutun.",
      "captions": [
        {
          "startSec": 24.34,
          "endSec": 35.04,
          "text": "İki boss on beş yard yaklaşırsa çılgına dönüp yüzde elli hızlı ve üç yüz fazla vururlar. Başlangıçtan itibaren en az kırk yard ayrı tutun."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 34,
          "text": "40+ yd Ayrı Tut! (<15yd = Love Crazed)",
          "tone": "danger",
          "startU": 0.18,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "ravish",
      "index": 4,
      "title": "Ravish",
      "shortSubtitle": "Her ~13sn · Tanklara ~2.500 darbe",
      "stepBannerTitle": "Ravish",
      "startSec": 35.95,
      "endSec": 46.56,
      "fightTimeStartSec": 13,
      "fightTimeEndSec": 26,
      "bullets": [
        "İki boss da kendi tankına ~2.500 vurur.",
        "0:25’ten önce iki tankı da full tutun; charm healerı alabilir."
      ],
      "transcript": "Her on üç saniyede iki boss kendi tankına yaklaşık iki bin beş yüzlük Ravish vurur. İlk charm öncesi iki tankın da canını dolu tutun.",
      "captions": [
        {
          "startSec": 35.95,
          "endSec": 45.65,
          "text": "Her on üç saniyede iki boss kendi tankına yaklaşık iki bin beş yüzlük Ravish vurur. İlk charm öncesi iki tankın da canını dolu tutun."
        }
      ],
      "popups": [
        {
          "x": 26,
          "y": 38,
          "text": "-2.500 Ravish",
          "tone": "danger",
          "startU": 0.2,
          "endU": 0.8
        },
        {
          "x": 74,
          "y": 38,
          "text": "-2.500 Ravish",
          "tone": "danger",
          "startU": 0.2,
          "endU": 0.8
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "glowing": "crimson"
            },
            "ot1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.9,
          "actors": {
            "mt1": {
              "glowing": null
            },
            "ot1": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "nova",
      "index": 5,
      "title": "Passion Nova",
      "shortSubtitle": "Her ~20sn · 30yd AoE (~950)",
      "stepBannerTitle": "Passion Nova",
      "startSec": 46.56,
      "endSec": 59.28,
      "fightTimeStartSec": 20,
      "fightTimeEndSec": 32,
      "bullets": [
        "Her boss 30 yard içine ~950 vurur.",
        "Ortadaki healerlar ikisini de yemez."
      ],
      "transcript": "Her yirmi saniyede gelen Passion Nova otuz yard içine dokuz yüz elli vurur. Bosslar uzak olduğu için herkes sadece tek Nova alır, ortadaki healerlar hiç almaz.",
      "captions": [
        {
          "startSec": 46.56,
          "endSec": 58.37,
          "text": "Her yirmi saniyede gelen Passion Nova otuz yard içine dokuz yüz elli vurur. Bosslar uzak olduğu için herkes sadece tek Nova alır, ortadaki healerlar hiç almaz."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 50,
          "text": "Ortadaki Healerlar Hiç Nova Yemez!",
          "tone": "emerald",
          "startU": 0.25,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "n1",
              "kind": "ring",
              "x": 30,
              "y": 48,
              "r": 17,
              "tone": "purple",
              "label": "30yd Nova",
              "startU": 0.15,
              "endU": 0.88
            },
            {
              "id": "n2",
              "kind": "ring",
              "x": 70,
              "y": 48,
              "r": 17,
              "tone": "danger",
              "label": "30yd Nova",
              "startU": 0.15,
              "endU": 0.88
            }
          ]
        }
      ]
    },
    {
      "id": "bang",
      "index": 6,
      "title": "Out With a Bang",
      "shortSubtitle": "0:15 & 30sn · Havuzları kenara üst üste bırak",
      "stepBannerTitle": "Out With a Bang",
      "startSec": 59.28,
      "endSec": 73.92,
      "fightTimeStartSec": 15,
      "fightTimeEndSec": 35,
      "bullets": [
        "6sn sonra 10 yard içine ~1.800 + kalıcı gölge havuzu.",
        "Odanın kenarına, tercihen eski havuzun üstüne bırakın."
      ],
      "transcript": "On beşinci saniyede ve her otuz saniyede işaretlenen oyuncular kenara koşup gölge havuzunu bırakır. Üst üste gelen havuzlar ekstra hasar vermez; yer tasarrufu için aynı noktaya bırakın.",
      "captions": [
        {
          "startSec": 59.28,
          "endSec": 73.01,
          "text": "On beşinci saniyede ve her otuz saniyede işaretlenen oyuncular kenara koşup gölge havuzunu bırakır. Üst üste gelen havuzlar ekstra hasar vermez; yer tasarrufu için aynı noktaya bırakın."
        }
      ],
      "arrows": [
        {
          "fromX": 36,
          "fromY": 42,
          "toX": 28,
          "toY": 24,
          "tone": "danger",
          "dashed": true,
          "label": "Kenara Üst Üste Bırak",
          "startU": 0.25,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "bp",
              "kind": "circle",
              "x": 28,
              "y": 24,
              "r": 5,
              "tone": "purple",
              "fillOpacity": 0.72,
              "label": "Gölge Havuzu",
              "startU": 0.45,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "charm",
      "index": 7,
      "title": "Primal Attraction",
      "shortSubtitle": "0:25 & 40sn · Uzak oyuncu bossa yürür",
      "stepBannerTitle": "Primal Attraction",
      "startSec": 73.92,
      "endSec": 85.58,
      "fightTimeStartSec": 25,
      "fightTimeEndSec": 45,
      "bullets": [
        "En uzaktaki oyuncuyu (çoğunlukla karşı grup) büyüler.",
        "2.5 kat canla bossa yürür; 15 yardda anında ölüm!"
      ],
      "transcript": "Yirmi beşinci saniyede ve her kırk saniyede her boss uzak bir oyuncuyu büyüler. İki buçuk kat canla bossa yürür ve on beş yardda anında ölür.",
      "captions": [
        {
          "startSec": 73.92,
          "endSec": 84.67,
          "text": "Yirmi beşinci saniyede ve her kırk saniyede her boss uzak bir oyuncuyu büyüler. İki buçuk kat canla bossa yürür ve on beş yardda anında ölür."
        }
      ],
      "arrows": [
        {
          "fromX": 64,
          "fromY": 42,
          "toX": 34,
          "toY": 48,
          "tone": "danger",
          "dashed": true,
          "label": "15yd = Heartbreak Ölüm!",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "m1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.72,
          "actors": {
            "m1": {
              "x": 46,
              "y": 46
            }
          }
        }
      ]
    },
    {
      "id": "breakit",
      "index": 8,
      "title": "Charmı Kır",
      "shortSubtitle": "Yarı cana indir (~7.5k) · DoT ATMA!",
      "stepBannerTitle": "Charmı Kır",
      "startSec": 85.58,
      "endSec": 96.91,
      "fightTimeStartSec": 45,
      "fightTimeEndSec": 60,
      "bullets": [
        "Yarı canda charm kırılır; DoT atmayın!",
        "Slow, root ve stun işe yarar."
      ],
      "transcript": "Büyülenmiş oyuncuya asla DoT atmadan hızla yarı canına indirin. Yavaşlatma, root ve stun işe yarar; kurtarılan oyuncu normal canıyla döner.",
      "captions": [
        {
          "startSec": 85.58,
          "endSec": 96,
          "text": "Büyülenmiş oyuncuya asla DoT atmadan hızla yarı canına indirin. Yavaşlatma, root ve stun işe yarar; kurtarılan oyuncu normal canıyla döner."
        }
      ],
      "popups": [
        {
          "x": 46,
          "y": 36,
          "text": "Yarı Cana İndir (~7.5k) · DoT ATMA!",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "m1": {
              "glowing": "gold"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "m1": {
              "x": 64,
              "y": 42,
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 9,
      "title": "Savaş Özeti",
      "shortSubtitle": "40yd ayrı · Healer ortada · DoT atmadan kır",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 96.91,
      "endSec": 106.68,
      "fightTimeStartSec": 60,
      "fightTimeEndSec": 60,
      "bullets": [
        "Bossları karşı platformlarda 40+ yard ayrı tut.",
        "Fiziksel birine, casterlar diğerine, healerlar ortada.",
        "Havuzları kenara üst üste bırak; charmları DoT’suz kır."
      ],
      "transcript": "Özetle: Bossları kırk yard ayrı platformlarda tutun, healerları ortaya koyun, havuzları kenarda biriktirin ve büyülenenleri DoT atmadan hızlıca kurtarın.",
      "captions": [
        {
          "startSec": 96.91,
          "endSec": 106.68,
          "text": "Özetle: Bossları kırk yard ayrı platformlarda tutun, healerları ortaya koyun, havuzları kenarda biriktirin ve büyülenenleri DoT atmadan hızlıca kurtarın."
        }
      ],
      "summaryItems": [
        {
          "text": "Bossları karşı platformlarda 40+ yard ayrı tut",
          "revealU": 0.06
        },
        {
          "text": "Fiziksel birine, caster diğerine, healerlar ortada",
          "revealU": 0.26
        },
        {
          "text": "0:25 öncesi iki tankı da full tut",
          "revealU": 0.45
        },
        {
          "text": "Out With a Bang havuzlarını kenarda üst üste bırak",
          "revealU": 0.65
        },
        {
          "text": "Charmı DoT atmadan hızla yarı cana indir",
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

export const BARROW_SONYA_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "sonya-darkhallow",
  "raidId": "barrow",
  "bossName": "Sonya Darkhallow",
  "biomeLabel": "Barrow Deeps · Final Boss",
  "arenaImage": "/images/raids/barrow-deeps/arena-sonya.svg?v=3",
  "audioUrl": "/audio/tactics/barrow-sonya-tr.mp3?v=3",
  "totalDurationSec": 117.58,
  "externalWowfUrl": "https://www.wowfguides.com/barrow-deeps/#sonya",
  "tokenScale": 0.84,
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "banshee",
      "label": "Sonya",
      "x": 50,
      "y": 18,
      "facingDeg": -90,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 47,
      "y": 12,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 53,
      "y": 12,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 43,
      "y": 21,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 24,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 57,
      "y": 21,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 46,
      "y": 28,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 54,
      "y": 28,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 50,
      "y": 31,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 34,
      "y": 52,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 66,
      "y": 52,
      "visible": true,
      "opacity": 1
    },
    {
      "id": "avatar",
      "role": "add",
      "bossVariant": "banshee",
      "label": "Avatar",
      "x": 56,
      "y": 18,
      "visible": false,
      "scale": 0.92,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Sonya Darkhallow",
      "shortSubtitle": "3 faz · Sonya, Avatar, final burn",
      "stepBannerTitle": "Sonya Darkhallow",
      "startSec": 0,
      "endSec": 7.94,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 6,
      "bullets": [
        "Üç faz: Sonya, Avatar of Vengeance ve final burn.",
        "Duvara yaslı tanklayın, sadece 2 ranged dışarıda kalır."
      ],
      "transcript": "Sonya Darkhallow üç fazlı final bossudur: Sonya, Avatar of Vengeance ve son hızlanma fazı.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 7.03,
          "text": "Sonya Darkhallow üç fazlı final bossudur: Sonya, Avatar of Vengeance ve son hızlanma fazı."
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
      "shortSubtitle": "Sırtı duvara · Sadece 2 ranged dışarıda",
      "stepBannerTitle": "Pozisyonlar",
      "startSec": 7.94,
      "endSec": 18.89,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "Tankların sırtı duvara yaslıdır (tekme geri iter).",
        "Melee, healer ve diğer rangedlar yakın menzilde durur.",
        "Sadece 2 ranged 13+ yard dışarıda bekler."
      ],
      "transcript": "Tanklar sırtını duvara verir. Healerlar ve diğer rangedlar da melee menzilindedir; yalnızca iki ranged en az on üç yard dışarıda durur.",
      "captions": [
        {
          "startSec": 7.94,
          "endSec": 17.98,
          "text": "Tanklar sırtını duvara verir. Healerlar ve diğer rangedlar da melee menzilindedir; yalnızca iki ranged en az on üç yard dışarıda durur."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 8,
          "text": "Sırtı Duvara · Sadece 2 Ranged Dışarıda!",
          "tone": "gold",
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
            "zoom": 1.15
          },
          "zones": [
            {
              "id": "r2out",
              "kind": "circle",
              "x": 34,
              "y": 52,
              "r": 4.5,
              "tone": "blue",
              "dashed": true,
              "label": "Yem 1",
              "startU": 0.3,
              "endU": 0.95
            },
            {
              "id": "r3out",
              "kind": "circle",
              "x": 66,
              "y": 52,
              "r": 4.5,
              "tone": "blue",
              "dashed": true,
              "label": "Yem 2",
              "startU": 0.3,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "strike",
      "index": 3,
      "title": "Shadow Strike",
      "shortSubtitle": "0:16 & ~20sn · -%95 zırhta hemen swap",
      "stepBannerTitle": "Shadow Strike",
      "startSec": 18.89,
      "endSec": 31.49,
      "fightTimeStartSec": 16,
      "fightTimeEndSec": 30,
      "bullets": [
        "Tekme sonrası ~2.000 + 1.200/2sn ve -%95 zırh (14sn).",
        "Diğer tank anında tauntlar; Shadow Resistance açık tutun."
      ],
      "transcript": "On altıncı saniyeden itibaren tekmenin ardından Shadow Strike zırhı yüzde doksan beş düşürür; diğer tank hemen tauntlar. Shadow direnci aktif olmalıdır.",
      "captions": [
        {
          "startSec": 18.89,
          "endSec": 30.58,
          "text": "On altıncı saniyeden itibaren tekmenin ardından Shadow Strike zırhı yüzde doksan beş düşürür; diğer tank hemen tauntlar. Shadow direnci aktif olmalıdır."
        }
      ],
      "arrows": [
        {
          "fromX": 53,
          "fromY": 12,
          "toX": 47,
          "toY": 12,
          "tone": "gold",
          "label": "-%95 Zırh → Taunt!",
          "startU": 0.3,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 20,
            "zoom": 1.35
          },
          "actors": {
            "mt1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.72,
          "actors": {
            "mt1": {
              "x": 53,
              "y": 12
            },
            "ot1": {
              "x": 47,
              "y": 12,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "knives",
      "index": 4,
      "title": "Fan of Knives",
      "shortSubtitle": "~30sn · Dışarıdaki 2 rangeddan birine gider",
      "stepBannerTitle": "Fan of Knives",
      "startSec": 31.49,
      "endSec": 42.58,
      "fightTimeStartSec": 30,
      "fightTimeEndSec": 42,
      "bullets": [
        "Melee dışı rastgele birine ışınlanıp ~1.800 + kanama vurur.",
        "Sadece 2 ranged dışarıda olduğu için hep tek kişi yakalanır."
      ],
      "transcript": "Her otuz saniyede melee dışındaki iki rangeddan birine ışınlanıp Fan of Knives ve ağır kanama bırakır. Onu hızla iyileştirin.",
      "captions": [
        {
          "startSec": 31.49,
          "endSec": 41.66,
          "text": "Her otuz saniyede melee dışındaki iki rangeddan birine ışınlanıp Fan of Knives ve ağır kanama bırakır. Onu hızla iyileştirin."
        }
      ],
      "arrows": [
        {
          "fromX": 50,
          "fromY": 18,
          "toX": 66,
          "toY": 52,
          "tone": "danger",
          "dashed": true,
          "label": "Fan of Knives (Tek Kişi!)",
          "startU": 0.2,
          "endU": 0.88
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 54,
            "y": 38,
            "zoom": 1.15
          },
          "actors": {
            "r3": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.88,
          "actors": {
            "r3": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "envelop",
      "index": 5,
      "title": "Enveloping Shadows",
      "shortSubtitle": "%75 · %50 · %25 · Herkes tankta toplanır",
      "stepBannerTitle": "Enveloping Shadows",
      "startSec": 42.58,
      "endSec": 54.46,
      "fightTimeStartSec": 45,
      "fightTimeEndSec": 67,
      "bullets": [
        "Oda kararır; herkes duvar önündeki tankta stack olur.",
        "22sn boyunca tüm raide saniyede ~140 vurur; Heal CD açın."
      ],
      "transcript": "Yüzde yetmiş beş, elli ve yirmi beşte oda tamamen kararır. Herkes tankın yanında toplanır ve healerlar yirmi iki saniyelik alan hasarına cooldown basar.",
      "captions": [
        {
          "startSec": 42.58,
          "endSec": 53.54,
          "text": "Yüzde yetmiş beş, elli ve yirmi beşte oda tamamen kararır. Herkes tankın yanında toplanır ve healerlar yirmi iki saniyelik alan hasarına cooldown basar."
        }
      ],
      "healthBars": [
        {
          "title": "Sonya Darkhallow",
          "startPct": 78,
          "endPct": 72,
          "thresholdPct": 75,
          "thresholdLabel": "%75/%50/%25",
          "tone": "purple",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 32,
            "zoom": 1.2
          },
          "zones": [
            {
              "id": "dark",
              "kind": "ring",
              "x": 50,
              "y": 24,
              "r": 10,
              "tone": "purple",
              "label": "Karanlık: Tankta Stack (~140/sn)",
              "startU": 0.15,
              "endU": 0.9
            }
          ]
        }
      ]
    },
    {
      "id": "barrage",
      "index": 6,
      "title": "Shadow Barrage",
      "shortSubtitle": "Birlikte 10+ yard kay · Havuzları topla",
      "stepBannerTitle": "Shadow Barrage",
      "startSec": 54.46,
      "endSec": 65.74,
      "fightTimeStartSec": 67,
      "fightTimeEndSec": 88,
      "bullets": [
        "Karanlıkta 3 kez (6sn arayla) 3sn cast + 10yd ~3.500.",
        "Mor tuzaklara basmadan birlikte 10+ yard kenara kayın.",
        "Bıraktığı 3 void zone’u tek kümede toplayın."
      ],
      "transcript": "Karanlık boyunca üç kez Shadow Barrage atar. Tüm ekip tuzaklara basmadan birlikte on yard dışa kayar ve üç void zone’u aynı kümede biriktirir.",
      "captions": [
        {
          "startSec": 54.46,
          "endSec": 64.82,
          "text": "Karanlık boyunca üç kez Shadow Barrage atar. Tüm ekip tuzaklara basmadan birlikte on yard dışa kayar ve üç void zone’u aynı kümede biriktirir."
        }
      ],
      "castBar": {
        "spellName": "Shadow Barrage",
        "durationSec": 3,
        "startU": 0.15,
        "endU": 0.52,
        "tone": "purple"
      },
      "arrows": [
        {
          "fromX": 50,
          "fromY": 26,
          "toX": 64,
          "toY": 36,
          "tone": "gold",
          "label": "Birlikte 10+ yd Kay!",
          "startU": 0.28,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "sbv",
              "kind": "circle",
              "x": 50,
              "y": 26,
              "r": 7.5,
              "tone": "purple",
              "fillOpacity": 0.65,
              "label": "Void Zone Kümelenir",
              "startU": 0.25,
              "endU": 0.95
            }
          ]
        }
      ]
    },
    {
      "id": "raven",
      "index": 7,
      "title": "Mark of the Raven",
      "shortSubtitle": "1:30 & 25sn · Işını raid’den uzak koş",
      "stepBannerTitle": "Mark of the Raven",
      "startSec": 65.74,
      "endSec": 76.03,
      "fightTimeStartSec": 90,
      "fightTimeEndSec": 105,
      "bullets": [
        "Effigy 3sn cast sonrası 10sn ~1.700/sn ışın takip eder.",
        "Hedef raid’den uzağa koşar; kararırsa yığına döner."
      ],
      "transcript": "Bir buçuk dakikadan itibaren Effigy’nin attığı ışın on saniye boyunca hedefi kovalar. Oyuncu ışını raid’den uzağa taşır.",
      "captions": [
        {
          "startSec": 65.74,
          "endSec": 75.12,
          "text": "Bir buçuk dakikadan itibaren Effigy’nin attığı ışın on saniye boyunca hedefi kovalar. Oyuncu ışını raid’den uzağa taşır."
        }
      ],
      "arrows": [
        {
          "fromX": 34,
          "fromY": 52,
          "toX": 25,
          "toY": 66,
          "tone": "danger",
          "label": "Işını Raid’den Uzak Koş!",
          "startU": 0.2,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 46,
            "y": 46,
            "zoom": 1.1
          },
          "actors": {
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
      "id": "avatar",
      "index": 8,
      "title": "Avatar of Vengeance",
      "shortSubtitle": "%25 sonrası · Taunt + Stun + Tüm DPS",
      "stepBannerTitle": "Avatar of Vengeance",
      "startSec": 76.03,
      "endSec": 87.34,
      "fightTimeStartSec": 120,
      "fightTimeEndSec": 145,
      "bullets": [
        "Avatar yaşarken Sonya %99 az hasar alır.",
        "Shadow Strike gelince Avatar tankı ikisini tutar; Avatar’ı stunlayın!",
        "Tüm DPS Avatar’a yüklenir."
      ],
      "transcript": "Son karanlık sonrası Avatar çağırır ve Sonya yüzde doksan dokuz koruma alır. İkinci tank ikisini birden alınca Avatar’ı stunlayıp hızla kesin.",
      "captions": [
        {
          "startSec": 76.03,
          "endSec": 86.42,
          "text": "Son karanlık sonrası Avatar çağırır ve Sonya yüzde doksan dokuz koruma alır. İkinci tank ikisini birden alınca Avatar’ı stunlayıp hızla kesin."
        }
      ],
      "popups": [
        {
          "x": 54,
          "y": 12,
          "text": "Sonya -%99 DR · Avatar’ı STUNLA & KES!",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "camera": {
            "x": 50,
            "y": 26,
            "zoom": 1.25
          },
          "actors": {
            "avatar": {
              "visible": true,
              "opacity": 1,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "spirits",
      "index": 9,
      "title": "Spirits of Vengeance",
      "shortSubtitle": "7’ye kadar ölümsüz ruh · Avatar’ı hızlı bitir",
      "stepBannerTitle": "Spirits of Vengeance",
      "startSec": 87.34,
      "endSec": 98.18,
      "fightTimeStartSec": 145,
      "fightTimeEndSec": 162,
      "bullets": [
        "Her 8sn ölümsüz ruhlar ~900 fırlatır.",
        "Avatar ölünce dururlar; savunma açıp Avatar’ı indirin."
      ],
      "transcript": "Ölümsüz ruhlar en yakın oyuncuya dokuz yüz vurur ve ancak Avatar öldüğünde kaybolurlar. Savunma cooldownlarıyla Avatar’ı hızla bitirin.",
      "captions": [
        {
          "startSec": 87.34,
          "endSec": 97.27,
          "text": "Ölümsüz ruhlar en yakın oyuncuya dokuz yüz vurur ve ancak Avatar öldüğünde kaybolurlar. Savunma cooldownlarıyla Avatar’ı hızla bitirin."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 34,
          "text": "Avatar Ölünce 7 Ruh da Durur!",
          "tone": "purple",
          "startU": 0.2,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0
        }
      ]
    },
    {
      "id": "assimilate",
      "index": 10,
      "title": "Assimilate",
      "shortSubtitle": "10sn stun + +%15 hasar · Son burn",
      "stepBannerTitle": "Assimilate",
      "startSec": 98.18,
      "endSec": 107.95,
      "fightTimeStartSec": 162,
      "fightTimeEndSec": 178,
      "bullets": [
        "Avatar ölünce Sonya 10sn stunlanır ve +%15 hasar alır.",
        "Tüm cooldownlarla kalan ~%20 canı bitirin."
      ],
      "transcript": "Avatar öldüğünde Sonya on saniye sersemler ve yüzde on beş fazla hasar alır. Tüm gücünüzle savaşı bitirin.",
      "captions": [
        {
          "startSec": 98.18,
          "endSec": 107.04,
          "text": "Avatar öldüğünde Sonya on saniye sersemler ve yüzde on beş fazla hasar alır. Tüm gücünüzle savaşı bitirin."
        }
      ],
      "healthBars": [
        {
          "title": "Sonya Final Burn",
          "startPct": 24,
          "endPct": 0,
          "tone": "gold",
          "startU": 0.05,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "avatar": {
              "visible": false,
              "opacity": 0
            },
            "boss": {
              "glowing": "gold",
              "stunned": true
            }
          }
        }
      ]
    },
    {
      "id": "summary",
      "index": 11,
      "title": "Savaş Özeti",
      "shortSubtitle": "Duvara yasla · 2 dışarı · Avatar stun",
      "stepBannerTitle": "Savaş Özeti",
      "startSec": 107.95,
      "endSec": 117.58,
      "fightTimeStartSec": 178,
      "fightTimeEndSec": 178,
      "bullets": [
        "Tanklar duvara yaslı; her Shadow Strike’ta swap.",
        "2 ranged dışarıda; karanlıkta birlikte kay ve kümelen.",
        "Işını uzak koş; Avatar’ı stunla ve kes, sonra Sonya’yı yak."
      ],
      "transcript": "Özetle: Duvara yaslanıp Shadow Strike’ta swap yapın, iki ranged dışarıda kalsın, karanlıkta birlikte kayın, Avatar’ı stunlayıp kesin ve Sonya’yı bitirin.",
      "captions": [
        {
          "startSec": 107.95,
          "endSec": 117.58,
          "text": "Özetle: Duvara yaslanıp Shadow Strike’ta swap yapın, iki ranged dışarıda kalsın, karanlıkta birlikte kayın, Avatar’ı stunlayıp kesin ve Sonya’yı bitirin."
        }
      ],
      "summaryItems": [
        {
          "text": "Tanklar duvara yaslı; her Shadow Strike’ta taunt swap",
          "revealU": 0.06
        },
        {
          "text": "Sadece 2 ranged dışarıda (Fan of Knives yemleri)",
          "revealU": 0.26
        },
        {
          "text": "Karanlıkta (%75/50/25) stack ol ve birlikte 10yd kay",
          "revealU": 0.45
        },
        {
          "text": "Mark of the Raven ışınını raid’den uzağa koş",
          "revealU": 0.65
        },
        {
          "text": "Avatar’ı taunt sonrası stunla ve kes, sonra Sonya’yı bitir!",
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
