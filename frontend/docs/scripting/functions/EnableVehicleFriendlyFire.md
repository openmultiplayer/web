---
title: EnableVehicleFriendlyFire
sidebar_label: EnableVehicleFriendlyFire
description: Enable friendly fire for team vehicles.
tags: ["vehicle"]
---

## Description

Enable friendly fire for team vehicles. Players will be unable to damage teammates' vehicles ([SetPlayerTeam](SetPlayerTeam) must be used!).

## Returns

This function does not return any specific values.

## Examples

```pawn
public OnGameModeInit()
{
    EnableVehicleFriendlyFire();
    return 1;
}
```

## Related Functions

- [SetPlayerTeam](SetPlayerTeam): Set a player's team.
