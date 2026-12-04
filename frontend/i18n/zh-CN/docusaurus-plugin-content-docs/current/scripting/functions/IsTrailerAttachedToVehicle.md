---
title: IsTrailerAttachedToVehicle
sidebar_label: IsTrailerAttachedToVehicle
description: 检测载具是否连接有拖车。
tags: ["vehicle"]
---

## 描述

检测指定载具是否连接有拖车。可通过[GetVehicleTrailer](GetVehicleTrailer)获取拖车 ID（若存在）。

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要检测的载具 ID |

## 返回值

**true** - 载具当前连接拖车

**false** - 载具未连接拖车

## 示例代码

```pawn
if (IsTrailerAttachedToVehicle(vehicleid))
{
    printf("载具 %i 正在牵引拖车！", vehicleid);
}
```

## 相关函数

- [GetVehicleTrailer](GetVehicleTrailer): 获取载具牵引的拖车 ID
- [AttachTrailerToVehicle](AttachTrailerToVehicle): 将拖车连接到载具
- [DetachTrailerFromVehicle](DetachTrailerFromVehicle): 解除载具与拖车的连接
