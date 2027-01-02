---
title: "GetMyFacingAngle | open.mp"
description: "Get the current facing angle of the NPC."
canonical: https://open.mp/docs/scripting/functions/GetMyFacingAngle
language: en
---

# GetMyFacingAngle

**Deprecated**

This function is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`NPC_GetFacingAngle`](https://open.mp/docs/scripting/functions/NPC_GetFacingAngle) instead.

```pawn
// SA-MP (a_npc.inc)
GetMyFacingAngle(angle);

// open.mp
NPC_GetFacingAngle(npcid, angle);
```

## Description

Get the current facing angle of the NPC.

| Name | Description |
| --- | --- |
| &Float:Angle | A float to save the angle in, passed by reference. |

## Returns

The facing angle is stored in the specified variable.

## Examples

```pawn
new Float:Angle;
GetMyFacingAngle(Angle);
printf("I am currently facing %f!", Angle);
```

## Related Functions

-   [SetMyFacingAngle](https://open.mp/docs/scripting/functions/SetMyFacingAngle): Set the NPC's facing angle.
