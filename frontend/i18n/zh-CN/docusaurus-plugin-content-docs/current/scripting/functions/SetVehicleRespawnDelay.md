---
title: SetVehicleRespawnDelay
sidebar_label: SetVehicleRespawnDelay
description: 设置载具的重生延迟时间。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

设置载具的重生延迟时间。

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 参数说明

| 参数         | 说明                             |
| ------------ | -------------------------------- |
| vehicleid    | 目标载具的 ID                    |
| respawnDelay | 要设置的重生延迟时间（单位：秒） |

## 示例代码

```pawn
public OnGameModeInit()
{
    // 创建载具并设置其重生延迟
    new vehicleid = CreateVehicle(560, 2096.1917, -1328.5150, 25.1059, 0.0000, 1, 8, 60);

    // 设置120秒（2分钟）后自动重生
    SetVehicleRespawnDelay(vehicleid, 120);
    return 1;
}
```

## 相关函数

- [GetVehicleRespawnDelay](GetVehicleRespawnDelay): 获取载具重生延迟
