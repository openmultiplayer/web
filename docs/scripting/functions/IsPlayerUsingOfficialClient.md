---
title: "IsPlayerUsingOfficialClient | open.mp"
description: "Check if the player is using the official SA-MP client."
canonical: https://open.mp/docs/scripting/functions/IsPlayerUsingOfficialClient
language: en
---

# IsPlayerUsingOfficialClient

**warning**

This function was added in omp v1.1.0.2612 and will not work in earlier versions!

## Description

Check if the player is using the official SA-MP client.

| Name | Description |
| --- | --- |
| playerid | The ID of the player to check. |

## Returns

Returns **1** if the player is using the official client, otherwise **0**.

## Examples

```pawn
public OnPlayerConnect(playerid)
{
    if (!IsPlayerUsingOfficialClient(playerid))
    {
        SendClientMessage(playerid, 0xFF0000FF, "[KICK]: You don't seem to be using the official sa-mp client!");
        Kick(playerid);
    }

    return 1;
}
```

## Related Functions

-   [IsPlayerUsingOmp](https://open.mp/docs/scripting/functions/IsPlayerUsingOmp): Check if the player is using the open.mp launcher.
-   [SendClientCheck](https://open.mp/docs/scripting/functions/SendClientCheck): Perform a memory check on the client.
