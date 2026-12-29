---
title: OnPlayerLeaveCheckpoint
sidebar_label: OnPlayerLeaveCheckpoint
description: 当玩家离开通过SetPlayerCheckpoint设置的检查点时触发此回调函数。
tags: ["player", "checkpoint"]
---

## 描述

当玩家离开通过[SetPlayerCheckpoint](../functions/SetPlayerCheckpoint)设置的检查点时触发此回调函数。同一时间只能设置一个检查点。

| 参数     | 说明               |
| -------- | ------------------ |
| playerid | 离开检查点的玩家ID |

## 返回值

此回调不处理返回值。

此回调始终在滤镜脚本中优先触发

## 示例

```pawn
public OnPlayerLeaveCheckpoint(playerid)
{
    printf("玩家 %i 离开了检查点！", playerid);
    return 1;
}
```

## 值得了解

<NoteNPCCallbacks />

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerEnterCheckpoint](OnPlayerEnterCheckpoint): 当玩家进入检查点时触发
- [OnPlayerEnterRaceCheckpoint](OnPlayerEnterRaceCheckpoint): 当玩家进入竞速检查点时触发
- [OnPlayerLeaveRaceCheckpoint](OnPlayerLeaveRaceCheckpoint): 当玩家离开竞速检查点时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [SetPlayerCheckpoint](../functions/SetPlayerCheckpoint): 为玩家创建检查点
- [DisablePlayerCheckpoint](../functions/DisablePlayerCheckpoint): 禁用玩家的当前检查点
- [IsPlayerInCheckpoint](../functions/IsPlayerInCheckpoint): 检测玩家是否在检查点内
- [SetPlayerRaceCheckpoint](../functions/SetPlayerRaceCheckpoint): 为玩家创建竞速检查点
- [DisablePlayerRaceCheckpoint](../functions/DisablePlayerRaceCheckpoint): 禁用玩家的当前竞速检查点
- [IsPlayerInRaceCheckpoint](../functions/IsPlayerInRaceCheckpoint): 检测玩家是否在竞速检查点内
