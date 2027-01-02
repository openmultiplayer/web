---
title: "SetMyFacingAngle | open.mp"
description: "Set the NPC's facing angle."
canonical: https://open.mp/docs/scripting/functions/SetMyFacingAngle
language: en
---

# SetMyFacingAngle

**Deprecated**

This function is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`NPC_SetFacingAngle`](https://open.mp/docs/scripting/functions/NPC_SetFacingAngle) instead.

```pawn
// SA-MP (a_npc.inc)
SetMyFacingAngle(angle);

// open.mp
NPC_SetFacingAngle(npcid, angle);
```

## Description

Set the NPC's facing angle.

| Name | Description |
| --- | --- |
| Float:ang | The new NPC's facing angle. |

## Examples

```pawn
SetMyFacingAngle(0); //NPC faces north
```

```pawn
       north (0)
          |
(90) west- -east (270)
          |
       south (180)
```

## Related Functions

-   [GetMyFacingAngle](https://open.mp/docs/scripting/functions/GetMyFacingAngle): Get the NPC's facing angle.
