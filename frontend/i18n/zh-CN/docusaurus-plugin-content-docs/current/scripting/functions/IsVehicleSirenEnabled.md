---
title: IsVehicleSirenEnabled
sidebar_label: IsVehicleSirenEnabled
description: 检测载具警报器状态
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

检测指定载具的警报器是否处于开启状态。

## 参数说明

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要检测的载具 ID |

## 返回值

**true** - 警报器开启

**false** - 警报器关闭

## 示例代码

```pawn
if (IsVehicleSirenEnabled(vehicleid))
{
    // 警报器已开启
}
else
{
    // 警报器已关闭
}
```

## 相关函数

- [SetVehicleParamsSirenState](SetVehicleParamsSirenState): 设置载具警报器状态
- [ToggleVehicleSirenEnabled](ToggleVehicleSirenEnabled): 切换载具警报器状态
- [GetVehicleSirenState](GetVehicleSirenState): 获取载具的警报器状态
- [GetPlayerSirenState](GetPlayerSirenState): 获取玩家载具警报器状态
