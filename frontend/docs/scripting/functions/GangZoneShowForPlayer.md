---
title: GangZoneShowForPlayer
sidebar_label: GangZoneShowForPlayer
description: Show a gangzone for a player.
tags: ["player", "gangzone"]
---

## Description

Show a gangzone for a player. Must be created with [GangZoneCreate](GangZoneCreate) first.

| Name     | Description                                                                                                   |
| -------- | ------------------------------------------------------------------------------------------------------------- |
| playerid | The ID of the player you would like to show the gangzone for.                                                 |
| zoneid   | The ID of the gang zone to show for the player. Returned by [GangZoneCreate](GangZoneCreate)                  |
| colour   | The color to show the gang zone, as an integer or hex in **RGBA** color format. Alpha transparency supported. |

## Returns

**1** if the gangzone was shown, otherwise **0** (non-existant).

## Examples

```pawn
new gGangZoneId;

public OnGameModeInit()
{
    gGangZoneId = GangZoneCreate(1082.962, -2787.229, 2942.549, -1859.51);
    return 1;
}

public OnPlayerSpawn(playerid)
{
    GangZoneShowForPlayer(playerid, gGangZoneId, 0xFFFF0096);
    return 1;
}
```

## Related Functions

- [GangZoneCreate](GangZoneCreate): Create a gangzone.
- [GangZoneDestroy](GangZoneDestroy): Destroy a gangzone.
- [GangZoneShowForAll](GangZoneShowForAll): Show a gangzone for all players.
- [GangZoneHideForPlayer](GangZoneHideForPlayer): Hide a gangzone for a player.
- [GangZoneHideForAll](GangZoneHideForAll): Hide a gangzone for all players.
- [GangZoneFlashForPlayer](GangZoneFlashForPlayer): Make a gangzone flash for a player.
- [GangZoneFlashForAll](GangZoneFlashForAll): Make a gangzone flash for all players.
- [GangZoneStopFlashForPlayer](GangZoneStopFlashForPlayer): Stop a gangzone flashing for a player.
- [GangZoneStopFlashForAll](GangZoneStopFlashForAll): Stop a gangzone flashing for all players.
