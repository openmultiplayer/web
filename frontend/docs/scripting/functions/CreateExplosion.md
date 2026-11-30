---
title: CreateExplosion
sidebar_label: CreateExplosion
description: Create an explosion at the specified coordinates.
tags: ["explosion"]
---

## Description

Create an explosion at the specified coordinates.

| Name         | Description                                              |
| ------------ | -------------------------------------------------------- |
| Float:x      | The X coordinate of the explosion.                       |
| Float:y      | The Y coordinate of the explosion.                       |
| Float:z      | The Z coordinate of the explosion.                       |
| type         | The [type](../resources/explosionlist) of the explosion. |
| Float:radius | The radius of the explosion.                             |

## Returns

This function always returns **1**, even when the explosion type and/or radius values are invalid.

## Examples

```pawn
public OnPlayerEnterCheckpoint(playerid)
{
    // Get the player's position
    new Float:x, Float:y, Float:z;
    GetPlayerPos(playerid, x, y, z);

    // Create an explosion at the player's position
    CreateExplosion(x, y, z, 12, 10.0);

    return 1;
}
```

## Good to know

:::note

There is a limit as to how many explosions can be seen at once by a player. This is roughly 10.

:::

## Related Functions

- [CreateExplosionForPlayer](CreateExplosionForPlayer): Create an explosion which is visible for only a single player.

## See Also

- [Explosion Types](../resources/explosionlist): A list of all the explosion types.
