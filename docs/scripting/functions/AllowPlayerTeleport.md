---
title: "AllowPlayerTeleport | open.mp"
description: "Enable/Disable the teleporting ability for a player by right-clicking on the map."
canonical: https://open.mp/docs/scripting/functions/AllowPlayerTeleport
language: en
---

# AllowPlayerTeleport

**warning**

This function, as of 0.3d, is deprecated. Check [OnPlayerClickMap](https://open.mp/docs/scripting/callbacks/OnPlayerClickMap).

## Description

Enable/Disable the teleporting ability for a player by right-clicking on the map

| Name | Description |
| --- | --- |
| playerid | The ID of the player to allow teleport. |
| bool:allow | 'false' to disallow and 'true' to allow. |

## Returns

This function does not return any specific values.

## Examples

```pawn
public OnPlayerConnect(playerid)
{
    // Allows the Player to teleport by right-clicking on the map
    // since this is in OnPlayerConnect, this will be done for EACH player
    AllowPlayerTeleport(playerid, true);
    return 1;
}
```

## Good to know

**warning**

This function will work only if [AllowAdminTeleport](https://open.mp/docs/scripting/functions/AllowAdminTeleport) is enabled, and you have to be an admin.

## Related Functions

-   [IsPlayerTeleportAllowed](https://open.mp/docs/scripting/functions/IsPlayerTeleportAllowed): Can this player teleport by right-clicking on the map?
-   [AllowAdminTeleport](https://open.mp/docs/scripting/functions/AllowAdminTeleport): Toggle waypoint teleporting for RCON admins.
