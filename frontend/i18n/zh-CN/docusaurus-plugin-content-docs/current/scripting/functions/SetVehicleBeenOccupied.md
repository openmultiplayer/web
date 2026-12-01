---
title: SetVehicleBeenOccupied
sidebar_label: SetVehicleBeenOccupied
description: 设置载具的占用状态。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

:::warning

此函数在当前版本中尚未实现

:::

## 描述

设置载具的占用状态标记。

## 参数说明

| 参数          | 说明                                     |
| ------------- | ---------------------------------------- |
| vehicleid     | 目标载具的 ID                            |
| bool:occupied | **true**标记为占用 **false**清除占用标记 |

## 示例代码

```pawn
// 将指定载具标记为已被占用
SetVehicleBeenOccupied(vehicleid, true);
```

## 相关函数

- [HasVehicleBeenOccupied](HasVehicleBeenOccupied): 检测载具是否被标记为占用状态
