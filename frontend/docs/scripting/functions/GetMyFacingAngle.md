---
title: GetMyFacingAngle
sidebar_label: GetMyFacingAngle
description: Get the current facing angle of the NPC.
tags: ["npc", "angle"]
---

<DeprecatedNPC replacement='NPC_GetFacingAngle'>

```pawn
// SA-MP (a_npc.inc)
GetMyFacingAngle(angle);

// open.mp
NPC_GetFacingAngle(npcid, angle);
```

</DeprecatedNPC>

## Description

Get the current facing angle of the NPC.

| Name         | Description                                        |
| ------------ | -------------------------------------------------- |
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

- [SetMyFacingAngle](SetMyFacingAngle): Set the NPC's facing angle.
