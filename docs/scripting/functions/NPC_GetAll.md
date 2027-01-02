---
title: "NPC_GetAll | open.mp"
description: "Gets all NPC IDs and stores them in an array."
canonical: https://open.mp/docs/scripting/functions/NPC_GetAll
language: en
---

# NPC\_GetAll

**warning**

This function was added in omp v1.5.8.3079 and will not work in earlier versions!

## Description

Gets all NPC IDs and stores them in an array.

| Name | Description |
| --- | --- |
| npcs\[\] | Array to store the NPC IDs, passed by reference. |
| size | Size of the array. |

## Returns

Returns the number of NPCs found.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/countnpcs", true))
    {
        new npcs[MAX_NPCS];
        new count = NPC_GetAll(npcs);

        SendClientMessage(playerid, 0x00FF00FF, "There are %d NPCs on the server.", count);

        return 1;
    }
   return 0;
}
```

## Good to know

**note**

-   The array must be large enough to hold all NPC IDs.
-   Only valid NPCs are included in the array.
-   The function returns the actual number of NPCs found.

**tip**

Use this to iterate through all NPCs on the server.

## Related Functions

-   [NPC\_Create](https://open.mp/docs/scripting/functions/NPC_Create): Create a new NPC.
-   [NPC\_IsValid](https://open.mp/docs/scripting/functions/NPC_IsValid): Check if an NPC ID is valid.
-   [NPC\_Destroy](https://open.mp/docs/scripting/functions/NPC_Destroy): Destroy an NPC.

## Related Callbacks

-   [OnNPCCreate](https://open.mp/docs/scripting/callbacks/OnNPCCreate): Called when an NPC is created.
