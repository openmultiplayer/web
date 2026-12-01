---
title: IsPlayerControllable
sidebar_label: IsPlayerControllable
description: 检查玩家是否可被控制
tags: ["player"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测玩家是否处于可控制状态。

| 参数     | 说明    |
| -------- | ------- |
| playerid | 玩家 ID |

## 返回值

**true** - 玩家可控制  
**false** - 玩家不可控制

## 示例

```pawn
public OnPlayerSpawn(playerid)
{
    // 如果玩家被冻结则解除冻结
    if (!IsPlayerControllable(playerid))
    {
        TogglePlayerControllable(playerid, true);
    }

    return 1;
}
```

## 相关函数

- [TogglePlayerControllable](TogglePlayerControllable): 切换玩家是否可以控制自己的角色（不可控制时玩家也无法移动视角）
