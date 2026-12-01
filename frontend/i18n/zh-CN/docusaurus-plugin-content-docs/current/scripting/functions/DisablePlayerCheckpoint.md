---
title: DisablePlayerCheckpoint
sidebar_label: DisablePlayerCheckpoint
description: 禁用（隐藏/销毁）玩家设置的检查点。
tags: ["player", "checkpoint"]
---

## 描述

禁用（隐藏/销毁）玩家设置的检查点。每个玩家同时只能拥有一个检查点，设置另一个检查点前无需先禁用当前检查点。

| 参数     | 说明                  |
| -------- | --------------------- |
| playerid | 要禁用检查点的玩家 ID |

## 返回值

**true** - 函数执行成功（当玩家未设置检查点时也会返回成功）

**false** - 函数执行失败（玩家未连接）

## 示例

```pawn
public OnPlayerEnterCheckpoint(playerid)
{
    DisablePlayerCheckpoint(playerid);
    return 1;
}
```

## 相关函数

- [SetPlayerCheckpoint](SetPlayerCheckpoint): 为玩家创建检查点
- [IsPlayerInCheckpoint](IsPlayerInCheckpoint): 检测玩家是否在检查点内
- [IsPlayerCheckpointActive](IsPlayerCheckpointActive): 检查玩家当前是否有可见检查点
- [SetPlayerRaceCheckpoint](SetPlayerRaceCheckpoint): 为玩家创建竞速检查点
- [DisablePlayerRaceCheckpoint](DisablePlayerRaceCheckpoint): 禁用玩家的当前竞速检查点
- [IsPlayerInRaceCheckpoint](IsPlayerInRaceCheckpoint): 检测玩家是否在竞速检查点内

## 相关回调

- [OnPlayerEnterCheckpoint](../callbacks/OnPlayerEnterCheckpoint): 当玩家进入检查点时触发
- [OnPlayerLeaveCheckpoint](../callbacks/OnPlayerLeaveCheckpoint): 当玩家离开检查点时触发
- [OnPlayerLeaveRaceCheckpoint](../callbacks/OnPlayerLeaveRaceCheckpoint): 当玩家离开竞速检查点时触发
- [OnPlayerEnterRaceCheckpoint](../callbacks/OnPlayerEnterRaceCheckpoint): 当玩家进入竞速检查点时触发
