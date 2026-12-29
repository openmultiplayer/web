---
title: SetMyPos
sidebar_label: SetMyPos
description: I-set ang posisyon ng NPC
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

I-set ang posisyon ng NPC

| Name    | Description                                 |
| ------- | ------------------------------------------- |
| Float:x | Ang X coordinate kung saan ilalagay ang NPC |
| Float:y | Ang Y coordinate kung saan ilalagay ang NPC |
| Float:z | Ang Z coordinate kung saan ilalagay ang NPC |

## Returns

Ang function na ito ay hindi nagbabalik ng anumang value.

## Example

```pawn
SetMyPos(0.0, 0.0, 3.0);
```

## Related Functions

- [GetMyPos](GetMyPos): Kunin ang kasalukuyang posisyon ng NPC.
