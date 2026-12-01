---
title: ClearPlayerWorldBounds
sidebar_label: ClearPlayerWorldBounds
description: 重置玩家的世界边界至默认状态
tags: ["player"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

将指定玩家的自定义世界边界恢复为系统默认设置

| 参数     | 说明                      |
| -------- | ------------------------- |
| playerid | 需要重置世界边界的玩家 ID |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败

## 示例代码

```pawn
public OnPlayerSpawn(playerid)
{
    SetPlayerWorldBounds(playerid, 20.0, 0.0, 20.0, 0.0);
    return 1;
}

public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    ClearPlayerWorldBounds(playerid);
    return 1;
}
```

## 值得了解

:::tip

玩家的世界边界也可以通过将其设置为 20000.0000, -20000.0000, 20000.0000, -20000.0000 来重置，这些是默认值。不过为清晰起见，我们建议使用 ClearPlayerWorldBounds 重置玩家的世界边界。

:::

## 相关函数

- [SetPlayerWorldBounds](SetPlayerWorldBounds): 设置玩家的世界边界（越界时会被推回）
- [GetPlayerWorldBounds](GetPlayerWorldBounds): 获取玩家的世界边界
