---
title: GetPlayerSpectateType
sidebar_label: GetPlayerSpectateType
description: 获取玩家的观战类型（载具或玩家）
tags: ["player"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取玩家当前的观战类型（正在观战载具或玩家）

| 参数名   | 说明    |
| -------- | ------- |
| playerid | 玩家 ID |

## 返回值

返回玩家的[观战类型](../resources/spectatetypes)

## 示例代码

```pawn
new spectateType = GetPlayerSpectateType(playerid);

if (spectateType == 1) // 观战载具模式
{
    SendClientMessage(playerid, -1, "你正在观战一辆载具");
}
else if (spectateType == 2) // 观战玩家模式
{
    SendClientMessage(playerid, -1, "你正在观战其他玩家");
}
```

## 相关函数

- [PlayerSpectatePlayer](PlayerSpectatePlayer): 观战指定玩家
- [PlayerSpectateVehicle](PlayerSpectateVehicle): 观战指定载具
- [TogglePlayerSpectating](TogglePlayerSpectating): 切换观战状态
- [GetPlayerSpectateID](GetPlayerSpectateID): 获取当前观战目标 ID

## 相关资源

- [观战类型说明](../resources/spectatetypes)
