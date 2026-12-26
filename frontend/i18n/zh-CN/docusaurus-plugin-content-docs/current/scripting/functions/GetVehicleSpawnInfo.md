---
title: GetVehicleSpawnInfo
sidebar_label: GetVehicleSpawnInfo
description: 获取载具的生成位置与颜色参数。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取载具的生成位置与颜色。

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 参数

| 参数          | 说明                                    |
| ------------- | --------------------------------------- |
| vehicleid     | 目标载具 ID                             |
| &Float:spawnX | 存储生成 X 坐标的浮点变量（按引用传递） |
| &Float:spawnY | 存储生成 Y 坐标的浮点变量（按引用传递） |
| &Float:spawnZ | 存储生成 Z 坐标的浮点变量（按引用传递） |
| &Float:angle  | 存储朝向角度的浮点变量（按引用传递）    |
| &colour1      | 存储颜色 1 数值的变量（按引用传递）     |
| &colour2      | 存储颜色 2 数值的变量（按引用传递）     |

## 示例

```pawn
public OnGameModeInit()
{
    new vehicleid = CreateVehicle(560, 2096.1917, -1328.5150, 25.1059, 0.0000, 6, 0, 100);

    new
        Float:spawnX,
        Float:spawnY,
        Float:spawnZ,
        Float:angle,
        colour1,
        colour2;

    GetVehicleSpawnInfo(vehicleid, spawnX, spawnY, spawnZ, angle, colour1, colour2);
    // 获取生成信息
    return 1;
}
```

## 相关函数

- [SetVehicleSpawnInfo](SetVehicleSpawnInfo): 调整载具模型、生成位置、颜色、重生延迟与室内空间
