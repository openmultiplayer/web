---
title: floattan
sidebar_label: floattan
description: Get the tangent from a given angle.
tags: ["math", "floating-point"]
---

## คำอธิบาย

Get the [tangent](https://en.wikipedia.org/wiki/Trigonometric_functions) from a given angle. The input angle may be in radians, degrees or grades.

| Name           | Description                                            |
| -------------- | ------------------------------------------------------ |
| Float:value    | The angle from which to get the tangent.               |
| anglemode:mode | The angle mode to use, depending on the value entered. |

## ส่งคืน

The tangent from the value entered.

## ตัวอย่าง

```pawn
public OnGameModeInit()
{
    printf("The tangent from 30° is %f", floattan(30.0, degrees));
    // Output: 1
    return 1;
}
```

## ควรรู้

:::warning

- GTA/SA-MP use **degrees** for angles in most circumstances, for example GetPlayerFacingAngle. Therefore, it is most likely you'll want to use the '**degrees**' angle mode, _not_ radians.
- Also note that angles in GTA are counterclockwise; 270° is East and 90° is West. South is still 180° and North still 0°/360°.

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [floatsin](floatsin): Get the sine from a specific angle.
- [floatcos](floatcos): Get the cosine from a specific angle.
