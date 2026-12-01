---
title: IsVehicleHidden
sidebar_label: IsVehicleHidden
description: 检测载具是否隐藏
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

:::warning

此函数当前尚未实现

:::

## 描述

检测指定载具是否处于隐藏状态。

## 参数说明

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要检测的载具 ID |

## 返回值

**true** - 载具已隐藏

**false** - 载具可见

## 示例代码

```pawn
if (IsVehicleHidden(vehicleid))
{
    // 载具已隐藏
}
else
{
    // 载具可见
}
```

## 相关函数

- [HideVehicle](HideVehicle): 从游戏中隐藏载具
- [ShowVehicle](ShowVehicle): 显示隐藏的载具
