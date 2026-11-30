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
      "Given automatically when players throw a satchel charge (see ID 39) (omit from anti-cheat checks). It also detonates bombs thrown by other players",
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
      "Saves photos to player's gallery if enabled via pause menu (My Documents\\GTA San Andreas User Files\\Gallery)",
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
