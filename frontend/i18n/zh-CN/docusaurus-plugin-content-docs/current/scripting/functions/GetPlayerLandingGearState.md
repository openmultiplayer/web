---
title: GetPlayerLandingGearState
sidebar_label: GetPlayerLandingGearState
description: 获取玩家当前载具的起落架状态
tags: ["player", "vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取玩家当前载具的[起落架状态](../resources/landinggearstate)

## 参数

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要检测的玩家 ID |

## 返回值

玩家当前载具的[起落架状态](../resources/landinggearstate)。若玩家不存在或未乘坐载具，则返回 `0`。

## 示例代码

```pawn
new LANDING_GEAR_STATE:landingGearState = GetPlayerLandingGearState(playerid);
```

## 相关函数

- [GetVehicleLandingGearState](GetVehicleLandingGearState): 获取载具当前起落架状态（来自最近的驾驶员）

## 相关资源

- [载具起落架状态](../resources/landinggearstate)
