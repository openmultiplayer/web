---
title: HasVehicleBeenOccupied
sidebar_label: HasVehicleBeenOccupied
description: 检查载具是否被占用。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测指定载具当前是否被占用。

## 参数

| 参数      | 说明               |
| --------- | ------------------ |
| vehicleid | 目标载具的 ID 编号 |

## 返回值

**true** - 载具当前已被占用

**false** - 载具当前未被占用

## 示例

```pawn
if (HasVehicleBeenOccupied(vehicleid))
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
