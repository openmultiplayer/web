---
title: SetMyFacingAngle
sidebar_label: SetMyFacingAngle
description: Set the NPC's facing angle.
tags: ["npc", "angle"]
---

:::warning

This function is deprecated. Please see [NPC_SetFacingAngle](NPC_SetFacingAngle).

:::

## Description

Set the NPC's facing angle.

| Name      | Description                 |
| --------- | --------------------------- |
| Float:ang | The new NPC's facing angle. |

## Returns

This function does not return any specific values.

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
