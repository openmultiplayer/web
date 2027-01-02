---
title: "SetMyPos | open.mp"
description: "Set position of the NPC"
canonical: https://open.mp/docs/scripting/functions/SetMyPos
language: en
---

# SetMyPos

**Deprecated**

This function is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`NPC_SetPos`](https://open.mp/docs/scripting/functions/NPC_SetPos) instead.

```pawn
// SA-MP (a_npc.inc)
SetMyPos(x, y, z);

// open.mp
NPC_SetPos(npcid, x, y, z);
```

## Description

Set the position of the NPC.

| Name | Description |
| --- | --- |
| Float:x | The X coordinate to put the NPC at. |
| Float:y | The Y coordinate to put the NPC at. |
| Float:z | The Z coordinate to put the NPC at. |

## Returns

This function does not return any specific values.

## Example

```pawn
SetMyPos(0.0, 0.0, 3.0);
```

## Related Functions

-   [GetMyPos](https://open.mp/docs/scripting/functions/GetMyPos): Get the NPC's current position.
