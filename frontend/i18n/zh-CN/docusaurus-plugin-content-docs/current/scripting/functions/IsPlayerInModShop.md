---
title: IsPlayerInModShop
sidebar_label: IsPlayerInModShop
description: 检测玩家是否处于改装店内
tags: ["player"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测玩家是否处于改装店内

## 参数说明

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要检测的玩家 ID |

## 返回值

**true** - 玩家处于改装店内

**false** - 玩家未处于改装店内

## 示例代码

```pawn
if (IsPlayerInModShop(playerid))
{
    SendClientMessage(playerid, 0xFFFF00FF, "你正处于改装店内");
}
else
{
    SendClientMessage(playerid, 0xFF0000FF, "你未处于改装店内");
}
```

## 相关函数

以下函数可能有用，因为它们以某种方式与此函数相关。

- [AddVehicleComponent](AddVehicleComponent): 为载具添加改装组件

## 相关回调

以下回调可能有用，因为它们以某种方式与此函数相关。

- [OnVehicleMod](../callbacks/OnVehicleMod): 当载具被改装时触发
- [OnVehicleRespray](../callbacks/OnVehicleRespray): 当玩家离开改装店时触发（即使未更改颜色）
- [OnVehiclePaintjob](../callbacks/OnVehiclePaintjob): 玩家在改装店内预览载具涂装时触发
- [OnEnterExitModShop](../callbacks/OnEnterExitModShop): 当玩家进入或离开改装店时触发
