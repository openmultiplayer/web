---
title: "IsPlayerControllable | open.mp"
description: "Check if the player is controllable."
canonical: https://open.mp/docs/scripting/functions/IsPlayerControllable
language: en
---

# IsPlayerControllable

**warning**

This function was added in omp v1.1.0.2612 and will not work in earlier versions!

## Description

Check if the player is controllable.

| Name | Description |
| --- | --- |
| playerid | The ID of the player. |

## Returns

**true** - Controllable

**false** - Uncontrollable

## Examples

```pawn
public OnPlayerSpawn(playerid)
{
    // Unfreeze the player if it is freezed
    if (IsPlayerControllable(playerid) == false)
    {
        TogglePlayerControllable(playerid, true);
    }

    return 1;
}
```

## Related Functions

-   [TogglePlayerControllable](https://open.mp/docs/scripting/functions/TogglePlayerControllable): Toggles whether a player can control their character or not. The player will also be unable to move their camera.
