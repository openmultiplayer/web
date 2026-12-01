---
title: SpawnPlayer
sidebar_label: SpawnPlayer
description: 生成或重新生成玩家。
tags: ["player"]
---

## 描述

生成或重新生成玩家。

| 参数名称 | 说明                |
| -------- | ------------------- |
| playerid | 要生成的目标玩家 ID |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（玩家未连接）

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/spawn", true) == 0)
    {
        SpawnPlayer(playerid);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

**已知问题：**

- 若玩家在载具中被生成，玩家会被杀死，随后重生时手持瓶子（该问题已在 open.mp 修复）。

:::

## 相关函数

- [IsPlayerSpawned](IsPlayerSpawned): 检测玩家是否处于生成状态
- [SetSpawnInfo](SetSpawnInfo): 设置玩家生成信息
- [AddPlayerClass](AddPlayerClass): 添加职业类别

## 相关回调

- [OnPlayerSpawn](../callbacks/OnPlayerSpawn): 当玩家生成时调用
