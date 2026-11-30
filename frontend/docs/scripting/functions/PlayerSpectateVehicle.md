---
title: PlayerSpectateVehicle
sidebar_label: PlayerSpectateVehicle
description: Sets a player to spectate another vehicle.
tags: ["player", "vehicle"]
---

## Description

Sets a player to spectate another vehicle. Their camera will be attached to the vehicle as if they are driving it.

| Name               | Description                                                                                              |
| ------------------ | -------------------------------------------------------------------------------------------------------- |
| playerid           | The ID of the player who should spectate a vehicle.                                                      |
| targetvehicleid    | The ID of the vehicle the player should spectate.                                                        |
| SPECTATE_MODE:mode | The spectate [mode](../resources/spectatemodes). Can generally be left blank as it defaults to 'normal'. |

## Returns

**true** - The function was executed successfully. Note that success is reported if the player is not in spectator mode ([TogglePlayerSpectating](TogglePlayerSpectating)), but nothing will happen. TogglePlayerSpectating MUST be used first.

**false** - The function failed to execute. The player, vehicle, or both don't exist.

## Examples

```pawn
TogglePlayerSpectating(playerid, 1);
PlayerSpectateVehicle(playerid, vehicleid);
```

## Good to know

:::warning

- Order is CRITICAL! Ensure that you use [TogglePlayerSpectating](TogglePlayerSpectating) before PlayerSpectateVehicle.
- The playerid and vehicleid have to be in the same interior and virtual world for this function to work properly.

:::

## Related Functions

- [PlayerSpectatePlayer](PlayerSpectatePlayer): Spectate a player.
- [TogglePlayerSpectating](TogglePlayerSpectating): Start or stop spectating.
- [GetPlayerSpectateID](GetPlayerSpectateID): Gets the ID of the player or vehicle the player is spectating (watching).
- [GetPlayerSpectateType](GetPlayerSpectateType): Gets the player's spectate type.

## Related Resources

- [Spectate Modes](../resources/spectatemodes)
