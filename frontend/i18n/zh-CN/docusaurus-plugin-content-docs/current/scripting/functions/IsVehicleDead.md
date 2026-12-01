---
title: IsVehicleDead
sidebar_label: IsVehicleDead
description: 检测载具是否处于损毁状态
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测指定载具是否处于损毁状态。

## 参数说明

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要检测的载具 ID |

## 返回值

**true** - 载具已损毁

**false** - 载具未损毁

## 示例代码

```pawn
if (IsVehicleDead(vehicleid))
{
    // 载具已损毁
}
else
{
    // 载具未损毁
}
```

## 相关函数

- [SetVehicleDead](SetVehicleDead): 设置载具损毁状态
