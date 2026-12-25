---
title: GetPlayerSpecialAction
sidebar_label: GetPlayerSpecialAction
description: Retrieves a player's current special action.
tags: ["player"]
---

## Description

Retrieves a player's current [special action](../resources/specialactions).

| Name     | Description                                        |
| -------- | -------------------------------------------------- |
| playerid | The ID of the player to get the special action of. |

## Returns

The special action of the player (see: [Special Actions](../resources/specialactions)).

## Examples

```pawn
public OnPlayerUpdate(playerid)
{
    // Ban players if they have a jetpack
    if (GetPlayerSpecialAction(playerid) == SPECIAL_ACTION_USEJETPACK)
    {
        Ban(playerid);
    }
    return 1;
}
```

## Related Functions

- [SetPlayerSpecialAction](SetPlayerSpecialAction): Set a player's special action.
- [GetPlayerState](GetPlayerState): Get a player's current state.

## Related Resources

- [Special Action IDs](../resources/specialactions)
