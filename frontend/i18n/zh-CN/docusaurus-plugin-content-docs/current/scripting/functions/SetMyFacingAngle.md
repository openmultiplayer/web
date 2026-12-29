---
title: SetMyFacingAngle
sidebar_label: SetMyFacingAngle
description: 设置NPC的朝向角度。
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

## 描述

设置 NPC 的朝向角度。

| 参数      | 说明                         |
| --------- | ---------------------------- |
| Float:ang | 要设置的朝向角度值（浮点数） |

## 示例代码

```pawn
SetMyFacingAngle(0); // NPC面朝北方
```

```pawn
       北 (0)
          |
(90) 西 - - 东 (270)
          |
       南 (180)
```

## 相关函数

- [GetMyFacingAngle](GetMyFacingAngle): 获取 NPC 的朝向角度
