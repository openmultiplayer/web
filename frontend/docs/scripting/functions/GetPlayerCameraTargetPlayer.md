---
title: GetPlayerCameraTargetPlayer
sidebar_label: GetPlayerCameraTargetPlayer
description: Allows you to retrieve the ID of the player the playerid is looking at.
tags: ["player", "camera"]
---

<VersionWarn version='SA-MP 0.3.7' />

## Description

Allows you to retrieve the ID of the player the playerid is looking at.

| Name     | Description                   |
| -------- | ----------------------------- |
| playerid | The ID of the player to check |

## Returns

The ID of the player the playerid is looking at

## Examples

```pawn
new playerTarget = GetPlayerCameraTargetPlayer(playerid);

if (IsPlayerAdmin(playerTarget))
{
    GameTextForPlayer(playerid, "Looking at an admin", 3000, 3);
}
```

## Good to know

:::warning

- This function is disabled by default to save bandwidth. Use [EnablePlayerCameraTarget](EnablePlayerCameraTarget) to enable it for each player.
- Do not confuse this function with [GetPlayerTargetPlayer](GetPlayerTargetPlayer). GetPlayerTargetPlayer returns the ID of the player playerid is **aiming** at (with a weapon). GetPlayerCameraTargetPlayer returns the ID of the player playerid is **looking** at (reference point is the center of the screen).

:::

## Related Functions

- [GetPlayerCameraTargetActor](GetPlayerCameraTargetActor): Get the ID of the actor (if any) a player is looking at.
- [GetPlayerCameraTargetVehicle](GetPlayerCameraTargetVehicle): Get the ID of the vehicle a player is looking at.
- [GetPlayerCameraTargetObject](GetPlayerCameraTargetObject): Get the ID of the object a player is looking at.
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): Get the player's camera front vector
