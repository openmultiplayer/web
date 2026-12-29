---
title: SetMyPos
sidebar_label: SetMyPos
description: 设置NPC的位置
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

## 描述

设置 NPC 的坐标位置。

| 参数    | 说明                |
| ------- | ------------------- |
| Float:x | NPC 所在的 X 坐标值 |
| Float:y | NPC 所在的 Y 坐标值 |
| Float:z | NPC 所在的 Z 坐标值 |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
SetMyPos(0.0, 0.0, 3.0); // 将NPC放置在坐标(0.0, 0.0, 3.0)
```

## 相关函数

- [GetMyPos](GetMyPos): 获取 NPC 的当前位置
