---
title: IsPlayerSpawned
sidebar_label: IsPlayerSpawned
description: 检测玩家是否已生成。
tags: ["player"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测指定玩家是否处于生成状态。

| 参数名   | 说明            |
| -------- | --------------- |
| playerid | 要检测的玩家 ID |

## 返回值

**true** - 玩家已生成

**false** - 玩家未生成

## 示例代码

```pawn
public OnPlayerText(playerid, text[])
{
    if (!IsPlayerSpawned(playerid))
    {
        SendClientMessage(playerid, COLOR_RED, "错误：你必须先生成才能发送消息。");
        return 0;
    }
    return 1;
}
```

## 相关函数

- [SpawnPlayer](SpawnPlayer): 生成（或重新生成）玩家
