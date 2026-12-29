---
title: GetVehicleColours
sidebar_label: GetVehicleColours
description: 获取载具颜色
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取载具的主色和副色信息

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 参数说明

| 参数      | 说明                             |
| --------- | -------------------------------- |
| vehicleid | 目标载具 ID                      |
| &colour1  | 存储主色值的变量（通过引用传递） |
| &colour2  | 存储副色值的变量（通过引用传递） |

## 示例

```pawn
public OnGameModeInit()
{
    // 创建一辆Sultan载具并设置颜色
    new vehicleid = CreateVehicle(560, 2096.1917, -1328.5150, 25.1059, 0.0000, 6, 0, 100);

    new
        colour1,
        colour2;

    // 获取并存储载具颜色值
    GetVehicleColours(vehicleid, colour1, colour2);
    // colour1 = 6 (主色)
    // colour2 = 0 (副色)
    return 1;
}
```

## 相关函数

- [ChangeVehicleColours](ChangeVehicleColours): 修改载具颜色

## 相关资源

- [载具颜色 ID 对照表](../resources/vehiclecolorid)
