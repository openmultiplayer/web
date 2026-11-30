---
title: floattan
sidebar_label: floattan
description: Get the tangent from a given angle.
tags: ["math", "floating-point"]
---

## Description

Get the [tangent](https://en.wikipedia.org/wiki/Trigonometric_functions) from a given angle. The input angle may be in radians, degrees or grades.

| Name           | Description                                                                                         |
| -------------- | --------------------------------------------------------------------------------------------------- |
| Float:value    | The angle from which to get the tangent.                                                            |
| anglemode:mode | The [angle mode](../resources/anglemodes) to use, depending on the value entered. (default: radian) |

## Returns

The tangent from the value entered.

## Examples

```pawn
public OnGameModeInit()
{
    printf("The tangent from 30° is %.0f", floattan(30.0, degrees));
    // Output: 1
    return 1;
}
```

## Good to know

:::warning

- GTA/SA-MP use **degrees** for angles in most circumstances, for example [GetPlayerFacingAngle](GetPlayerFacingAngle). Therefore, it is most likely you'll want to use the '**degrees**' angle mode, _not_ radians.
- Also note that angles in GTA are counterclockwise; 270° is East and 90° is West. South is still 180° and North still 0°/360°.

:::

## Related Functions

- [floatsin](floatsin): Get the sine from a specific angle.
- [floatcos](floatcos): Get the cosine from a specific angle.

## Related Resources

- [Angle Modes](../resources/anglemodes): SI unit constants for measuring angles.
