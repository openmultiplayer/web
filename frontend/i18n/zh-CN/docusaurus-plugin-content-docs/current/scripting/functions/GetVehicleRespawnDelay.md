---
title: GetVehicleRespawnDelay
sidebar_label: GetVehicleRespawnDelay
description: 获取载具的重生延迟时间。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取载具当前设置的重生延迟时间（单位：秒）。

## 参数

| 参数      | 说明               |
| --------- | ------------------ |
| vehicleid | 目标载具的 ID 编号 |

## 返回值

载具的重生延迟时间（单位为秒）。若载具不存在，则返回 `0`。

## 示例

```pawn
public OnGameModeInit()
{
    new vehicleid = CreateVehicle(560, 2096.1917, -1328.5150, 25.1059, 0.0000, 1, 8, 60);

    new respawnDelay = GetVehicleRespawnDelay(vehicleid);
    // 重生延迟时间 = 60 秒
    return 1;
}
```

## 相关函数

- [SetVehicleRespawnDelay](SetVehicleRespawnDelay): 设置载具重生延迟
