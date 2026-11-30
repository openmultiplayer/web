---
title: SetGravity
sidebar_label: SetGravity
description: Set the gravity for all players.
tags: ["world", "gravity"]
---

## Description

Set the gravity for all players.

| Name          | Description                                                           |
| ------------- | --------------------------------------------------------------------- |
| Float:gravity | The value that the gravity should be set to (between -50.0 and 50.0). |

## Returns

This function always returns **1**, even when it fails to execute if the gravity is out of the limits (lower than -50.0 or high than +50.0).

## Examples

```pawn
public OnGameModeInit()
{
    // Set moon-like gravity
    SetGravity(0.001);

    return 1;
}
```

## Good to know

:::note

Default gravity is 0.008.

:::

## Related Functions

- [GetGravity](GetGravity): Get the currently set gravity.
- [SetPlayerGravity](SetPlayerGravity): Set a player's gravity.
- [SetWeather](SetWeather): Set the global weather.
- [SetWorldTime](SetWorldTime): Set the global server time.
