---
title: GetVehicleTrainSpeed
sidebar_label: GetVehicleTrainSpeed
description: 获取列车的当前行驶速度。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取列车类载具的实时运行速度。

## 参数

| 参数      | 说明                   |
| --------- | ---------------------- |
| vehicleid | 目标列车载具的 ID 编号 |

## 返回值

列车的行驶速度。若载具不存在，则返回 `0.0`。

## 示例

```pawn
new vehicleid = GetPlayerVehicleID(playerid);

new Float:speed = GetVehicleTrainSpeed(vehicleid);
```

## 相关函数

- [GetPlayerTrainSpeed](GetPlayerTrainSpeed): 获取玩家当前驾驶的列车速度
