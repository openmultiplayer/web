---
title: IsVehicleOccupied
sidebar_label: IsVehicleOccupied
description: 检测载具是否被占用
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测指定载具是否处于被占用状态。

## 参数说明

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要检测的载具 ID |

## 返回值

**true** - 载具已被占用

**false** - 载具未被占用

## 示例代码

```pawn
if (IsVehicleOccupied(vehicleid))
{
    // 载具已被占用
}
else
{
    // 载具未被占用
}
```

## 相关函数

- [SetVehicleBeenOccupied](SetVehicleBeenOccupied): 设置载具占用状态
