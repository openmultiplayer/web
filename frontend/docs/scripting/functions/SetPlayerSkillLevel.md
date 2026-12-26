---
title: SetPlayerSkillLevel
sidebar_label: SetPlayerSkillLevel
description: Set the skill level of a certain weapon type for a player.
tags: ["player"]
---

## Description

Set the skill level of a certain weapon type for a player.

| Name              | Description                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| playerid          | The ID of the player to set the weapon skill of.                                                                                               |
| WEAPONSKILL:skill | The [weapon](../resources/weaponskills) to set the skill of.                                                                                   |
| level             | The [skill level](../resources/weaponskills#skill-levels) to set for that weapon, ranging from 0 to 999. A level out of range will max it out. |

## Returns

**true** - The function was executed successfully.

**false** - The function failed to execute. This means the player specified does not exist.

## Examples

```pawn
public OnPlayerSpawn(playerid)
{
    // Make the player use single-handed sawn-off shotguns.
    SetPlayerSkillLevel(playerid, WEAPONSKILL_SAWNOFF_SHOTGUN, 1);
    return 1;
}
```

## Good to know

:::warning

The **skill** parameter is NOT the weapon ID, it is the skill type. Click [here](../resources/weaponskills) for a list of skill types.

:::

## Related Functions

- [GetPlayerSkillLevel](GetPlayerSkillLevel): Get the player skill level of a certain weapon type.
- [SetPlayerArmedWeapon](SetPlayerArmedWeapon): Set a player's armed weapon.
- [GivePlayerWeapon](GivePlayerWeapon): Give a player a weapon.

## Related Information

- [Weapon Skills](../resources/weaponskills#skill-levels): List of weapon skills that are used to set player's skill level.
