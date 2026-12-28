---
title: SetPlayerInterior
sidebar_label: SetPlayerInterior
description: Set a player's interior.
tags: ["player", "interior"]
---

## Description

Set a player's interior. A list of currently known interiors and their positions can be found [here](../resources/interiorids).

| Name       | Description                                                       |
| ---------- | ----------------------------------------------------------------- |
| playerid   | The ID of the player to set the interior of.                      |
| interiorid | The [interior ID](../resources/interiorids) to set the player in. |

## Returns

**true** - The function executed successfully.

**false** - The function failed to execute. This means the player is not connected.

## Examples

```pawn
// Set player to default interior (outside)
SetPlayerInterior(playerid, 0);
```

## Related Functions

- [GetPlayerInterior](GetPlayerInterior): Get the current interior of a player.
- [LinkVehicleToInterior](LinkVehicleToInterior): Change the interior that a vehicle is seen in.

## Related Callbacks

- [OnPlayerInteriorChange](../callbacks/OnPlayerInteriorChange): Called when a player changes interior.

## Related Resources

- [Interior IDs](../resources/interiorids)
