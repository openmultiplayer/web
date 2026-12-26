---
title: SetVehicleSpawnInfo
sidebar_label: SetVehicleSpawnInfo
description: 设置载具模型、生成位置、颜色、重生延迟与室内空间。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

调整载具模型、生成位置、颜色、重生延迟与室内空间。

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 参数

| 参数              | 说明                                          |
| ----------------- | --------------------------------------------- |
| vehicleid         | 要配置的载具 ID                               |
| modelid           | 要设置的[载具模型 ID](../resources/vehicleid) |
| Float:spawnX      | 生成 X 坐标                                   |
| Float:spawnY      | 生成 Y 坐标                                   |
| Float:spawnZ      | 生成 Z 坐标                                   |
| Float:angle       | 朝向角度                                      |
| colour1           | 主[载具颜色](../resources/vehiclecolorid)     |
| colour2           | 副[载具颜色](../resources/vehiclecolorid)     |
| respawnDelay = -2 | 要设置的载具重生延迟                          |
| interior = -2     | 要设置的室内空间 ID                           |

## 示例

```pawn
public OnGameModeInit()
{
    // 创建初始载具
    new vehicleid = CreateVehicle(560, 2096.1917, -1328.5150, 25.1059, 0.0000, 6, 0, 100);

    // 重新配置重生参数
    SetVehicleSpawnInfo(vehicleid, 522, 2096.0417, -1314.1062, 24.0078, 0.0000, 1, 7);
    return 1;
}
```

## 相关函数

- [GetVehicleSpawnInfo](GetVehicleSpawnInfo): 获取载具生成位置与颜色
