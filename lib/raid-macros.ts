import type { WowClass } from './guild-data'

export type MacroCategory = 'Genel' | WowClass

export type RaidMacro = {
  id: string
  category: MacroCategory
  title: string
  roleBadge: string
  description: string
  code: string
}

export const MACRO_CATEGORIES: Array<{ id: MacroCategory; label: string }> = [
  { id: 'Genel', label: 'Genel (Raid)' },
  { id: 'Warrior', label: 'Warrior' },
  { id: 'Paladin', label: 'Paladin' },
  { id: 'Hunter', label: 'Hunter' },
  { id: 'Rogue', label: 'Rogue' },
  { id: 'Priest', label: 'Priest' },
  { id: 'Shaman', label: 'Shaman' },
  { id: 'Mage', label: 'Mage' },
  { id: 'Warlock', label: 'Warlock' },
  { id: 'Druid', label: 'Druid' },
]

export const RAID_MACROS: RaidMacro[] = [
  // GENEL
  {
    id: 'gen-pull-10',
    category: 'Genel',
    title: 'DBM 10sn Pull + Ready Check',
    roleBadge: 'Raid Lead / Tank',
    description: 'Raid liderleri için DBM pull sayacı başlatır ve sohbete uyarı düşer.',
    code: `/dbm pull 10\n/rw Pull 10 saniye içinde başlıyor — Pot ve CD'ler hazır!`,
  },
  {
    id: 'gen-skull-cross',
    category: 'Genel',
    title: 'Hızlı Hedef İşareti (Skull / Cross)',
    roleBadge: 'Lider / Assist',
    description: 'Normal basınca hedefe Kurukafa (Skull), Shift ile basınca Çarpı (Cross) koyar.',
    code: `/run SetRaidTarget("target", IsShiftKeyDown() and 7 or 8)`,
  },
  {
    id: 'gen-focus-clear',
    category: 'Genel',
    title: 'Tek Tuş Focus Ata / Temizle',
    roleBadge: 'Herkes',
    description: 'Mouseover veya hedefi Focus’a alır; Shift ile Focus’u temizler (Khalith/Arrax HP takibi için ideal).',
    code: `/clearfocus [mod:shift]\n/focus [@mouseover,exists,nodead][exists,nodead]`,
  },
  {
    id: 'gen-bandage-self',
    category: 'Genel',
    title: 'Kendine Anında Heavy Runecloth Bandage',
    roleBadge: 'Herkes',
    description: 'Hedefini bozmadan kendi üzerine hızlı bandaj basar.',
    code: `/use [@player] Heavy Runecloth Bandage`,
  },

  // WARRIOR
  {
    id: 'war-startattack-bt',
    category: 'Warrior',
    title: 'Startattack + Bloodthirst / Heroic Strike',
    roleBadge: 'DPS / Tank',
    description: 'Hedef değiştirince otomatik vuruşu anında başlatır; rage boşa gitmez.',
    code: `#showtooltip Bloodthirst\n/startattack\n/cast Bloodthirst`,
  },
  {
    id: 'war-def-taunt',
    category: 'Warrior',
    title: 'Defensive Stance + Mouseover Taunt',
    roleBadge: 'Tank',
    description: 'Hangi stance’de olursan ol Defensive Stance geçip mouseover (veya hedef) üzerine Taunt basar.',
    code: `#showtooltip Taunt\n/cast [nostance:2] Defensive Stance\n/cast [@mouseover,harm,nodead][harm] Taunt`,
  },
  {
    id: 'war-panic-wall',
    category: 'Warrior',
    title: 'Acil Durum: Shield Wall + Last Stand + Anons',
    roleBadge: 'Tank',
    description: 'Ağır fiziksel fazlarda savunma CD’lerini açar ve healerlara haber verir.',
    code: `#showtooltip Shield Wall\n/cast [nostance:2] Defensive Stance\n/cast Last Stand\n/cast Shield Wall\n/y SHIELD WALL & LAST STAND AKTİF — HEAL!`,
  },
  {
    id: 'war-pummel-int',
    category: 'Warrior',
    title: 'Focus / Target Pummel Interrupt',
    roleBadge: 'DPS / Tank',
    description: 'Berserker Stance geçip varsa Focus, yoksa aktif hedefe anında Pummel atar (Kathris/Council için zorunlu).',
    code: `#showtooltip Pummel\n/cast [nostance:3] Berserker Stance\n/cast [@focus,harm,nodead][harm] Pummel`,
  },
  {
    id: 'war-zerker-fear',
    category: 'Warrior',
    title: 'Berserker Rage (Anında Fear Kırıcı)',
    roleBadge: 'Herkes (Onyxia)',
    description: 'Onyxia Faz 3 Bellowing Roar öncesi/sırasında Fear’ı kırmak için Berserker Stance + Berserker Rage.',
    code: `#showtooltip Berserker Rage\n/cast [nostance:3] Berserker Stance\n/cast Berserker Rage`,
  },

  // PALADIN
  {
    id: 'pal-mo-cleanse',
    category: 'Paladin',
    title: 'Mouseover Cleanse (Poison / Disease / Magic)',
    roleBadge: 'Healer / Support',
    description: 'Raid frame üzerinden tıklamadan tek tuşla Poison/Disease/Magic temizler.',
    code: `#showtooltip Cleanse\n/cast [@mouseover,help,nodead][help][@player] Cleanse`,
  },
  {
    id: 'pal-mo-freedom',
    category: 'Paladin',
    title: 'Mouseover Blessing of Freedom / Protection',
    roleBadge: 'Support',
    description: 'Normalde Freedom, Shift ile Blessing of Protection (BoP) basar — Khalith Web kiting için hayat kurtarır.',
    code: `#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help] Blessing of Protection; [@mouseover,help,nodead][help][@player] Blessing of Freedom`,
  },
  {
    id: 'pal-mo-heal',
    category: 'Paladin',
    title: 'Stopcasting + Mouseover Flash of Light',
    roleBadge: 'Healer',
    description: 'Mevcut uzun casti iptal edip imlecin altındaki oyuncuya anında Flash of Light atar.',
    code: `#showtooltip Flash of Light\n/stopcasting\n/cast [@mouseover,help,nodead][help][@player] Flash of Light`,
  },
  {
    id: 'pal-loh-emergency',
    category: 'Paladin',
    title: 'Mouseover Lay on Hands + Raid Anons',
    roleBadge: 'Healer / Tank',
    description: 'Ölmek üzere olan tanka veya oyuncuya Lay on Hands basıp diğer healerlara CD bilgisini verir.',
    code: `#showtooltip Lay on Hands\n/stopcasting\n/cast [@mouseover,help,nodead][help] Lay on Hands\n/y LAY ON HANDS KULLANILDI!`,
  },

  // HUNTER
  {
    id: 'hun-pet-mark',
    category: 'Hunter',
    title: "Hunter's Mark + Pet Attack + Auto Shot",
    roleBadge: 'DPS',
    description: 'Tek tuşla hedefi işaretler, peti saldırıya yollar ve Auto Shot başlatır.',
    code: `#showtooltip Hunter's Mark\n/cast Hunter's Mark\n/petattack\n/cast !Auto Shot`,
  },
  {
    id: 'hun-fd-passive',
    category: 'Hunter',
    title: 'Stopcasting + Feign Death + Pet Passive',
    roleBadge: 'DPS',
    description: 'Threat sıfırlamak için casti keser, peti geri çeker ve Feign Death basar.',
    code: `#showtooltip Feign Death\n/stopcasting\n/petpassive\n/cast Feign Death`,
  },
  {
    id: 'hun-tranq-shot',
    category: 'Hunter',
    title: 'Stopcasting + Tranquilizing Shot + Anons',
    roleBadge: 'DPS (Council/Frenzy)',
    description: 'Boss üzerindeki Frenzy/Enrage etkisini anında siler ve diğer Hunterlara sırayı bildirir.',
    code: `#showtooltip Tranquilizing Shot\n/stopcasting\n/cast [@mouseover,harm,nodead][harm] Tranquilizing Shot\n/s >> %t üzerine TRANQ SHOT atıldı! <<`,
  },
  {
    id: 'hun-aspect-swap',
    category: 'Hunter',
    title: 'Aspect of the Hawk ↔ Nature Res (Wild)',
    roleBadge: 'DPS / Utility',
    description: 'Tangleclaw ve Hyjal için DPS Aspect ile Aspect of the Wild arasında tek tuş geçiş yapar.',
    code: `/castsequence Aspect of the Wild, Aspect of the Hawk`,
  },

  // ROGUE
  {
    id: 'rog-start-ss',
    category: 'Rogue',
    title: 'Startattack + Sinister Strike / Backstab',
    roleBadge: 'Melee DPS',
    description: 'Hedef öldükten sonra enerji birikmesini beklerken otomatik saldırıyı açar; Shift ile Backstab atar.',
    code: `#showtooltip\n/startattack\n/cast [mod:shift] Backstab; Sinister Strike`,
  },
  {
    id: 'rog-kick-focus',
    category: 'Rogue',
    title: 'Focus / Mouseover / Target Kick Interrupt',
    roleBadge: 'Melee DPS',
    description: 'Kathris Shriek veya Tranquility kesmek için mouseover veya focus hedefine anında Kick atar.',
    code: `#showtooltip Kick\n/cast [@mouseover,harm,nodead][@focus,harm,nodead][harm] Kick`,
  },
  {
    id: 'rog-vanish-safe',
    category: 'Rogue',
    title: 'Güvenli Threat Sıfırlama (Stopattack + Vanish)',
    roleBadge: 'Melee DPS',
    description: 'Otomatik saldırıyı kesip Vanish ile stealth bozulmadan temiz agro düşürür.',
    code: `#showtooltip Vanish\n/stopattack\n/cast Vanish`,
  },
  {
    id: 'rog-burst-cd',
    category: 'Rogue',
    title: 'Totem & Burn Burst (Blade Flurry + Adrenaline Rush)',
    roleBadge: 'Melee DPS',
    description: 'Cleave ve kısa burst pencerelerinde tüm Rogue hasar CD’lerini tek tuşta açar.',
    code: `#showtooltip Adrenaline Rush\n/cast Blade Flurry\n/cast Adrenaline Rush\n/use 13`,
  },

  // PRIEST
  {
    id: 'pri-mo-pws',
    category: 'Priest',
    title: 'Mouseover Power Word: Shield',
    roleBadge: 'Healer',
    description: 'Blizzard, koza veya spike öncesi hızlıca imleçteki oyuncuya kalkan atar.',
    code: `#showtooltip Power Word: Shield\n/cast [@mouseover,help,nodead][help][@player] Power Word: Shield`,
  },
  {
    id: 'pri-mo-heal',
    category: 'Priest',
    title: 'Stopcasting + Mouseover Flash Heal / Renew',
    roleBadge: 'Healer',
    description: 'Normalde Flash Heal, Shift basılıyken Renew atar.',
    code: `#showtooltip\n/stopcasting\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help] Renew; [@mouseover,help,nodead][help][@player] Flash Heal`,
  },
  {
    id: 'pri-mo-dispel',
    category: 'Priest',
    title: 'Mouseover Dispel Magic / Abolish Disease',
    roleBadge: 'Healer',
    description: 'Normalde Dispel Magic, Shift ile Abolish Disease (Ancient of Decay Mycosis için ideal).',
    code: `#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help] Abolish Disease; [@mouseover,exists,nodead][exists][@player] Dispel Magic`,
  },
  {
    id: 'pri-fear-ward',
    category: 'Priest',
    title: 'Onyxia MT Üzerine Hızlı Fear Ward',
    roleBadge: 'Dwarf Priest',
    description: 'Mouseover veya hedefe Fear Ward atıp tankı Bellowing Roar’a karşı korur.',
    code: `#showtooltip Fear Ward\n/cast [@mouseover,help,nodead][help] Fear Ward\n/w %t Fear Ward aktif!`,
  },

  // SHAMAN
  {
    id: 'sha-mo-heal',
    category: 'Shaman',
    title: 'Mouseover Chain Heal / Lesser Healing Wave',
    roleBadge: 'Resto Shaman',
    description: 'Normal basınca Chain Heal, Shift ile hızlı acil tek hedef Lesser Healing Wave atar.',
    code: `#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help] Lesser Healing Wave; [@mouseover,help,nodead][help][@player] Chain Heal`,
  },
  {
    id: 'sha-mo-cure',
    category: 'Shaman',
    title: 'Mouseover Cure Poison / Cure Disease',
    roleBadge: 'Healer / Support',
    description: 'Zehir (Arrax/Gharalis) ve hastalık temizliğini hedef değiştirmeden yapar.',
    code: `#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help] Cure Disease; [@mouseover,help,nodead][help][@player] Cure Poison`,
  },
  {
    id: 'sha-es-kick',
    category: 'Shaman',
    title: 'Stopcasting + Earth Shock (Rank 1) Interrupt',
    roleBadge: 'DPS / Healer',
    description: 'Mana harcamadan ve büyü castini beklemeden anında büyü keser.',
    code: `#showtooltip Earth Shock\n/stopcasting\n/cast [@mouseover,harm,nodead][@focus,harm,nodead][harm] Earth Shock(Rank 1)`,
  },
  {
    id: 'sha-ns-panic',
    category: 'Shaman',
    title: "Nature's Swiftness + Anında Healing Wave",
    roleBadge: 'Resto Shaman',
    description: 'Tank veya raid ölüm sınırındayken anında instant büyük heal çıkarır.',
    code: `#showtooltip Nature's Swiftness\n/stopcasting\n/cast Nature's Swiftness\n/cast [@mouseover,help,nodead][help][@player] Healing Wave`,
  },

  // MAGE
  {
    id: 'mag-cs-int',
    category: 'Mage',
    title: 'Stopcasting + Counterspell (Focus/Mouseover)',
    roleBadge: 'DPS',
    description: 'Atmakta olduğun Frostbolt/Fireball’ı anında iptal edip Counterspell atar.',
    code: `#showtooltip Counterspell\n/stopcasting\n/cast [@mouseover,harm,nodead][@focus,harm,nodead][harm] Counterspell`,
  },
  {
    id: 'mag-mo-decurse',
    category: 'Mage',
    title: 'Mouseover Remove Lesser Curse',
    roleBadge: 'DPS / Utility',
    description: 'Sylvestris ve Kathris dövüşlerinde raid frame üzerinden hızlı Decurse atar.',
    code: `#showtooltip Remove Lesser Curse\n/cast [@mouseover,help,nodead][help][@player] Remove Lesser Curse`,
  },
  {
    id: 'mag-iceblock-cancel',
    category: 'Mage',
    title: 'Tek Tuş Ice Block Aç / İptal Et',
    roleBadge: 'DPS',
    description: 'İlk basışta Ice Block’a girer (hasar/debuff siler), ikinci basışta anında çıkar.',
    code: `#showtooltip Ice Block\n/stopcasting\n/cancelaura Ice Block\n/cast Ice Block`,
  },
  {
    id: 'mag-ap-pom',
    category: 'Mage',
    title: 'Arcane Power + Trinket + Burst',
    roleBadge: 'DPS',
    description: 'Burn fazlarında trinket ve Arcane Power’ı tek tuşla aktif eder.',
    code: `#showtooltip Arcane Power\n/cast Arcane Power\n/use 13\n/cast Presence of Mind`,
  },

  // WARLOCK
  {
    id: 'loc-pet-coe',
    category: 'Warlock',
    title: 'Curse of the Elements + Pet Attack',
    roleBadge: 'DPS / Support',
    description: 'Ana bossa Elements lanetini atıp peti anında saldırıya gönderir.',
    code: `#showtooltip Curse of the Elements\n/cast Curse of the Elements\n/petattack`,
  },
  {
    id: 'loc-direct-totem',
    category: 'Warlock',
    title: 'Totem & Koza Direct Nuke (Shadow Bolt + Pet)',
    roleBadge: 'DPS (Tangleclaw/Khalith)',
    description: 'DoT işlemeyen Elder Tangleclaw totemlerine veya Tavan Kozasına mouseover Shadow Bolt + Pet vurur.',
    code: `#showtooltip Shadow Bolt\n/petattack [@mouseover,harm,nodead][harm]\n/cast [@mouseover,harm,nodead][harm] Shadow Bolt`,
  },
  {
    id: 'loc-banish-focus',
    category: 'Warlock',
    title: 'Mouseover / Focus Banish',
    roleBadge: 'DPS / CC',
    description: 'Kontrol edilecek elementel/demon add’e hedef değiştirmeden Banish atar.',
    code: `#showtooltip Banish\n/cast [@mouseover,harm,nodead][@focus,harm,nodead][harm] Banish`,
  },
  {
    id: 'loc-ss-announce',
    category: 'Warlock',
    title: 'Soulstone Kullan + Raid Duyurusu',
    roleBadge: 'Utility',
    description: 'Seçili tank veya healera Soulstone bağlar ve chate bildirir.',
    code: `/use [@mouseover,help,nodead][help] Major Soulstone\n/ra >> %t üzerine Soulstone atıldı! <<`,
  },

  // DRUID
  {
    id: 'dru-mo-hot',
    category: 'Druid',
    title: 'Mouseover Rejuvenation / Regrowth',
    roleBadge: 'Resto Druid',
    description: 'Normalde Rejuvenation, Shift basılıyken Regrowth uygular.',
    code: `#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help] Regrowth; [@mouseover,help,nodead][help][@player] Rejuvenation`,
  },
  {
    id: 'dru-mo-abolish',
    category: 'Druid',
    title: 'Mouseover Abolish Poison / Remove Curse',
    roleBadge: 'Healer / Support',
    description: 'Normalde Abolish Poison (Arrax / Minderel), Shift ile Remove Curse atar.',
    code: `#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help] Remove Curse; [@mouseover,help,nodead][help][@player] Abolish Poison`,
  },
  {
    id: 'dru-innervate',
    category: 'Druid',
    title: 'Mouseover Innervate + Whisper Uyarısı',
    roleBadge: 'Utility',
    description: 'Hedef değiştirmeden healer dostuna Innervate basar ve fısıltı gönderir.',
    code: `#showtooltip Innervate\n/cast [@mouseover,help,nodead][help][@player] Innervate\n/run if UnitExists("mouseover") then SendChatMessage("Innervate sende!","WHISPER",nil,UnitName("mouseover")) end`,
  },
  {
    id: 'dru-ns-ht',
    category: 'Druid',
    title: "Nature's Swiftness + Anında Healing Touch",
    roleBadge: 'Resto Druid',
    description: 'Tank kritik HP’ye düştüğünde cast beklemeden instant Healing Touch çıkarır.',
    code: `#showtooltip Nature's Swiftness\n/stopcasting\n/cast Nature's Swiftness\n/cast [@mouseover,help,nodead][help][@player] Healing Touch`,
  },
]
