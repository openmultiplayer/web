---
title: SetMyPos
sidebar_label: SetMyPos
description: Set position of the NPC
tags: ["npc"]
---

<DeprecatedNPC replacement='NPC_SetPos'>

```pawn
// SA-MP (a_npc.inc)
SetMyPos(x, y, z);

// open.mp
NPC_SetPos(npcid, x, y, z);
```

</DeprecatedNPC>

## Description

Set the position of the NPC.

| Name    | Description                         |
| ------- | ----------------------------------- |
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

- [GetMyPos](GetMyPos): Get the NPC's current position.
