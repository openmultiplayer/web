---
title: "GetMyPos | open.mp"
description: "Get position of the NPC"
canonical: https://open.mp/docs/scripting/functions/GetMyPos
language: en
---

# GetMyPos

**Deprecated**

This function is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`NPC_GetPos`](https://open.mp/docs/scripting/functions/NPC_GetPos) instead.

```pawn
// SA-MP (a_npc.inc)
GetMyPos(x, y, z);

// open.mp
NPC_GetPos(npcid, x, y, z);
```

## Description

Get the position of the NPC.

| Name | Description |
| --- | --- |
| &Float:x | A float to save the X coordinate, passed by reference. |
| &Float:y | A float to save the Y coordinate, passed by reference. |
| &Float:z | A float to save the Z coordinate, passed by reference. |

## Returns

This function does not return any specific values.

## Example

```pawn
new Float:x, Float:y, Float:z;
GetMyPos(x, y, z);
printf("I am currently at %f, %f, %f!", x, y, z);
```

## Related Functions

-   [SetMyPos](https://open.mp/docs/scripting/functions/SetMyPos): Set the NPC's current position.
