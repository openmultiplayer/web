---
title: SetWeather
sidebar_label: SetWeather
description: Set the world weather for all players.
tags: ["world", "weather"]
---

## Description

Set the world weather for all players.

| Name      | Description                                   |
| --------- | --------------------------------------------- |
| weatherid | The [weather](../resources/weatherid) to set. |

## Returns

This function does not return any specific values.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/sandstorm", true))
    {
        SetWeather(19);
        return 1;
    }
    return 1;
}
```

## Good to know

:::note

- If [TogglePlayerClock](TogglePlayerClock) is enabled, weather will slowly change over time, instead of changing instantly.
- There are only valid 23 weather IDs in the game (0 - 22), however the game does not have any form of range check.

:::

## Related Functions

- [GetWeather](GetWeather): Get the current world weather.
- [SetPlayerWeather](SetPlayerWeather): Set a player's weather.
- [SetGravity](SetGravity): Set the global gravity.

## Related Resources

- [Weather IDs](../resources/weatherid)
