---
title: ForceClassSelection
sidebar_label: ForceClassSelection
description: Forces a player to go back to class selection.
tags: ["class"]
---

## Description

Forces a player to go back to class selection.

| Name     | Description                                 |
| -------- | ------------------------------------------- |
| playerid | The player to send back to class selection. |

## Returns

This function does not return any specific values.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/class", true))
    {
        ForceClassSelection(playerid);
        TogglePlayerSpectating(playerid, true);
        TogglePlayerSpectating(playerid, false);
        return 1;
    }
    return 0;
}
```

## Good to know

:::warning

- The player will not return to class selection until they re-spawn. This can be achieved with [TogglePlayerSpectating](TogglePlayerSpectating), as seen in the example above.
- This function does not perform a [state change](../callbacks/OnPlayerStateChange) to `PLAYER_STATE_WASTED` when combined with [TogglePlayerSpectating](TogglePlayerSpectating) (see example above), as is listed [here](../resources/playerstates).

:::

## Related Functions

- [AddPlayerClass](AddPlayerClass): Add a class.
- [SetPlayerSkin](SetPlayerSkin): Set a player's skin.
- [GetPlayerSkin](GetPlayerSkin): Get a player's current skin.

## Related Callbacks

- [OnPlayerRequestClass](../callbacks/OnPlayerRequestClass): Called when a player changes class at class selection.
