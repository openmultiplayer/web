---
title: "GetPlayerSurfingObjectID | open.mp"
description: "Returns the ID of the object the player is surfing on."
canonical: https://open.mp/docs/scripting/functions/GetPlayerSurfingObjectID
language: en
---

# GetPlayerSurfingObjectID

## Description

Returns the ID of the object the player is surfing on.

| Name | Description |
| --- | --- |
| playerid | The ID of the player surfing the object |

## Returns

The ID of the **moving** object the player is surfing. If the player isn't surfing a **moving** object, it will return `INVALID_OBJECT_ID`

## Examples

```pawn
/* when the player types 'objectsurfing' in to the chat box, they'll see this.*/
public OnPlayerText(playerid, text[])
{
    if (strcmp(text, "objectsurfing", true) == 0)
    {
        new
            szMessage[30];

        format(szMessage, sizeof(szMessage), "You're surfing on object #%d.", GetPlayerSurfingObjectID(playerid));
        SendClientMessage(playerid, 0xA9C4E4FF, szMessage);
    }
    return 0;
}
```

## Related Functions

-   [GetPlayerSurfingPlayerObjectID](https://open.mp/docs/scripting/functions/GetPlayerSurfingPlayerObjectID): Get the ID of the player-object that the player is surfing on.
-   [GetPlayerSurfingVehicleID](https://open.mp/docs/scripting/functions/GetPlayerSurfingVehicleID): Get the ID of the vehicle that the player is surfing (stuck to the roof of).
-   [GetPlayerSurfingOffsets](https://open.mp/docs/scripting/functions/GetPlayerSurfingOffsets): Gets a player's surfing offsets.
