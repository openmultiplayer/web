---
title: ResetPlayerWeapons
sidebar_label: ResetPlayerWeapons
description: Removes all weapons from a player.
tags: ["player"]
---

## Description

Removes all weapons from a player.

| Name     | Description                                   |
| -------- | --------------------------------------------- |
| playerid | The ID of the player whose weapons to remove. |

## Returns

**1** - The function was executed successfully.

**0** - The function failed to execute. This means the player specified does not exist.

## Examples

```pawn
public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    // Remove the killer's weapons
    ResetPlayerWeapons(killerid);
    return 1;
}
```

## Good to know

:::tip

To remove individual weapons from a player, set their ammo to 0 using [SetPlayerAmmo](SetPlayerAmmo).

:::

## Related Functions

- [GivePlayerWeapon](GivePlayerWeapon): Give a player a weapon.
- [GetPlayerWeapon](GetPlayerWeapon): Check what weapon a player is currently holding.
- [RemovePlayerWeapon](RemovePlayerWeapon): Remove a specified weapon from a player.
