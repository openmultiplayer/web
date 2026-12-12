---
title: "SetPlayerVirtualWorld | open.mp"
description: "Set the virtual world of a player."
canonical: https://open.mp/docs/scripting/functions/SetPlayerVirtualWorld
language: en
---

# SetPlayerVirtualWorld

## Description

Set the virtual world of a player. They can only see other players or vehicles that are in that same world.

| Name | Description |
| --- | --- |
| playerid | The ID of the player you want to set the virtual world of. |
| virtualWorld | The virtual world ID to put the player in. |

## Returns

**true** - The function executed successfully.

**false** - The function failed to execute. This means the player is not connected.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/world3", true) == 0)
    {
        SetPlayerVirtualWorld(playerid, 3);
        return 1;
    }
    return 0;
}
```

## Good to know

**note**

The default virtual world is **0**.

## Related Functions

-   [GetPlayerVirtualWorld](https://open.mp/docs/scripting/functions/GetPlayerVirtualWorld): Check what virtual world a player is in.
-   [SetVehicleVirtualWorld](https://open.mp/docs/scripting/functions/SetVehicleVirtualWorld): Set the virtual world of a vehicle.
