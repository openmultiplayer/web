---
title: "SetModeRestartTime | open.mp"
description: "Sets the delay between loading main scripts, in seconds."
canonical: https://open.mp/docs/scripting/functions/SetModeRestartTime
language: en
---

# SetModeRestartTime

**warning**

This function was added in omp v1.1.0.2612 and will not work in earlier versions!

## Description

Sets the delay between loading main scripts, in seconds.

## Parameters

| Name | Description |
| --- | --- |
| Float:seconds | Seconds to restart. |

## Return Values

**1** - Function executed successfully.

**0** - Function failed to execute. This means that the specified seconds should not be less than 0.001.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/restart", true))
    {
        if (!IsPlayerAdmin(playerid))
        {
            return 1;
        }

        SetModeRestartTime(5.0);
        SendClientMessage(playerid, -1, "[SERVER]: The server restart delay is 5 seconds.");
        return 1;
    }
    return 0;
}
```

## Good to know

**note**

The `seconds` parameter is a float.

## Related Functions

-   [GetModeRestartTime](https://open.mp/docs/scripting/functions/GetModeRestartTime): Gets the delay between loading main scripts, in seconds.
-   [GameModeExit](https://open.mp/docs/scripting/functions/GameModeExit): Ends the current gamemode.
