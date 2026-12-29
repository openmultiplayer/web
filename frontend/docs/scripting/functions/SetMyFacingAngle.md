---
title: SetMyFacingAngle
sidebar_label: SetMyFacingAngle
description: Set the NPC's facing angle.
tags: ["npc", "angle"]
---

<DeprecatedNPC replacement='NPC_SetFacingAngle'>

```pawn
// SA-MP (a_npc.inc)
SetMyFacingAngle(angle);

// open.mp
NPC_SetFacingAngle(npcid, angle);
```

</DeprecatedNPC>

## Description

Set the NPC's facing angle.

| Name      | Description                 |
| --------- | --------------------------- |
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

- [GetMyFacingAngle](GetMyFacingAngle): Get the NPC's facing angle.
