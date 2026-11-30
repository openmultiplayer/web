---
title: EnableTirePopping
sidebar_label: EnableTirePopping
description: With this function you can enable or disable tire popping.
tags: ["vehicle"]
---

## Description

With this function you can enable or disable tire popping.

| Name        | Description                                        |
| ----------- | -------------------------------------------------- |
| bool:enable | 'true' to enable, 'false' to disable tire popping. |

## Returns

This function does not return any specific values.

## Examples

```pawn
public OnGameModeInit()
{
    // This will disable tire popping on your gamemode.
    EnableTirePopping(false);
    return 1;
}
```

## Good to know

:::warning

This function was removed in SA-MP 0.3.

:::

:::note

Tire popping is enabled by default. If you want to disable tire popping, you'll have to manually script it using [OnVehicleDamageStatusUpdate](../callbacks/OnVehicleDamageStatusUpdate).

:::

## Related Functions

- [SetPlayerTeam](SetPlayerTeam): Set a player's team.
