export type BossPortraitMeta = {
  name: string
  shortName: string
  slug: string
  image: string
  subtitle: string
}

const BOSS_PORTRAIT_LIST: BossPortraitMeta[] = [
  // Barrow Deeps (10-Man)
  {
    name: 'Deepscar Matriarch',
    shortName: 'Deepscar',
    slug: 'deepscar-matriarch',
    image: '/images/bosses/deepscar-matriarch.png',
    subtitle: 'Buz Mağarası Yeti Bossu',
  },
  {
    name: 'Elder Tangleclaw',
    shortName: 'Tangleclaw',
    slug: 'elder-tangleclaw',
    image: '/images/bosses/elder-tangleclaw.png',
    subtitle: 'Furbolg Shaman · Elementel Totemler',
  },
  {
    name: 'Khalith the Dreadspinner',
    shortName: 'Khalith',
    slug: 'khalith-the-dreadspinner',
    image: '/images/bosses/khalith-the-dreadspinner.png',
    subtitle: 'Örümcek Kraliçesi',
  },
  {
    name: 'Well of Sorrow',
    shortName: 'Well of Sorrow',
    slug: 'well-of-sorrow',
    image: '/images/bosses/well-of-sorrow.png',
    subtitle: 'Yozlaşmış Moon Well Event',
  },
  {
    name: 'Amethrax',
    shortName: 'Amethrax',
    slug: 'amethrax',
    image: '/images/bosses/amethrax.png',
    subtitle: 'Mor Kristal Devi',
  },
  {
    name: "Del'lynar Songwood",
    shortName: "Del'lynar",
    slug: 'dellynar-songwood',
    image: '/images/bosses/dellynar-songwood.png',
    subtitle: "Vord'anaar İç Kanat Bossu",
  },
  {
    name: 'Ravus and Darlissa',
    shortName: 'Ravus & Darlissa',
    slug: 'ravus-and-darlissa',
    image: '/images/bosses/ravus-and-darlissa.png',
    subtitle: 'İkili Council Karşılaşması',
  },
  {
    name: 'Sonya Darkhallow',
    shortName: 'Sonya',
    slug: 'sonya-darkhallow',
    image: '/images/bosses/sonya-darkhallow.png',
    subtitle: "Barrow Deeps Final Bossu",
  },

  // Hyjal Summit (20-Man)
  {
    name: 'Bandalar',
    shortName: 'Bandalar',
    slug: 'bandalar',
    image: '/images/bosses/bandalar.png',
    subtitle: 'Hyjal Orman Muhafızı',
  },
  {
    name: 'Ancient of Decay',
    shortName: 'Ancient of Decay',
    slug: 'ancient-of-decay',
    image: '/images/bosses/ancient-of-decay.png',
    subtitle: 'Çürüme Kadimi',
  },
  {
    name: 'Time-Lost Battalion',
    shortName: 'Time-Lost',
    slug: 'time-lost-battalion',
    image: '/images/bosses/time-lost-battalion.png',
    subtitle: 'Zamanda Kayıp Birlik',
  },
  {
    name: 'Sylvestris Dusksong',
    shortName: 'Sylvestris',
    slug: 'sylvestris-dusksong',
    image: '/images/bosses/sylvestris-dusksong.svg',
    subtitle: 'Alacakaranlık Rahibesi',
  },
  {
    name: 'Old Gloomlurker',
    shortName: 'Gloomlurker',
    slug: 'old-gloomlurker',
    image: '/images/bosses/old-gloomlurker.png',
    subtitle: 'Karanlık Orman Canavarı',
  },
  {
    name: 'Gharalis the Abyssal',
    shortName: 'Gharalis',
    slug: 'gharalis-the-abyssal',
    image: '/images/bosses/gharalis-the-abyssal.svg',
    subtitle: 'Derinliklerin Efendisi',
  },
  {
    name: 'Kathris the Haunted',
    shortName: 'Kathris',
    slug: 'kathris-the-haunted',
    image: '/images/bosses/kathris-the-haunted.png',
    subtitle: 'Lanetli Tayf',
  },
  {
    name: 'Anara Chillwind',
    shortName: 'Anara',
    slug: 'anara-chillwind',
    image: '/images/bosses/anara-chillwind.png',
    subtitle: 'Ayaz Büyücüsü',
  },
  {
    name: 'Elder Minderel',
    shortName: 'Minderel',
    slug: 'elder-minderel',
    image: '/images/bosses/elder-minderel.svg',
    subtitle: 'Koru Bilgesi',
  },
  {
    name: 'Tracker Stillwind',
    shortName: 'Stillwind',
    slug: 'tracker-stillwind',
    image: '/images/bosses/tracker-stillwind.svg',
    subtitle: 'Usta İzci Avcı',
  },
  {
    name: 'Council of Thorns',
    shortName: 'Council',
    slug: 'council-of-thorns',
    image: '/images/bosses/council-of-thorns.svg',
    subtitle: 'Dikenler Konseyi',
  },
  {
    name: 'Nythus the Dreambound',
    shortName: 'Nythus',
    slug: 'nythus-the-dreambound',
    image: '/images/bosses/nythus-the-dreambound.svg',
    subtitle: 'Rüya Ejderi',
  },
  {
    name: 'The Wild King',
    shortName: 'Wild King',
    slug: 'the-wild-king',
    image: '/images/bosses/the-wild-king.svg',
    subtitle: 'Hyjal Summit Final Bossu',
  },

  // Onyxia's Lair (40-Man)
  {
    name: 'Onyxia',
    shortName: 'Onyxia',
    slug: 'onyxia',
    image: '/images/avatars/boss-onyxia.jpg',
    subtitle: 'Black Dragonflight Kraliçesi',
  },
]

export const BOSS_PORTRAIT_MAP: Record<string, BossPortraitMeta> = Object.fromEntries(
  BOSS_PORTRAIT_LIST.map((entry) => [entry.name.trim().toLowerCase(), entry]),
)

export function getBossPortrait(bossName: string): BossPortraitMeta {
  const key = bossName.trim().toLowerCase()
  const matched = BOSS_PORTRAIT_MAP[key]
  if (matched) return matched

  const slug = key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'boss'
  return {
    name: bossName,
    shortName: bossName,
    slug,
    image: '',
    subtitle: '',
  }
}
