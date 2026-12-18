import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'

export const HYJAL_GLOOMLURKER_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-gloomlurker",
  "raidId": "hyjal",
  "bossName": "Old Gloomlurker",
  "biomeLabel": "2. Bölge (The Undergrove) · 5. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-gloomlurker.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-gloomlurker-tr.mp3?v=2",
  "totalDurationSec": 91.54,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#gloomlurker",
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
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 43,
      "y": 21,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 34,
      "y": 32,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 37,
      "y": 31.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 40,
      "y": 32,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 34.5,
      "y": 36,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 37.5,
      "y": 36.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 40.5,
      "y": 36,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 37,
      "y": 37.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 39.5,
      "y": 36.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 42.5,
      "y": 37,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 45,
      "y": 38,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 41,
      "y": 41.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 43,
      "y": 35,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 45,
      "y": 37,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 46,
      "y": 40,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 44,
      "y": 42,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 41,
      "y": 44,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 38,
      "y": 42,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 35,
      "y": 38,
      "visible": true
    },
    {
      "id": "fog",
      "role": "add",
      "label": "Foglurker",
      "x": 47,
      "y": 20,
      "visible": true,
      "scale": 0.6,
      "opacity": 0.9
    },
    {
      "id": "horror",
      "role": "add",
      "label": "Horror",
      "x": 67,
      "y": 60,
      "visible": false,
      "scale": 0.78,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Old Gloomlurker",
      "shortSubtitle": "2. Bölge · 5. Boss · Sis İçi Savaş",
      "startSec": 0,
      "endSec": 11.57,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "2 Tank · Enrage yok; tüm raid yoğun sis nedeniyle bossun hemen arkasında toplanır.",
        "Off-Tank Foglurker’ı tutarken her 44 saniyede çıkan Mist-Forgotten Horror’ı arayıp işaretler."
      ],
      "transcript": "Old Gloomlurker yoğun sis içinde geçen iki tanklı ve enrage’siz bir karşılaşmadır; savaşın anahtarı duvar önünde pozisyon almak ve sis içinde doğan Horrorları hızla kesmektir.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 11.21,
          "text": "Old Gloomlurker yoğun sis içinde geçen iki tanklı ve enrage’siz bir karşılaşmadır; savaşın anahtarı duvar önünde pozisyon almak ve sis içinde doğan Horrorları hızla kesmektir."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 30,
              "y": 27
            }
          },
          "zones": [
            {
              "id": "cliff",
              "kind": "circle",
              "x": 24,
              "y": 20,
              "r": 9,
              "tone": "gold",
              "label": "KB Dağ Duvarı (MT Sırtı)",
              "dashed": true,
              "opacity": 0.75
            }
          ]
        }
      ]
    },
    {
      "id": "positions",
      "index": 2,
      "title": "Duvar Önü Pozisyon & Stack",
      "shortSubtitle": "MT Sırtı Dağ Duvarına · Raid Arka Yığın",
      "startSec": 11.57,
      "endSec": 21.34,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "Ana Tank sırtını kuzeybatı dağ yamacına yaslayıp bossu raidden dışa çevirir.",
        "Siste kaybolmamak için melee, healer ve ranged bossun arkasında sıkı kare oluşturur.",
        "Ana Tank üzerine mutlaka raid işareti konur."
      ],
      "transcript": "Ana Tank sırtını kuzeybatıdaki dağ duvarına dayayıp bossu raid’den uzağa çevirir; tüm ekip sis içinde kaybolmamak için hemen arkasında sıkı toplanır.",
      "captions": [
        {
          "startSec": 11.57,
          "endSec": 20.98,
          "text": "Ana Tank sırtını kuzeybatıdaki dağ duvarına dayayıp bossu raid’den uzağa çevirir; tüm ekip sis içinde kaybolmamak için hemen arkasında sıkı toplanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "mt1": {
              "x": 24,
              "y": 21,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "stack",
              "kind": "circle",
              "x": 40,
              "y": 39,
              "r": 9,
              "tone": "emerald",
              "label": "Siste Sıkı Kare Stack",
              "dashed": true,
              "opacity": 0.8
            }
          ]
        }
      ]
    },
    {
      "id": "foglurker",
      "index": 3,
      "title": "The Foglurker (Off-Tank Görevi)",
      "shortSubtitle": "Savaş Boyu OT Tutar · DPS Vurmaz",
      "startSec": 21.34,
      "endSec": 31.32,
      "fightTimeStartSec": 10,
      "fightTimeEndSec": 18,
      "bullets": [
        "Savaşın başında ortaya çıkan Foglurker’ı Off-Tank üzerine alır.",
        "DPS oyuncuları Foglurker’a vurmaz; tüm odak boss ve doğacak Horrorlardır."
      ],
      "transcript": "Erken aşamada beliren Foglurker’ı Off-Tank tüm savaş boyunca tutar ve aynı anda sisin içinde Horror arar; DPS Foglurker’a hiç vurmaz.",
      "captions": [
        {
          "startSec": 21.34,
          "endSec": 30.96,
          "text": "Erken aşamada beliren Foglurker’ı Off-Tank tüm savaş boyunca tutar ve aynı anda sisin içinde Horror arar; DPS Foglurker’a hiç vurmaz."
        }
      ],
      "popups": [
        {
          "x": 49,
          "y": 15,
          "text": "OT Tutar · DPS Vurmaz!",
          "tone": "blue",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "ot1": {
              "x": 43,
              "y": 21,
              "glowing": "blue"
            },
            "fog": {
              "visible": true,
              "opacity": 1
            }
          }
        }
      ]
    },
    {
      "id": "gruesome-wail",
      "index": 4,
      "title": "Gruesome Wail (Grup Hasarı)",
      "shortSubtitle": "0:18 & her 18sn · 30yd · ~1.000 AoE",
      "startSec": 31.32,
      "endSec": 42.07,
      "fightTimeStartSec": 18,
      "fightTimeEndSec": 28,
      "bullets": [
        "18. saniyeden itibaren her 18 saniyede bir 30 yard içindeki herkese ~1.000 vurur.",
        "Bir sonraki çığlıktan önce raid canı hızla doldurulur."
      ],
      "transcript": "On sekizinci saniyeden başlayarak her on sekiz saniyede gelen Gruesome Wail, otuz yard içindeki tüm gruba yaklaşık bin hasar vurur; aralıkta grup toparlanır.",
      "captions": [
        {
          "startSec": 31.32,
          "endSec": 41.71,
          "text": "On sekizinci saniyeden başlayarak her on sekiz saniyede gelen Gruesome Wail, otuz yard içindeki tüm gruba yaklaşık bin hasar vurur; aralıkta grup toparlanır."
        }
      ],
      "popups": [
        {
          "x": 38,
          "y": 25,
          "text": "Gruesome Wail (~1.000 · 30yd)",
          "tone": "danger",
          "startU": 0.35,
          "endU": 0.85
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h3",
          "toActorId": "m2",
          "tone": "emerald",
          "startU": 0.55,
          "endU": 0.92,
          "label": "Grup Heal"
        }
      ],
      "keyframes": [
        {
          "u": 0.2,
          "zones": [
            {
              "id": "wail",
              "kind": "ring",
              "x": 30,
              "y": 27,
              "r": 22,
              "tone": "danger",
              "label": "30yd Çığlık (~1.000)",
              "opacity": 0.75
            }
          ]
        }
      ]
    },
    {
      "id": "beseech-mists",
      "index": 5,
      "title": "Beseech the Mists (Horror Dalgaları)",
      "shortSubtitle": "0:33 · 1:17 · 2:01 · 2:44 (44sn Döngü)",
      "startSec": 42.07,
      "endSec": 60.65,
      "fightTimeStartSec": 33,
      "fightTimeEndSec": 54,
      "bullets": [
        "Her 44 saniyede rastgele bir noktada sabit Mist-Forgotten Horror doğar; Writhing Agony her 3sn raide vurur.",
        "Off-Tank sisi tarayıp Horror’ı hemen işaretler/pingler.",
        "2 Healer MT ile kalır; geri kalan tüm raid Horror’a koşup hızlıca eritir."
      ],
      "transcript": "Otuz üçüncü saniyede ve ardından her kırk dört saniyede bir rastgele noktada Mist-Forgotten Horror doğar ve yaşadığı sürece üç saniyede bir tüm raide hasar vurur. Off-Tank onu bulup işaretlediği anda iki healer Ana Tankla kalır, geri kalan tüm raid koşup Horror’ı hemen indirir.",
      "captions": [
        {
          "startSec": 42.07,
          "endSec": 52.39,
          "text": "Otuz üçüncü saniyede ve ardından her kırk dört saniyede bir rastgele noktada Mist-Forgotten Horror doğar ve yaşadığı sürece üç saniyede bir tüm raide hasar vurur."
        },
        {
          "startSec": 52.39,
          "endSec": 60.29,
          "text": "Off-Tank onu bulup işaretlediği anda iki healer Ana Tankla kalır, geri kalan tüm raid koşup Horror’ı hemen indirir."
        }
      ],
      "popups": [
        {
          "x": 67,
          "y": 51,
          "text": "2 Heal Kalır · Raid Horror Keser!",
          "tone": "gold",
          "startU": 0.35,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "horror": {
              "visible": true,
              "opacity": 1,
              "x": 67,
              "y": 60,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 56,
              "y": 40,
              "glowing": "gold"
            }
          }
        },
        {
          "u": 0.55,
          "actors": {
            "h1": {
              "x": 36,
              "y": 31
            },
            "h2": {
              "x": 38,
              "y": 34
            },
            "m1": {
              "x": 63,
              "y": 57
            },
            "m2": {
              "x": 65,
              "y": 56
            },
            "m3": {
              "x": 64,
              "y": 61
            },
            "m4": {
              "x": 68,
              "y": 56
            },
            "m5": {
              "x": 66,
              "y": 63
            },
            "m6": {
              "x": 70,
              "y": 58
            },
            "h3": {
              "x": 59,
              "y": 57
            },
            "h4": {
              "x": 60,
              "y": 62
            },
            "h5": {
              "x": 62,
              "y": 64
            },
            "r1": {
              "x": 57,
              "y": 53
            },
            "r2": {
              "x": 55,
              "y": 57
            },
            "r3": {
              "x": 56,
              "y": 62
            },
            "r4": {
              "x": 58,
              "y": 66
            },
            "r5": {
              "x": 61,
              "y": 68
            },
            "r6": {
              "x": 64,
              "y": 67
            },
            "r7": {
              "x": 69,
              "y": 65
            }
          },
          "zones": [
            {
              "id": "kill-h",
              "kind": "circle",
              "x": 66,
              "y": 60,
              "r": 9,
              "tone": "danger",
              "label": "Horror Odak Burst",
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "renewing-fog",
      "index": 6,
      "title": "Renewing Fog (30yd Uzaklaş)",
      "shortSubtitle": "Horror Bossa Yakınsa >30yd Çek",
      "startSec": 60.65,
      "endSec": 71.59,
      "fightTimeStartSec": 35,
      "fightTimeEndSec": 46,
      "bullets": [
        "Bossun 30 yard yakınındaki Horror saniyede ~5.600 HP iyileşir!",
        "Horror yakında doğarsa Ana Tank hemen bossu 30+ yard uzağa çeker."
      ],
      "transcript": "Eğer Horror Old Gloomlurker’ın otuz yard yakınına doğarsa Renewing Fog onu saniyede beş bin altı yüz iyileştirir; Ana Tank önce bossu otuz yard uzağa çekmelidir.",
      "captions": [
        {
          "startSec": 60.65,
          "endSec": 71.23,
          "text": "Eğer Horror Old Gloomlurker’ın otuz yard yakınına doğarsa Renewing Fog onu saniyede beş bin altı yüz iyileştirir; Ana Tank önce bossu otuz yard uzağa çekmelidir."
        }
      ],
      "popups": [
        {
          "x": 40,
          "y": 24,
          "text": "<30yd = +5.600/sn Heal! Uzak Çek!",
          "tone": "danger",
          "startU": 0.25,
          "endU": 0.9
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "horror": {
              "visible": true,
              "x": 44,
              "y": 40,
              "opacity": 1
            }
          },
          "zones": [
            {
              "id": "rfog",
              "kind": "circle",
              "x": 30,
              "y": 27,
              "r": 21,
              "tone": "emerald",
              "label": "30yd Renewing Fog (+5.6k/sn)",
              "opacity": 0.7
            }
          ]
        },
        {
          "u": 0.75,
          "actors": {
            "boss": {
              "x": 20,
              "y": 24
            },
            "mt1": {
              "x": 16,
              "y": 19
            },
            "horror": {
              "x": 56,
              "y": 50
            }
          },
          "zones": [
            {
              "id": "rfog",
              "kind": "circle",
              "x": 20,
              "y": 24,
              "r": 21,
              "tone": "emerald",
              "label": "30yd Dışında Temiz",
              "dashed": true,
              "opacity": 0.45
            }
          ]
        }
      ]
    },
    {
      "id": "mournful-blow",
      "index": 7,
      "title": "Mournful Blow & Özet",
      "shortSubtitle": "0:35 & her 35sn · 40yd Knockback · Taunt Gerekmez",
      "startSec": 71.59,
      "endSec": 91.54,
      "fightTimeStartSec": 46,
      "fightTimeEndSec": 77,
      "bullets": [
        "Her 35 saniyede tankı açıkta 40 yard geri fırlatır — sırtı duvarda olduğu için MT yerinden kıpırdamaz.",
        "Threat sıfırlamaz, taunt gerekmez. Horrors at 1:17, 2:01, 2:44."
      ],
      "transcript": "Otuz beş saniyede bir gelen Mournful Blow tankı geri fırlatır ancak duvar arkanızdayken hiç savrulmazsınız ve threat silinmez. Özetle: MT duvar önünde kalır, Foglurker OT’de bekler, grup arkasında toplanır ve kırk dört saniyede bir çıkan Horrorlar hızla kesilerek boss bitirilir.",
      "captions": [
        {
          "startSec": 71.59,
          "endSec": 81.34,
          "text": "Otuz beş saniyede bir gelen Mournful Blow tankı geri fırlatır ancak duvar arkanızdayken hiç savrulmazsınız ve threat silinmez."
        },
        {
          "startSec": 81.34,
          "endSec": 91.54,
          "text": "Özetle: MT duvar önünde kalır, Foglurker OT’de bekler, grup arkasında toplanır ve kırk dört saniyede bir çıkan Horrorlar hızla kesilerek boss bitirilir."
        }
      ],
      "castBar": {
        "spellName": "Mournful Blow (40yd İtme)",
        "durationSec": 1.5,
        "startU": 0.18,
        "endU": 0.5,
        "tone": "gold"
      },
      "popups": [
        {
          "x": 25,
          "y": 14,
          "text": "Duvar Tuttu · Threat Sıfırlamaz!",
          "tone": "emerald",
          "startU": 0.5,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 30,
              "y": 27
            },
            "mt1": {
              "x": 24,
              "y": 21
            }
          }
        },
        {
          "u": 0.48,
          "actors": {
            "mt1": {
              "x": 21,
              "y": 18,
              "glowing": "gold"
            },
            "boss": {
              "scale": 1.1
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "mt1": {
              "x": 24,
              "y": 21,
              "glowing": null
            },
            "boss": {
              "scale": 1
            }
          }
        }
      ]
    }
  ]
}

export const HYJAL_GHARALIS_NARRATED_GUIDE: NarratedGuideConfig = {
  "bossId": "hyjal-gharalis",
  "raidId": "hyjal",
  "bossName": "Gharalis the Abyssal",
  "biomeLabel": "2. Bölge (The Undergrove) · 6. Boss",
  "arenaImage": "/images/raids/hyjal-summit/boss-gharalis.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-gharalis-tr.mp3?v=2",
  "totalDurationSec": 81.58,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#gharalis",
  "baseActors": [
    {
      "id": "boss",
      "role": "boss",
      "bossVariant": "sea-serpent",
      "label": "Gharalis",
      "x": 52,
      "y": 33,
      "facingDeg": 0,
      "scale": 1,
      "visible": true
    },
    {
      "id": "mt1",
      "role": "mt",
      "label": "MT",
      "x": 58,
      "y": 33,
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 46,
      "y": 33,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 47,
      "y": 38,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 37.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 53,
      "y": 38,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 47.5,
      "y": 42,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 50.5,
      "y": 42.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 53.5,
      "y": 42,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 46,
      "y": 54.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 48.5,
      "y": 53.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 51.5,
      "y": 54,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 54,
      "y": 55,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 50,
      "y": 58.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 32,
      "y": 54,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 38,
      "y": 63,
      "visible": true
    },
    {
      "id": "r3",
      "role": "ranged",
      "x": 46,
      "y": 68,
      "visible": true
    },
    {
      "id": "r4",
      "role": "ranged",
      "x": 55,
      "y": 68,
      "visible": true
    },
    {
      "id": "r5",
      "role": "ranged",
      "x": 64,
      "y": 62,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 70,
      "y": 52,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 60,
      "y": 58,
      "visible": true
    },
    {
      "id": "kathris",
      "role": "add",
      "bossVariant": "banshee",
      "label": "Kathris",
      "x": 52,
      "y": 50,
      "visible": false,
      "scale": 0.9,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Gharalis the Abyssal",
      "shortSubtitle": "2. Bölge · 6. Boss · Beden & Hayalet Döngüsü",
      "startSec": 0,
      "endSec": 9.7,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "2 Tank · Gharalis’i %10 altına indirince içinden Kathris çıkar; %40 HP’ye inince savaş kazanılır.",
        "Reeking Miasma suda yıkanır, ancak Boiling Scream öncesi mutlaka sudan çıkılır!"
      ],
      "transcript": "Gharalis the Abyssal, Kathris tarafından ele geçirilmiş bir su canavarıdır; iki tankla oynanır ve Kathris yüzde kırk cana indiğinde karşılaşma kazanılır.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 9.34,
          "text": "Gharalis the Abyssal, Kathris tarafından ele geçirilmiş bir su canavarıdır; iki tankla oynanır ve Kathris yüzde kırk cana indiğinde karşılaşma kazanılır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 52,
              "y": 33
            }
          },
          "zones": [
            {
              "id": "shore",
              "kind": "circle",
              "x": 52,
              "y": 33,
              "r": 9,
              "tone": "gold",
              "label": "Kıyı Hattı · <%10 Ortada Kathris",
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
      "title": "Kıyı Şeridi Pozisyonu",
      "shortSubtitle": "Su Kenarı Tankla · Asla Ortada Başlama",
      "startSec": 9.7,
      "endSec": 19.63,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 12,
      "bullets": [
        "Tank Gharalis’i su kenarına paralel tutar (böylece kaydırırken yüzü raide dönmez).",
        "Melee suya yakın arkada eşit yayılır; ranged ve healerlar iç kara tarafında spread durur."
      ],
      "transcript": "Bossu asla ortada değil su kenarı boyunca paralel tanklayın; melee arkasında suya yakın yayılırken ranged ve healerlar iç tarafta ayrık konumlanır.",
      "captions": [
        {
          "startSec": 9.7,
          "endSec": 19.27,
          "text": "Bossu asla ortada değil su kenarı boyunca paralel tanklayın; melee arkasında suya yakın yayılırken ranged ve healerlar iç tarafta ayrık konumlanır."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "melee-shore",
              "kind": "circle",
              "x": 50,
              "y": 39,
              "r": 8,
              "tone": "emerald",
              "label": "Melee Kıyı Arkası",
              "dashed": true,
              "opacity": 0.7
            },
            {
              "id": "ranged-inland",
              "kind": "ring",
              "x": 52,
              "y": 61,
              "r": 19,
              "tone": "blue",
              "label": "Ranged & Heal Karada Yayılı",
              "dashed": true,
              "opacity": 0.55
            }
          ]
        }
      ]
    },
    {
      "id": "rotting-spit",
      "index": 3,
      "title": "Rotting Spit (Asit Havuzu)",
      "shortSubtitle": "0:11 & her ~18sn · Yayıl & Dışa Çık",
      "startSec": 19.63,
      "endSec": 31.06,
      "fightTimeStartSec": 11,
      "fightTimeEndSec": 20,
      "bullets": [
        "Her ~18 saniyede bir oyuncuya asit havuzu bırakır; yayık durarak tek kişi etkilenin.",
        "Asit birikirse tank bossu kıyı şeridi boyunca ileri kaydırır."
      ],
      "transcript": "On birinci saniyeden sonra her on sekiz saniyede gelen Rotting Spit altında asit havuzu bırakır; yayık durup hemen havuzdan çıkın ve asit birikirse bossu kıyı boyunca kaydırın.",
      "captions": [
        {
          "startSec": 19.63,
          "endSec": 30.7,
          "text": "On birinci saniyeden sonra her on sekiz saniyede gelen Rotting Spit altında asit havuzu bırakır; yayık durup hemen havuzdan çıkın ve asit birikirse bossu kıyı boyunca kaydırın."
        }
      ],
      "popups": [
        {
          "x": 35,
          "y": 60,
          "text": "Rotting Spit Asit — Dağınık Dur",
          "tone": "emerald",
          "startU": 0.25,
          "endU": 0.7
        },
        {
          "x": 55,
          "y": 26,
          "text": "Vicious Bite → Tank Swap!",
          "tone": "gold",
          "startU": 0.5,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "ot1",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.52,
          "endU": 0.75,
          "label": "Bite Swap"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "acid1",
              "kind": "circle",
              "x": 34,
              "y": 58,
              "r": 5,
              "tone": "emerald",
              "label": "Asit",
              "opacity": 0.75
            },
            {
              "id": "acid2",
              "kind": "circle",
              "x": 64,
              "y": 61,
              "r": 5,
              "tone": "emerald",
              "label": "Asit",
              "opacity": 0.75
            }
          ]
        },
        {
          "u": 0.65,
          "actors": {
            "mt1": {
              "x": 46,
              "y": 33,
              "glowing": "crimson"
            },
            "ot1": {
              "x": 58,
              "y": 33,
              "glowing": "gold"
            }
          }
        }
      ]
    },
    {
      "id": "boiling-scream",
      "index": 4,
      "title": "Boiling Scream (Suyu Kaynatır!)",
      "shortSubtitle": "0:14 & 20–35sn · Suda 0.5sn’de 2.000 Hasar!",
      "startSec": 31.06,
      "endSec": 43.06,
      "fightTimeStartSec": 14,
      "fightTimeEndSec": 26,
      "bullets": [
        "~600 başlangıç hasarı + 30sn DoT vurur ve ÇEVRE SUYU KAYNATIR!",
        "Boiling Scream gelirken suyun içinde kalmak yarım saniyede ~2.000 hasar vurup öldürür."
      ],
      "transcript": "On dördüncü saniyede ve her yirmi ila otuz beş saniyede gelen Boiling Scream raide sürekli DoT bırakır ve etraftaki suyu yarım saniyede iki bin hasar vuracak şekilde kaynatır.",
      "captions": [
        {
          "startSec": 31.06,
          "endSec": 42.7,
          "text": "On dördüncü saniyede ve her yirmi ila otuz beş saniyede gelen Boiling Scream raide sürekli DoT bırakır ve etraftaki suyu yarım saniyede iki bin hasar vuracak şekilde kaynatır."
        }
      ],
      "castBar": {
        "spellName": "Boiling Scream (Su 2k / 0.5sn!)",
        "durationSec": 2,
        "startU": 0.15,
        "endU": 0.5,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 50,
          "y": 14,
          "text": "SU KAYNIYOR! Karaya Çık!",
          "tone": "danger",
          "startU": 0.45,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0.35,
          "zones": [
            {
              "id": "boil-w",
              "kind": "ring",
              "x": 50,
              "y": 49,
              "r": 41,
              "tone": "danger",
              "label": "Kaynayan Su (~2.000/0.5sn!)",
              "opacity": 0.85
            }
          ]
        }
      ]
    },
    {
      "id": "reeking-miasma",
      "index": 5,
      "title": "Reeking Miasma & Vicious Bite",
      "shortSubtitle": "Suda Yıka · Scream Öncesi Çık · Bleed’de Swap",
      "startSec": 43.06,
      "endSec": 60.24,
      "fightTimeStartSec": 15,
      "fightTimeEndSec": 34,
      "bullets": [
        "Miasma alan 3 oyuncu suya girip temizlenir ve Boiling Scream öncesi karaya döner (tank alırsa OT taunt atar).",
        "0:20 & her ~20sn Vicious Bite (20sn Bleed): bleed vurulunca diğer tank taunt-swap yapar."
      ],
      "transcript": "Reeking Miasma alan üç oyuncu kıyı suyuna girip temizlenir ancak Boiling Scream öncesi mutlaka sudan çıkar; aktif tank alırsa diğeri taunt atar. Her yirmi saniyede gelen Vicious Bite sonrası yirmi saniyelik kanama açılır ve tanklar hemen swap yapar.",
      "captions": [
        {
          "startSec": 43.06,
          "endSec": 52.54,
          "text": "Reeking Miasma alan üç oyuncu kıyı suyuna girip temizlenir ancak Boiling Scream öncesi mutlaka sudan çıkar; aktif tank alırsa diğeri taunt atar."
        },
        {
          "startSec": 52.54,
          "endSec": 59.88,
          "text": "Her yirmi saniyede gelen Vicious Bite sonrası yirmi saniyelik kanama açılır ve tanklar hemen swap yapar."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 16,
          "text": "Suda Yıka → Scream Öncesi Karaya!",
          "tone": "blue",
          "startU": 0.3,
          "endU": 0.92
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "r2": {
              "glowing": "crimson"
            },
            "m3": {
              "glowing": "crimson"
            },
            "mt1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.45,
          "actors": {
            "r2": {
              "x": 46,
              "y": 16,
              "glowing": "blue"
            },
            "m3": {
              "x": 54,
              "y": 16,
              "glowing": "blue"
            },
            "mt1": {
              "x": 58,
              "y": 17,
              "glowing": "blue"
            },
            "ot1": {
              "x": 58,
              "y": 33,
              "glowing": "gold"
            }
          }
        },
        {
          "u": 0.85,
          "actors": {
            "r2": {
              "x": 38,
              "y": 63,
              "glowing": null
            },
            "m3": {
              "x": 52,
              "y": 39,
              "glowing": null
            },
            "mt1": {
              "x": 46,
              "y": 33,
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "kathris-phase",
      "index": 6,
      "title": "Kathris & Unstable Possession",
      "shortSubtitle": "<%10 Ortaya Çek · 30sn Pencere · 2. Beden +%20 Hasar",
      "startSec": 60.24,
      "endSec": 81.58,
      "fightTimeStartSec": 45,
      "fightTimeEndSec": 75,
      "bullets": [
        "Gharalis %10 cana inince ortaya çekilir; düşünce Kathris ortada doğar (tank hemen tutar, herkes 30sn burn atar).",
        "%40’a düşmezse Gharalis %100 HP ama +%20 daha fazla hasar alarak geri döner; tekrar kıyı → <%10 orta → Kathris %40’ta kaçıp savaş kazanılır!"
      ],
      "transcript": "Gharalis yüzde on canın altına indiğinde ortaya çekin; düştüğü an Kathris merkezde çıkar ve otuz saniye boyunca tüm DPS ona döner. İlk pencerede yüzde kırka düşmezse Gharalis yüzde yirmi fazla hasar alarak yenilenir; tekrar suda kesip ortada çıkardığınız Kathris’i yüzde kırka indirerek Piercing Wail sonrası savaşı kazanın.",
      "captions": [
        {
          "startSec": 60.24,
          "endSec": 69.58,
          "text": "Gharalis yüzde on canın altına indiğinde ortaya çekin; düştüğü an Kathris merkezde çıkar ve otuz saniye boyunca tüm DPS ona döner."
        },
        {
          "startSec": 69.58,
          "endSec": 81.58,
          "text": "İlk pencerede yüzde kırka düşmezse Gharalis yüzde yirmi fazla hasar alarak yenilenir; tekrar suda kesip ortada çıkardığınız Kathris’i yüzde kırka indirerek Piercing Wail sonrası savaşı kazanın."
        }
      ],
      "popups": [
        {
          "x": 52,
          "y": 38,
          "text": "<%10 Ortaya Çek → Kathris %40 HP!",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 52,
              "y": 48,
              "opacity": 0.65
            },
            "kathris": {
              "visible": true,
              "x": 52,
              "y": 52,
              "opacity": 1,
              "glowing": "gold"
            },
            "mt1": {
              "x": 58,
              "y": 52,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "mid-k",
              "kind": "circle",
              "x": 52,
              "y": 50,
              "r": 10,
              "tone": "gold",
              "label": "Kathris %40 HP → Piercing Wail & Zafer!",
              "opacity": 0.8
            }
          ]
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
  "arenaImage": "/images/raids/hyjal-summit/boss-kathris.svg?v=2",
  "audioUrl": "/audio/tactics/hyjal-kathris-tr.mp3?v=2",
  "totalDurationSec": 80.28,
  "externalWowfUrl": "https://www.wowfguides.com/hyjal-summit/#haunted",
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
      "scale": 1,
      "visible": true
    },
    {
      "id": "ot1",
      "role": "ot",
      "label": "OT",
      "x": 43,
      "y": 42,
      "scale": 1,
      "visible": true
    },
    {
      "id": "m1",
      "role": "melee",
      "x": 47,
      "y": 39,
      "visible": true
    },
    {
      "id": "m2",
      "role": "melee",
      "x": 50,
      "y": 38.5,
      "visible": true
    },
    {
      "id": "m3",
      "role": "melee",
      "x": 53,
      "y": 39,
      "visible": true
    },
    {
      "id": "m4",
      "role": "melee",
      "x": 47.5,
      "y": 43,
      "visible": true
    },
    {
      "id": "m5",
      "role": "melee",
      "x": 50.5,
      "y": 43.5,
      "visible": true
    },
    {
      "id": "m6",
      "role": "melee",
      "x": 53.5,
      "y": 43,
      "visible": true
    },
    {
      "id": "h1",
      "role": "healer",
      "x": 46,
      "y": 27.5,
      "visible": true
    },
    {
      "id": "h2",
      "role": "healer",
      "x": 48.5,
      "y": 26.5,
      "visible": true
    },
    {
      "id": "h3",
      "role": "healer",
      "x": 51.5,
      "y": 27,
      "visible": true
    },
    {
      "id": "h4",
      "role": "healer",
      "x": 54,
      "y": 28,
      "visible": true
    },
    {
      "id": "h5",
      "role": "healer",
      "x": 50,
      "y": 31.2,
      "visible": true
    },
    {
      "id": "r1",
      "role": "ranged",
      "x": 38,
      "y": 26,
      "visible": true
    },
    {
      "id": "r2",
      "role": "ranged",
      "x": 43,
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
      "x": 57,
      "y": 24,
      "visible": true
    },
    {
      "id": "r6",
      "role": "ranged",
      "x": 62,
      "y": 26,
      "visible": true
    },
    {
      "id": "r7",
      "role": "ranged",
      "x": 64,
      "y": 29,
      "visible": true
    },
    {
      "id": "soul1",
      "role": "add",
      "label": "Soul",
      "x": 68,
      "y": 18,
      "visible": false,
      "scale": 0.55,
      "opacity": 0
    },
    {
      "id": "soul2",
      "role": "add",
      "label": "Soul",
      "x": 50,
      "y": 15,
      "visible": false,
      "scale": 0.55,
      "opacity": 0
    },
    {
      "id": "soul3",
      "role": "add",
      "label": "Soul",
      "x": 32,
      "y": 18,
      "visible": false,
      "scale": 0.55,
      "opacity": 0
    }
  ],
  "steps": [
    {
      "id": "intro",
      "index": 1,
      "title": "Kathris the Haunted",
      "shortSubtitle": "2. Bölge · 7. Boss · %40 HP Başlangıç · 1 Tank",
      "startSec": 0,
      "endSec": 10.42,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 10,
      "bullets": [
        "Karşılaşma Kathris’in %40 canı ile başlar; tüm savaşı TEK tank merkezde tutar.",
        "%30, %20 ve %10 HP’de Soul Tether tetiklenir; ruhları stunlayıp kesmek hayati önem taşır."
      ],
      "transcript": "Kathris the Haunted yüzde kırk canla başlar ve tek tankla mağara ortasında tutulur; yüzde otuz, yirmi ve onda çıkan ruh dalgalarını kesmek savaşın özüdür.",
      "captions": [
        {
          "startSec": 0,
          "endSec": 10.06,
          "text": "Kathris the Haunted yüzde kırk canla başlar ve tek tankla mağara ortasında tutulur; yüzde otuz, yirmi ve onda çıkan ruh dalgalarını kesmek savaşın özüdür."
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "boss": {
              "x": 50,
              "y": 50
            },
            "mt1": {
              "x": 50,
              "y": 57,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "single-t",
              "kind": "circle",
              "x": 50,
              "y": 50,
              "r": 9,
              "tone": "danger",
              "label": "İç Fear Halkası (Maks Melee)",
              "dashed": true,
              "opacity": 0.7
            }
          ]
        }
      ]
    },
    {
      "id": "positions-bolts",
      "index": 2,
      "title": "Merkez Dizilim, Shriek & Bolt",
      "shortSubtitle": "2 Kick Ekibi · 1 Tank Tüm Boltları Alır",
      "startSec": 10.42,
      "endSec": 27.77,
      "fightTimeStartSec": 0,
      "fightTimeEndSec": 18,
      "bullets": [
        "Tek tank güneyde sabit tutar; melee arkasında max menzilde, ranged/healerlar kuzey kemere doğru toplu durur.",
        "Shriek (0:07 & ~20sn · 2sn cast): 2 kick ekibi sırayla HER casti keser (kaçarsa ~3.000 AoE + 6sn lockout).",
        "Shrouding Bolt (>=23sn): 15sn debuff bittiği için tek tank tümünü karşılar; melee uzak kalır."
      ],
      "transcript": "Tek tank bossu ortada tutar, melee max menzilde arkasında, ranged ve healerlar kemere doğru geride durur; yirmi saniyede bir gelen Shriek iki kick ekibiyle sırayla kesilir. Shrouding Bolt debuffı bir sonrakinden önce bittiği için tek tank hepsini alabilir.",
      "captions": [
        {
          "startSec": 10.42,
          "endSec": 21.31,
          "text": "Tek tank bossu ortada tutar, melee max menzilde arkasında, ranged ve healerlar kemere doğru geride durur; yirmi saniyede bir gelen Shriek iki kick ekibiyle sırayla kesilir."
        },
        {
          "startSec": 21.31,
          "endSec": 27.41,
          "text": "Shrouding Bolt debuffı bir sonrakinden önce bittiği için tek tank hepsini alabilir."
        }
      ],
      "castBar": {
        "spellName": "Shriek (2sn — KICK!)",
        "durationSec": 2,
        "startU": 0.4,
        "endU": 0.78,
        "tone": "danger"
      },
      "popups": [
        {
          "x": 50,
          "y": 36,
          "text": "Kick Ekip 1 / 2 KES!",
          "tone": "gold",
          "startU": 0.5,
          "endU": 0.92
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "m2",
          "toActorId": "boss",
          "tone": "gold",
          "startU": 0.55,
          "endU": 0.85,
          "label": "Shriek Interrupt!"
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
              "id": "north-arch",
              "kind": "circle",
              "x": 50,
              "y": 26,
              "r": 12,
              "tone": "blue",
              "label": "Kuzey Kemer (Ranged & Heal)",
              "dashed": true,
              "opacity": 0.6
            }
          ]
        }
      ]
    },
    {
      "id": "haunt-curse",
      "index": 3,
      "title": "Haunt & Tortured Mind (Curse)",
      "shortSubtitle": "Heal Cooldown · 12sn İçinde Decurse!",
      "startSec": 27.77,
      "endSec": 44.3,
      "fightTimeStartSec": 16,
      "fightTimeEndSec": 28,
      "bullets": [
        "Haunt (~0:22, her dk & her Soul Tether sonrası): 5sn boyunca ~600/sn AoE → Heal CD sakla.",
        "Tortured Mind (~0:16 & her dk): 5 oyuncuya Curse atar; 12sn’de silinmezse Mind Control olur → Hemen decurse!"
      ],
      "transcript": "Haunt sırasında beş saniye yoğun grup hasarı gelir ve her ruh dalgası sonrasında tekrarlanır; mutlaka heal cooldown saklayın. Tortured Mind laneti on iki saniye kalırsa oyuncuyu mind control yapar, mage ve druidlar anında decurse atar.",
      "captions": [
        {
          "startSec": 27.77,
          "endSec": 36,
          "text": "Haunt sırasında beş saniye yoğun grup hasarı gelir ve her ruh dalgası sonrasında tekrarlanır; mutlaka heal cooldown saklayın."
        },
        {
          "startSec": 36,
          "endSec": 43.94,
          "text": "Tortured Mind laneti on iki saniye kalırsa oyuncuyu mind control yapar, mage ve druidlar anında decurse atar."
        }
      ],
      "popups": [
        {
          "x": 40,
          "y": 19,
          "text": "Tortured Mind → ANINDA DECURSE!",
          "tone": "danger",
          "startU": 0.25,
          "endU": 0.65
        },
        {
          "x": 56,
          "y": 25,
          "text": "Haunt (~600/sn) → Heal CD!",
          "tone": "emerald",
          "startU": 0.55,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "r2",
          "toActorId": "r5",
          "tone": "emerald",
          "startU": 0.35,
          "endU": 0.65,
          "label": "Decurse"
        }
      ],
      "keyframes": [
        {
          "u": 0.2,
          "actors": {
            "r5": {
              "glowing": "crimson"
            },
            "r3": {
              "glowing": "crimson"
            },
            "m1": {
              "glowing": "crimson"
            }
          }
        },
        {
          "u": 0.65,
          "actors": {
            "r5": {
              "glowing": null
            },
            "r3": {
              "glowing": null
            },
            "m1": {
              "glowing": null
            }
          }
        }
      ]
    },
    {
      "id": "soul-tether",
      "index": 4,
      "title": "Soul Tether & Soul Rip (%30 · %20 · %10)",
      "shortSubtitle": "Taş Halkayı Geç · Sağ %30 · Orta %20 · Sol %10",
      "startSec": 44.3,
      "endSec": 62.26,
      "fightTimeStartSec": 30,
      "fightTimeEndSec": 50,
      "bullets": [
        "%30 (5 hedef), %20 (8 hedef) ve %10 (10 hedef) Soul Rip atar; yakındaki Fear halkasından melee max menzilde kaçar.",
        "İşaretliler raid arkasına, taş halkanın DIŞINA koşup yan yana (üst üste değil) dizilir: %30 Sağ · %20 Orta · %10 Sol.",
        "Patlama max HP’nin %30’unu vurur, ruh çıkarır ve yerde kalıcı void havuzu bırakır — havuzdan hemen çık!"
      ],
      "transcript": "Yüzde otuz, yirmi ve onda Soul Tether açılır; Soul Rip alan oyuncular taş halkanın dışına koşup yüzde otuzda sağa, yirmide ortaya, onda ise sola yan yana açılır. Patlama sonrası çıkan kalıcı void havuzlarından hemen çıkın ve yakınındaki boss fear halkasına girmeyin.",
      "captions": [
        {
          "startSec": 44.3,
          "endSec": 55.27,
          "text": "Yüzde otuz, yirmi ve onda Soul Tether açılır; Soul Rip alan oyuncular taş halkanın dışına koşup yüzde otuzda sağa, yirmide ortaya, onda ise sola yan yana açılır."
        },
        {
          "startSec": 55.27,
          "endSec": 61.9,
          "text": "Patlama sonrası çıkan kalıcı void havuzlarından hemen çıkın ve yakınındaki boss fear halkasına girmeyin."
        }
      ],
      "popups": [
        {
          "x": 68,
          "y": 12,
          "text": "%30 SAĞ · %20 ORTA · %10 SOL",
          "tone": "gold",
          "startU": 0.2,
          "endU": 0.95
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "zones": [
            {
              "id": "fear-ring",
              "kind": "circle",
              "x": 50,
              "y": 50,
              "r": 9.5,
              "tone": "danger",
              "label": "Fear Halkası (Çık!)",
              "opacity": 0.8
            },
            {
              "id": "z30",
              "kind": "circle",
              "x": 68,
              "y": 17,
              "r": 5.5,
              "tone": "gold",
              "label": "%30 Sağ",
              "dashed": true,
              "opacity": 0.8
            },
            {
              "id": "z20",
              "kind": "circle",
              "x": 50,
              "y": 15,
              "r": 5.5,
              "tone": "blue",
              "label": "%20 Orta",
              "dashed": true,
              "opacity": 0.8
            },
            {
              "id": "z10",
              "kind": "circle",
              "x": 32,
              "y": 17,
              "r": 5.5,
              "tone": "emerald",
              "label": "%10 Sol",
              "dashed": true,
              "opacity": 0.8
            }
          ]
        },
        {
          "u": 0.6,
          "actors": {
            "m1": {
              "x": 47,
              "y": 38
            },
            "m2": {
              "x": 50,
              "y": 38
            },
            "m3": {
              "x": 53,
              "y": 38
            },
            "r6": {
              "x": 67,
              "y": 17,
              "glowing": "crimson"
            },
            "r7": {
              "x": 70,
              "y": 18,
              "glowing": "crimson"
            },
            "r3": {
              "x": 50,
              "y": 15,
              "glowing": "blue"
            },
            "r4": {
              "x": 52,
              "y": 15,
              "glowing": "blue"
            },
            "r1": {
              "x": 32,
              "y": 17,
              "glowing": "emerald"
            }
          }
        }
      ]
    },
    {
      "id": "fragmented-souls",
      "index": 5,
      "title": "Fragmented Souls (Stun & Holy Wrath)",
      "shortSubtitle": "Slow İşlemez · Öndekini Stunla + Holy Wrath Rotasyonu",
      "startSec": 62.26,
      "endSec": 80.28,
      "fightTimeStartSec": 50,
      "fightTimeEndSec": 75,
      "bullets": [
        "Slow ve Root ÇALIŞMAZ; yalnızca Stun işler! Öndeki ruhu stunlayıp geridekileri üstüne topla, Paladinler Holy Wrath döndürsün.",
        "Bossa ulaşan veya 30sn bitiminde kalan her ruh ~550/sn Malady vurarak raidi wipe eder.",
        "%10 dalgasında (10 ruh) ruhları stun/kes veya 30sn dolmadan bossu execute ile düşür!"
      ],
      "transcript": "Doğan Fragmented Soullara yavaşlatma işlemez, yalnızca stun çalışır; öndeki ruhu stunlayıp Paladinlerle Holy Wrath döndürerek hepsini eritin. Bossa ulaşan veya otuz saniyede ölmeyen ruhlar raidi wipe eder; yüzde on dalgasında ruhları kilitleyin veya bossu hızlıca bitirin.",
      "captions": [
        {
          "startSec": 62.26,
          "endSec": 71.57,
          "text": "Doğan Fragmented Soullara yavaşlatma işlemez, yalnızca stun çalışır; öndeki ruhu stunlayıp Paladinlerle Holy Wrath döndürerek hepsini eritin."
        },
        {
          "startSec": 71.57,
          "endSec": 80.28,
          "text": "Bossa ulaşan veya otuz saniyede ölmeyen ruhlar raidi wipe eder; yüzde on dalgasında ruhları kilitleyin veya bossu hızlıca bitirin."
        }
      ],
      "popups": [
        {
          "x": 50,
          "y": 32,
          "text": "Slow İşlemez → Paladin Holy Wrath STUN!",
          "tone": "gold",
          "startU": 0.25,
          "endU": 0.95
        }
      ],
      "dispelBeams": [
        {
          "fromActorId": "h1",
          "toActorId": "soul2",
          "tone": "gold",
          "startU": 0.4,
          "endU": 0.8,
          "label": "Holy Wrath Stun"
        }
      ],
      "keyframes": [
        {
          "u": 0,
          "actors": {
            "soul1": {
              "visible": true,
              "x": 66,
              "y": 20,
              "opacity": 1
            },
            "soul2": {
              "visible": true,
              "x": 50,
              "y": 17,
              "opacity": 1
            },
            "soul3": {
              "visible": true,
              "x": 34,
              "y": 20,
              "opacity": 1
            }
          }
        },
        {
          "u": 0.65,
          "actors": {
            "soul1": {
              "x": 59,
              "y": 32,
              "glowing": "gold"
            },
            "soul2": {
              "x": 50,
              "y": 30,
              "glowing": "gold"
            },
            "soul3": {
              "x": 41,
              "y": 32,
              "glowing": "gold"
            }
          },
          "zones": [
            {
              "id": "hw",
              "kind": "ring",
              "x": 50,
              "y": 31,
              "r": 12,
              "tone": "gold",
              "label": "Holy Wrath & Stun Zinciri",
              "opacity": 0.75
            }
          ]
        }
      ]
    }
  ]
}
