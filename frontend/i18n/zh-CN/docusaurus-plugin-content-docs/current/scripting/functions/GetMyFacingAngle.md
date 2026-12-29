---
title: GetMyFacingAngle
sidebar_label: GetMyFacingAngle
description: 获取NPC当前的面朝角度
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

## 描述

获取 NPC 当前的面朝角度。

| 参数         | 说明                                     |
| ------------ | ---------------------------------------- |
| &Float:Angle | 用于存储角度的浮点数变量，通过引用传递。 |

## 返回值

面朝角度将存储在指定变量中。

## 示例代码

```pawn
new Float:Angle;
GetMyFacingAngle(Angle);
printf("我正面对着 %f!", Angle);
```

## 相关函数

- [SetMyFacingAngle](SetMyFacingAngle): 设置 NPC 的面朝角度
