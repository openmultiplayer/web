---
title: GetPlayerLastSyncedTrailerID
sidebar_label: GetPlayerLastSyncedTrailerID
description: 获取玩家最后同步的拖车ID
tags: ["player", "vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

:::warning

此函数尚未实现。

:::

## 描述

获取玩家最后同步的拖车 ID

## 参数

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要查询的玩家 ID |

## 返回值

返回最后同步的拖车 ID

## 示例代码

```pawn
new trailerid = GetPlayerLastSyncedTrailerID(playerid);
```

## 相关函数

- [GetPlayerLastSyncedVehicleID](GetPlayerLastSyncedVehicleID): 获取玩家最后同步的车辆 ID
