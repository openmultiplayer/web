// Weapons, death reasons and their IDs, from the old docs/scripting/resources/weaponids.md table. Shown by src/components/IdBrowser.
// The page reads these entries, so edit them here.

export type Weapon = {
  id?: number;
  name: string;
  icon?: string;
  death?: string;
  constant?: string;
  slot?: number;
  model?: number;
  clip?: string;
  interchangeable?: string;
  notes?: string;
};

export const WEAPONS: Weapon[] = [
  {
    id: 0,
    name: "Fist",
    icon: "https://assets.open.mp/assets/images/weaponIcons/fist.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-fist.gif",
    constant: "WEAPON_FIST",
    slot: 0,
  },
  {
    id: 1,
    name: "Brass Knuckles",
    icon: "https://assets.open.mp/assets/images/weaponIcons/brassKnuckles.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-brassKnuckles.gif",
    constant: "WEAPON_BRASSKNUCKLE",
    slot: 0,
    model: 331,
  },
  {
    id: 2,
    name: "Golf Club",
    icon: "https://assets.open.mp/assets/images/weaponIcons/golfClub.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-golfClub.gif",
    constant: "WEAPON_GOLFCLUB",
    slot: 1,
    model: 333,
  },
  {
    id: 3,
    name: "Nite Stick",
    icon: "https://assets.open.mp/assets/images/weaponIcons/nightStick.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-nightstick.gif",
    constant: "WEAPON_NITESTICK",
    slot: 1,
    model: 334,
  },
  {
    id: 4,
    name: "Knife",
    icon: "https://assets.open.mp/assets/images/weaponIcons/knife.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-knife.gif",
    constant: "WEAPON_KNIFE",
    slot: 1,
    model: 335,
    notes:
      "Can de-sync players when their throat is cut (they appear dead to other players). Also, knife death may not sync for players killed in AFK",
  },
  {
    id: 5,
    name: "Baseball Bat",
    icon: "https://assets.open.mp/assets/images/weaponIcons/baseballBat.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-baseballBat.gif",
    constant: "WEAPON_BAT",
    slot: 1,
    model: 336,
  },
  {
    id: 6,
    name: "Shovel",
    icon: "https://assets.open.mp/assets/images/weaponIcons/shovel.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-shovel.gif",
    constant: "WEAPON_SHOVEL",
    slot: 1,
    model: 337,
  },
  {
    id: 7,
    name: "Pool Cue",
    icon: "https://assets.open.mp/assets/images/weaponIcons/poolCue.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-poolCue.gif",
    constant: "WEAPON_POOLSTICK",
    slot: 1,
    model: 338,
  },
  {
    id: 8,
    name: "Katana",
    icon: "https://assets.open.mp/assets/images/weaponIcons/katana.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-katana.gif",
    constant: "WEAPON_KATANA",
    slot: 1,
    model: 339,
    notes: "Can not decapitate players (like in single-player)",
  },
  {
    id: 9,
    name: "Chainsaw",
    icon: "https://assets.open.mp/assets/images/weaponIcons/chainsaw.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-chainsaw.gif",
    constant: "WEAPON_CHAINSAW",
    slot: 1,
    model: 341,
  },
  {
    id: 10,
    name: "Dildo",
    icon: "https://assets.open.mp/assets/images/weaponIcons/purpleDildo.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-purpleDildo.gif",
    constant: "WEAPON_DILDO",
    slot: 10,
    model: 321,
  },
  {
    id: 11,
    name: "Dildo",
    icon: "https://assets.open.mp/assets/images/weaponIcons/dildo.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-dildo.gif",
    constant: "WEAPON_DILDO2",
    slot: 10,
    model: 322,
  },
  {
    id: 12,
    name: "Vibrator",
    icon: "https://assets.open.mp/assets/images/weaponIcons/vibrator.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-vibrator.gif",
    constant: "WEAPON_VIBRATOR",
    slot: 10,
    model: 323,
  },
  {
    id: 13,
    name: "Vibrator",
    icon: "https://assets.open.mp/assets/images/weaponIcons/silverVibrator.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-silverVibrator.gif",
    constant: "WEAPON_VIBRATOR2",
    slot: 10,
    model: 324,
  },
  {
    id: 14,
    name: "Flowers",
    icon: "https://assets.open.mp/assets/images/weaponIcons/flowers.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-flowers.gif",
    constant: "WEAPON_FLOWER",
    slot: 10,
    model: 325,
  },
  {
    id: 15,
    name: "Cane",
    icon: "https://assets.open.mp/assets/images/weaponIcons/cane.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-cane.gif",
    constant: "WEAPON_CANE",
    slot: 10,
    model: 326,
  },
  {
    id: 16,
    name: "Grenade",
    icon: "https://assets.open.mp/assets/images/weaponIcons/grenade.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-grenade.gif",
    constant: "WEAPON_GRENADE",
    slot: 8,
    model: 342,
    clip: "1",
    interchangeable: "No",
    notes:
      "Does not produce fire. Only synced for players that were streamed-in when a grenade was thrown",
  },
  {
    id: 17,
    name: "Teargas",
    icon: "https://assets.open.mp/assets/images/weaponIcons/tearGas.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-tearGas.gif",
    constant: "WEAPON_TEARGAS",
    slot: 8,
    model: 343,
    clip: "1",
    interchangeable: "No",
    notes:
      "The coughing effect is disabled in SA-MP. Only synced for players that were streamed-in when a tear gas grenade was thrown",
  },
  {
    id: 18,
    name: "Molotov Cocktail",
    icon: "https://assets.open.mp/assets/images/weaponIcons/molotovCocktail.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-molotovCocktail.gif",
    constant: "WEAPON_MOLTOV",
    slot: 8,
    model: 344,
    clip: "1",
    interchangeable: "No",
    notes:
      "Produces fire. Only synced for players that were streamed-in when a molotov cocktail was thrown",
  },
  {
    id: 22,
    name: "Colt 45",
    icon: "https://assets.open.mp/assets/images/weaponIcons/9mm.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-9mm.gif",
    constant: "WEAPON_COLT45",
    slot: 2,
    model: 346,
    clip: "17 (34 for dual gun)",
    interchangeable: "No",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 23,
    name: "Silenced Pistol",
    icon: "https://assets.open.mp/assets/images/weaponIcons/silenced9mm.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-silenced9mm.gif",
    constant: "WEAPON_SILENCED",
    slot: 2,
    model: 347,
    clip: "17",
    interchangeable: "No",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 24,
    name: "Desert Eagle",
    icon: "https://assets.open.mp/assets/images/weaponIcons/desertEagle.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-desertEagle.gif",
    constant: "WEAPON_DEAGLE",
    slot: 2,
    model: 348,
    clip: "7",
    interchangeable: "No",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 25,
    name: "Shotgun",
    icon: "https://assets.open.mp/assets/images/weaponIcons/shotgun.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-shotgun.gif",
    constant: "WEAPON_SHOTGUN",
    slot: 3,
    model: 349,
    clip: "1",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 26,
    name: "Sawn-off Shotgun",
    icon: "https://assets.open.mp/assets/images/weaponIcons/sawnoffShotgun.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-sawnoffShotgun.gif",
    constant: "WEAPON_SAWEDOFF",
    slot: 3,
    model: 350,
    clip: "2 (4 for dual gun)",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 27,
    name: "Combat Shotgun",
    icon: "https://assets.open.mp/assets/images/weaponIcons/combatShotgun.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-combatShotgun.gif",
    constant: "WEAPON_SHOTGSPA",
    slot: 3,
    model: 351,
    clip: "7",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 28,
    name: "UZI",
    icon: "https://assets.open.mp/assets/images/weaponIcons/microSMG-Uzi.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-microSMG-Uzi.gif",
    constant: "WEAPON_UZI",
    slot: 4,
    model: 352,
    clip: "50 (100 for dual gun)",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 29,
    name: "MP5",
    icon: "https://assets.open.mp/assets/images/weaponIcons/mp5.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-mp5.gif",
    constant: "WEAPON_MP5",
    slot: 4,
    model: 353,
    clip: "30",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 30,
    name: "AK-47",
    icon: "https://assets.open.mp/assets/images/weaponIcons/ak47.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-ak47.gif",
    constant: "WEAPON_AK47",
    slot: 5,
    model: 355,
    clip: "30",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 31,
    name: "M4",
    icon: "https://assets.open.mp/assets/images/weaponIcons/m4.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-m4.gif",
    constant: "WEAPON_M4",
    slot: 5,
    model: 356,
    clip: "50",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 32,
    name: "TEC9",
    icon: "https://assets.open.mp/assets/images/weaponIcons/tec9.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-tec9.gif",
    constant: "WEAPON_TEC9",
    slot: 4,
    model: 372,
    clip: "50 (100 for dual gun)",
    interchangeable: "Yes",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
  },
  {
    id: 33,
    name: "Rifle",
    icon: "https://assets.open.mp/assets/images/weaponIcons/countryRifle.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-countryRifle.gif",
    constant: "WEAPON_RIFLE",
    slot: 6,
    model: 357,
    clip: "1",
    interchangeable: "No",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel), but it won't have any effect",
  },
  {
    id: 34,
    name: "Sniper Rifle",
    icon: "https://assets.open.mp/assets/images/weaponIcons/sniperRifle.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-sniperRifle.gif",
    constant: "WEAPON_SNIPER",
    slot: 6,
    model: 358,
    clip: "1",
    interchangeable: "No",
    notes:
      "Skill can be set with [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel), but it won't have any effect",
  },
  {
    id: 35,
    name: "Rocket Launcher",
    icon: "https://assets.open.mp/assets/images/weaponIcons/rpg.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-rpg.gif",
    constant: "WEAPON_ROCKETLAUNCHER",
    slot: 7,
    model: 359,
    clip: "1",
    interchangeable: "No",
    notes:
      "Only synced for players that were streamed-in when the projectile was launched",
  },
  {
    id: 36,
    name: "Heat Seeker",
    icon: "https://assets.open.mp/assets/images/weaponIcons/hsRocket.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-hsRocket.gif",
    constant: "WEAPON_HEATSEEKER",
    slot: 7,
    model: 360,
    clip: "1",
    interchangeable: "No",
    notes:
      "Lock-on is not synced. Only synced for players that were streamed-in when the projectile was launched",
  },
  {
    id: 37,
    name: "Flamethrower",
    icon: "https://assets.open.mp/assets/images/weaponIcons/flame-Thrower.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-flameThrower.gif",
    constant: "WEAPON_FLAMETHROWER",
    slot: 7,
    model: 361,
    clip: "500 (shows in game as 50)",
    interchangeable: "No",
    notes:
      "This is used by a damage by fire, even when the fire is created by a rocket explosion or a molotov. Produced fire does not sync between players",
  },
  {
    id: 38,
    name: "Minigun",
    icon: "https://assets.open.mp/assets/images/weaponIcons/minigun.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-minigun.gif",
    constant: "WEAPON_MINIGUN",
    slot: 7,
    model: 362,
    clip: "500",
    interchangeable: "No",
  },
  {
    id: 39,
    name: "Satchel Explosives",
    icon: "https://assets.open.mp/assets/images/weaponIcons/satchelCharge.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-satchelCharge.gif",
    constant: "WEAPON_SATCHEL",
    slot: 8,
    model: 363,
    clip: "1",
    interchangeable: "No",
    notes:
      "Only synced for players that were streamed-in when the satchels were thrown",
  },
  {
    id: 40,
    name: "Bomb",
    icon: "https://assets.open.mp/assets/images/weaponIcons/detonator.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-detonator.gif",
    constant: "WEAPON_BOMB",
    slot: 12,
    model: 364,
    notes:
      "Given automatically when players throw a satchel charge (see ID 39). It also detonates bombs thrown by other players",
  },
  {
    id: 41,
    name: "Spray Can",
    icon: "https://assets.open.mp/assets/images/weaponIcons/spraycan.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-sprayCan.gif",
    constant: "WEAPON_SPRAYCAN",
    slot: 9,
    model: 365,
    clip: "500",
    interchangeable: "No",
    notes: "Players that are sprayed choke",
  },
  {
    id: 42,
    name: "Fire Extinguisher",
    icon: "https://assets.open.mp/assets/images/weaponIcons/fireExtinguisher.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-fireExtinguisher.gif",
    constant: "WEAPON_FIREEXTINGUISHER",
    slot: 9,
    model: 366,
    clip: "500",
    interchangeable: "No",
    notes: "Players that are sprayed choke",
  },
  {
    id: 43,
    name: "Camera",
    icon: "https://assets.open.mp/assets/images/weaponIcons/camera.png",
    death: "https://assets.open.mp/assets/images/deathIcons/death-camera.gif",
    constant: "WEAPON_CAMERA",
    slot: 9,
    model: 367,
    clip: "36",
    interchangeable: "No",
    notes:
      "Saves photos to player's gallery if enabled via pause menu (`My Documents\GTA San Andreas User Files\Gallery`)",
  },
  {
    id: 44,
    name: "Night Vision",
    icon: "https://assets.open.mp/assets/images/weaponIcons/nightVisGoggles.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-nightVisGoggles.gif",
    constant: "WEAPON_NIGHT_VISION_GOGGLES",
    slot: 11,
    model: 368,
    notes: "Visual effects show for all players (fixed in open.mp)",
  },
  {
    id: 45,
    name: "Thermal Goggles",
    icon: "https://assets.open.mp/assets/images/weaponIcons/thermalGoggles.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-thermalGoggles.gif",
    constant: "WEAPON_THERMAL_GOGGLES",
    slot: 11,
    model: 369,
    notes: "Visual effects show for all players (fixed in open.mp)",
  },
  {
    id: 46,
    name: "Parachute",
    icon: "https://assets.open.mp/assets/images/weaponIcons/parachute.png",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-parachute.gif",
    constant: "WEAPON_PARACHUTE",
    slot: 11,
    model: 371,
    notes:
      "Players will die if teleported while diving with a parachute (can be fixed using [ResetPlayerWeapons](../functions/ResetPlayerWeapons)). Parachutes are given when bailing out of aircraft (omit from anti-cheat checks)",
  },
  {
    name: "Cellphone",
    icon: "https://assets.open.mp/assets/images/weaponIcons/cellphone.png",
    notes: "Cut from the game.",
  },
  {
    name: "Jetpack",
    icon: "https://assets.open.mp/assets/images/weaponIcons/jetpack.png",
    model: 370,
    notes:
      "Doesn't work as a weapon. See [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction).",
  },
  {
    name: "Skateboard",
    icon: "https://assets.open.mp/assets/images/weaponIcons/skateboard.png",
    notes: "Cut from the game.",
  },
  {
    id: 47,
    name: "Fake Pistol",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-fakePistol.gif",
    notes:
      "Only a death icon, can not be used in [GivePlayerWeapon](../functions/GivePlayerWeapon) etc.",
  },
  {
    id: 49,
    name: "Vehicle",
    death: "https://assets.open.mp/assets/images/deathIcons/death-vehicle.gif",
    constant: "WEAPON_VEHICLE",
    notes:
      "Only a death icon, can not be used in [GivePlayerWeapon](../functions/GivePlayerWeapon) etc.",
  },
  {
    id: 50,
    name: "Helicopter Blades",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-heliBlades.gif",
    constant: "REASON_HELICOPTER_BLADES",
    notes:
      "Only a death icon, can not be used in [GivePlayerWeapon](../functions/GivePlayerWeapon) etc.",
  },
  {
    id: 51,
    name: "Explosion",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-explosion.gif",
    constant: "REASON_EXPLOSION",
    notes:
      "Only a death icon, can not be used in [GivePlayerWeapon](../functions/GivePlayerWeapon) etc. This may sometimes be used at an indirect damage through an exploding rocket or grenade",
  },
  {
    id: 53,
    name: "Drowned",
    death: "https://assets.open.mp/assets/images/deathIcons/death-drowned.gif",
    constant: "WEAPON_DROWN",
    notes:
      "Only a death icon, can not be used in [GivePlayerWeapon](../functions/GivePlayerWeapon) etc.",
  },
  {
    id: 54,
    name: "Splat",
    death: "https://assets.open.mp/assets/images/deathIcons/death-splat.gif",
    constant: "WEAPON_COLLISION",
    notes:
      "Only a death icon, can not be used in [GivePlayerWeapon](../functions/GivePlayerWeapon) etc.",
  },
  {
    id: 200,
    name: "Connect",
    death: "https://assets.open.mp/assets/images/deathIcons/death-connect.gif",
    constant: "REASON_CONNECT",
    notes: "Only usable in [SendDeathMessage](../functions/SendDeathMessage)",
  },
  {
    id: 201,
    name: "Disconnect",
    death:
      "https://assets.open.mp/assets/images/deathIcons/death-disconnect.gif",
    constant: "REASON_DISCONNECT",
    notes: "Only usable in [SendDeathMessage](../functions/SendDeathMessage)",
  },
  {
    id: 255,
    name: "Suicide",
    death: "https://assets.open.mp/assets/images/deathIcons/death-suicide.gif",
    constant: "REASON_SUICIDE",
    notes:
      "Only a death icon, can not be used in [GivePlayerWeapon](../functions/GivePlayerWeapon) etc. Used when a player gets 0 HP by SetPlayerHealth, exploding in a vehicle etc.",
  },
];

export type WeaponTranslation = { name?: string; notes?: string; clip?: string };

export const WEAPON_TRANSLATIONS: Record<string, Record<string, WeaponTranslation>> = {
  "zh-CN": {
    "0": {
      "name": "拳头"
    },
    "1": {
      "name": "黄铜指虎"
    },
    "2": {
      "name": "高尔夫球杆"
    },
    "3": {
      "name": "警棍"
    },
    "4": {
      "name": "匕首",
      "notes": "割喉动作可能导致玩家同步异常（其他玩家视角显示为死亡状态）。AFK 玩家被匕首击杀时可能不同步"
    },
    "5": {
      "name": "棒球棍"
    },
    "6": {
      "name": "铁铲"
    },
    "7": {
      "name": "台球杆"
    },
    "8": {
      "name": "武士刀",
      "notes": "无法实现单人模式中的斩首效果"
    },
    "9": {
      "name": "电锯"
    },
    "10": {
      "name": "假阳具"
    },
    "11": {
      "name": "假阳具"
    },
    "12": {
      "name": "震动棒"
    },
    "13": {
      "name": "震动棒"
    },
    "14": {
      "name": "花束"
    },
    "15": {
      "name": "手杖"
    },
    "16": {
      "name": "手雷",
      "notes": "不会产生火焰效果。仅对投掷时已加载的玩家同步",
      "clip": "1"
    },
    "17": {
      "name": "催泪瓦斯",
      "notes": "SA-MP 中已禁用咳嗽效果。仅对投掷时已加载的玩家同步",
      "clip": "1"
    },
    "18": {
      "name": "燃烧瓶",
      "notes": "会产生火焰效果。仅对投掷时已加载的玩家同步",
      "clip": "1"
    },
    "22": {
      "name": "柯尔特 45",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "17 (双持时 34)"
    },
    "23": {
      "name": "消音手枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "17"
    },
    "24": {
      "name": "沙漠之鹰",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "7"
    },
    "25": {
      "name": "霰弹枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "1"
    },
    "26": {
      "name": "短管霰弹枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "2 (双持时 4)"
    },
    "27": {
      "name": "战斗霰弹枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "7"
    },
    "28": {
      "name": "乌兹冲锋枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "50 (双持时 100)"
    },
    "29": {
      "name": "MP5 冲锋枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "30"
    },
    "30": {
      "name": "AK-47",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "30"
    },
    "31": {
      "name": "M4 卡宾枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "50"
    },
    "32": {
      "name": "TEC-9 冲锋枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级",
      "clip": "50 (双持时 100)"
    },
    "33": {
      "name": "乡村步枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级（但无实际效果）",
      "clip": "1"
    },
    "34": {
      "name": "狙击步枪",
      "notes": "可通过 [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel) 设置技能等级（但无实际效果）",
      "clip": "1"
    },
    "35": {
      "name": "火箭发射器",
      "notes": "仅对发射时已加载的玩家同步",
      "clip": "1"
    },
    "36": {
      "name": "热追踪火箭",
      "notes": "锁定功能不同步。仅对发射时已加载的玩家同步",
      "clip": "1"
    },
    "37": {
      "name": "火焰喷射器",
      "notes": "火箭爆炸或燃烧瓶引发的火焰伤害也使用此 ID。产生的火焰效果不同步",
      "clip": "500 (显示为 50)"
    },
    "38": {
      "name": "火神机枪",
      "clip": "500"
    },
    "39": {
      "name": "遥控炸弹",
      "notes": "仅对投掷时已加载的玩家同步",
      "clip": "1"
    },
    "40": {
      "name": "起爆器",
      "notes": "玩家投掷遥控炸弹时自动获得。也可引爆其他玩家投掷的炸弹"
    },
    "41": {
      "name": "喷漆罐",
      "notes": "被喷漆的玩家会触发窒息动画",
      "clip": "500"
    },
    "42": {
      "name": "灭火器",
      "notes": "被喷射的玩家会窒息",
      "clip": "500"
    },
    "43": {
      "name": "相机",
      "notes": "通过暂停菜单启用后，拍摄的照片将保存至玩家图库（路径：`我的文档\\GTA San Andreas User Files\\Gallery`）",
      "clip": "36"
    },
    "44": {
      "name": "夜视镜",
      "notes": "所有玩家都会看到视觉效果（已在 open.mp 中修复）"
    },
    "45": {
      "name": "热成像镜",
      "notes": "所有玩家都会看到视觉效果（已在 open.mp 中修复）"
    },
    "46": {
      "name": "降落伞",
      "notes": "使用降落伞俯冲时传送会导致死亡（可通过[ResetPlayerWeapons](../functions/ResetPlayerWeapons)修复）。弃机时自动获得（需在反作弊检测中豁免）"
    },
    "47": {
      "name": "假手枪",
      "notes": "仅作为死亡图标，无法通过[GivePlayerWeapon](../functions/GivePlayerWeapon)等函数使用"
    },
    "49": {
      "name": "载具",
      "notes": "仅作为死亡图标，无法通过[GivePlayerWeapon](../functions/GivePlayerWeapon)等函数使用"
    },
    "50": {
      "name": "直升机旋翼",
      "notes": "仅作为死亡图标，无法通过[GivePlayerWeapon](../functions/GivePlayerWeapon)等函数使用"
    },
    "51": {
      "name": "爆炸",
      "notes": "仅作为死亡图标，无法通过[GivePlayerWeapon](../functions/GivePlayerWeapon)等函数使用。可能通过火箭/手榴弹间接伤害触发"
    },
    "53": {
      "name": "溺水",
      "notes": "仅作为死亡图标，无法通过[GivePlayerWeapon](../functions/GivePlayerWeapon)等函数使用"
    },
    "54": {
      "name": "碰撞",
      "notes": "仅作为死亡图标，无法通过[GivePlayerWeapon](../functions/GivePlayerWeapon)等函数使用"
    },
    "200": {
      "name": "连接",
      "notes": "专用于[SendDeathMessage](../functions/SendDeathMessage)"
    },
    "201": {
      "name": "断开连接",
      "notes": "专用于[SendDeathMessage](../functions/SendDeathMessage)"
    },
    "255": {
      "name": "自杀",
      "notes": "仅作为死亡图标。当玩家通过 SetPlayerHealth 设 0 血、载具爆炸等情况触发"
    },
    "Cellphone": {
      "name": "手机",
      "notes": "已从游戏移除"
    },
    "Jetpack": {
      "name": "喷气背包",
      "notes": "无法作为武器使用，详见[SetPlayerSpecialAction](../functions/SetPlayerSpecialAction)"
    },
    "Skateboard": {
      "name": "滑板",
      "notes": "已从游戏移除"
    }
  },
  "pt-BR": {
    "4": {
      "notes": "Pode dessincronizar jogadores quando sua garganta é cortada (eles parecem mortos para outros jogadores). Além disso, a morte por faca pode não ser sincronizada para jogadores mortos em AFK"
    },
    "8": {
      "notes": "Não é possível decapitar jogadores (como no modo single player)"
    },
    "16": {
      "notes": "Não produz fogo. Sincronizado apenas para jogadores que fizeram streaming quando uma granada foi lançada"
    },
    "17": {
      "notes": "O efeito de tosse está desativado em SA-MP. Sincronizado apenas para jogadores que foram transmitidos quando uma granada de gás lacrimogêneo foi lançada"
    },
    "18": {
      "notes": "Produz fogo. Sincronizado apenas para jogadores que foram transmitidos quando um coquetel molotov foi lançado"
    },
    "22": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
      "clip": "17 (34 para arma dupla)"
    },
    "23": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "24": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "25": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "26": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
      "clip": "2 (4 para arma dupla)"
    },
    "27": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "28": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
      "clip": "50 (100 para arma dupla)"
    },
    "29": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "30": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "31": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "32": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)",
      "clip": "50 (100 para arma dupla)"
    },
    "33": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel), mas não terá nenhum efeito"
    },
    "34": {
      "notes": "A habilidade pode ser definida com [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel), mas não terá nenhum efeito"
    },
    "35": {
      "notes": "Sincronizado apenas para jogadores que foram transmitidos quando o projétil foi lançado"
    },
    "36": {
      "notes": "O bloqueio não está sincronizado. Sincronizado apenas para jogadores que foram transmitidos quando o projétil foi lançado"
    },
    "37": {
      "notes": "Isso é usado para causar danos por fogo, mesmo quando o fogo é criado pela explosão de um foguete ou molotov. O fogo produzido não sincroniza entre os jogadores",
      "clip": "500 (mostra no jogo como 50)"
    },
    "39": {
      "notes": "Sincronizado apenas para jogadores que foram transmitidos quando as mochilas foram lançadas"
    },
    "40": {
      "notes": "Dado automaticamente quando os jogadores lançam uma carga satchel (consulte ID 39). Também detona bombas lançadas por outros jogadores"
    },
    "41": {
      "notes": "Jogadores que são pulverizados estrangulam"
    },
    "42": {
      "notes": "Jogadores que são pulverizados estrangulam"
    },
    "43": {
      "notes": "Salva fotos na galeria do jogador se habilitado através do menu de pausa (`Meus Documentos\\GTA San Andreas User Files\\Gallery`)"
    },
    "44": {
      "notes": "Efeitos visuais são exibidos para todos os jogadores (corrigido no open.mp)"
    },
    "45": {
      "notes": "Efeitos visuais são exibidos para todos os jogadores (corrigido no open.mp)"
    },
    "46": {
      "notes": "Os jogadores morrerão se forem teletransportados enquanto mergulham de pára-quedas (pode ser corrigido usando [ResetPlayerWeapons](../functions/ResetPlayerWeapons)). Pára-quedas são dados ao saltar da aeronave (omitir das verificações anti-cheat)"
    },
    "Cellphone": {
      "notes": "Corte do jogo."
    },
    "Jetpack": {
      "notes": "Não funciona como arma. Consulte [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction)."
    },
    "Skateboard": {
      "notes": "Corte do jogo."
    },
    "47": {
      "notes": "Apenas um ícone de morte, não pode ser usado em [GivePlayerWeapon](../functions/GivePlayerWeapon) etc."
    },
    "49": {
      "notes": "Apenas um ícone de morte, não pode ser usado em [GivePlayerWeapon](../functions/GivePlayerWeapon) etc."
    },
    "50": {
      "notes": "Apenas um ícone de morte, não pode ser usado em [GivePlayerWeapon](../functions/GivePlayerWeapon) etc."
    },
    "51": {
      "notes": "Apenas um ícone de morte, não pode ser usado em [GivePlayerWeapon](../functions/GivePlayerWeapon) etc. Às vezes, isso pode ser usado em danos indiretos através da explosão de um foguete ou granada"
    },
    "53": {
      "notes": "Apenas um ícone de morte, não pode ser usado em [GivePlayerWeapon](../functions/GivePlayerWeapon) etc."
    },
    "54": {
      "notes": "Apenas um ícone de morte, não pode ser usado em [GivePlayerWeapon](../functions/GivePlayerWeapon) etc."
    },
    "200": {
      "notes": "Utilizável apenas em [SendDeathMessage](../functions/SendDeathMessage)"
    },
    "201": {
      "notes": "Utilizável apenas em [SendDeathMessage](../functions/SendDeathMessage)"
    },
    "255": {
      "notes": "Apenas um ícone de morte, não pode ser usado em [GivePlayerWeapon](../functions/GivePlayerWeapon) etc. Usado quando um jogador obtém 0 HP por SetPlayerHealth, explodindo em um veículo etc."
    }
  },
  "id": {
    "4": {
      "notes": "Menyebabkan de-sync pemain ketika tenggorokannya dipoting (pemain terlihat mati dari pemain lain)"
    },
    "8": {
      "notes": "Tidak bisa memenggal pemain (seperti di single-player)"
    },
    "16": {
      "notes": "Tidak menghasilkan api"
    },
    "17": {
      "notes": "Efek batuk dimatikan di SA-MP"
    },
    "18": {
      "notes": "Menghasilkan api"
    },
    "22": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "23": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "24": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "25": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "26": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "27": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "28": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "29": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "30": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "31": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "32": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "33": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "34": {
      "notes": "Kemampuan dapat diatur dengan [SetPlayerSkillLevel](../functions/SetPlayerSkillLevel)"
    },
    "36": {
      "notes": "Penguncian tidak tersingkron dengan baik."
    },
    "39": {
      "notes": "Hanya singkron untuk player yang sudah di-_stream_ ketika satchel dilempar"
    },
    "40": {
      "notes": "Diberikan secara otomatis ketika pemain melempar sebuah satchel charge"
    },
    "41": {
      "notes": "Pemain akan tersedak karena disemprot"
    },
    "42": {
      "notes": "Pemain akan tersedak karena disemprot"
    },
    "43": {
      "notes": "Menyimpan foto ke galeri player jika sudah aktif melalui menu pause (`My Documents\\GTA San Andreas User Files\\Gallery`)"
    },
    "44": {
      "notes": "Efek visual muncul ke semua player (sudah diperbaiki di open.mp)"
    },
    "45": {
      "notes": "Efek visual muncul ke semua player (sudah diperbaiki di open.mp)"
    },
    "46": {
      "notes": "Pemain akan mati jika dipindah ketika dengan terjun dengan parasut; Parasut diberikan ketika lompat keluar dari pesawat."
    },
    "Cellphone": {
      "notes": "Dihiangkan dari _game_."
    },
    "Jetpack": {
      "notes": "Tidak bekerja sebagai senjata. Lihat [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction)."
    },
    "Skateboard": {
      "notes": "Dihiangkan dari _game_."
    },
    "47": {
      "name": "Pistol Palsu",
      "notes": "Hanya sebuah ikon mati, tidak bisa digunakan di [GivePlayerWeapon](../functions/GivePlayerWeapon), dll."
    },
    "49": {
      "name": "Kendaraan",
      "notes": "Hanya sebuah ikon mati, tidak bisa digunakan di [GivePlayerWeapon](../functions/GivePlayerWeapon), dll."
    },
    "50": {
      "name": "Baling-baling Helikopter",
      "notes": "Hanya sebuah ikon mati, tidak bisa digunakan di [GivePlayerWeapon](../functions/GivePlayerWeapon), dll."
    },
    "51": {
      "name": "Ledakan",
      "notes": "Hanya sebuah ikon mati, tidak bisa digunakan di [GivePlayerWeapon](../functions/GivePlayerWeapon), dll."
    },
    "53": {
      "name": "Tenggelam",
      "notes": "Hanya sebuah ikon mati, tidak bisa digunakan di [GivePlayerWeapon](../functions/GivePlayerWeapon), dll."
    },
    "54": {
      "name": "Terlindas",
      "notes": "Hanya sebuah ikon mati, tidak bisa digunakan di [GivePlayerWeapon](../functions/GivePlayerWeapon), dll."
    },
    "200": {
      "name": "Terhubung",
      "notes": "Hanya bisa digunakan dengan [SendDeathMessage](../functions/SendDeathMessage)"
    },
    "201": {
      "name": "Terputus",
      "notes": "Hanya bisa digunakan dengan [SendDeathMessage](../functions/SendDeathMessage)"
    },
    "255": {
      "name": "Bunuh Diri",
      "notes": "Hanya sebuah ikon mati, tidak bisa digunakan di [GivePlayerWeapon](../functions/GivePlayerWeapon), dll."
    }
  },
};

export const WEAPON_SLOT_TRANSLATIONS: Record<string, Record<string, string>> = {
  "zh-CN": {
    "Unarmed": "徒手",
    "Melee": "近战",
    "Pistols": "手枪",
    "Shotguns": "霰弹枪",
    "Machine guns": "冲锋枪",
    "Assault rifles": "突击步枪",
    "Rifles": "步枪",
    "Heavy weapons": "重型武器",
    "Explosives": "爆炸物",
    "Equipment": "装备",
    "Gifts": "礼物",
    "Gadgets": "道具",
    "Detonator": "引爆器",
    "Death reasons": "死亡原因"
  }
};
