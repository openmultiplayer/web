---
title: GetVehicleLandingGearState
sidebar_label: GetVehicleLandingGearState
description: 获取最近驾驶员的载具当前起落架状态。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取最近驾驶员操作的载具当前[起落架状态](../resources/landinggearstate)。

## 参数

| 参数      | 说明        |
| --------- | ----------- |
| vehicleid | 载具的 ID。 |

## 返回值

载具的[起落架状态](../resources/landinggearstate)。若载具不存在，则返回 `0`。

## 示例代码

```pawn
new LANDING_GEAR_STATE:landingGearState = GetVehicleLandingGearState(vehicleid);
```

## 相关函数

- [GetPlayerLandingGearState](GetPlayerLandingGearState): 获取当前玩家载具的起落架状态

## 相关资源

- [载具起落架状态](../resources/landinggearstate)
