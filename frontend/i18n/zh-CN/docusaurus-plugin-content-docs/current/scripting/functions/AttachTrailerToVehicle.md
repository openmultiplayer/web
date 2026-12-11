---
title: AttachTrailerToVehicle
sidebar_label: AttachTrailerToVehicle
description: 将一个载具作为拖车附加到另一个载具上。
tags: ["vehicle"]
---

## 描述

将一个载具作为拖车附加到另一个载具上。

| 参数      | 说明              |
| --------- | ----------------- |
| trailerid | 被牵引的载具 ID   |
| vehicleid | 牵引拖车的载具 ID |

## 返回值

此函数始终返回 **true**，即使传入的两个载具 ID 均无效。

## 示例

```pawn
new vehicleId = CreateVehicle(403, 657.8788, 1721.9125, 7.7199, 41.0000, -1, -1, 100);
new trailerId = CreateVehicle(435, 651.8154, 1716.3301, 7.7700, 41.0000, -1, -1, 100);

AttachTrailerToVehicle(trailerId, vehicleId);
```

## 值得了解

:::warning

此函数仅在两个载具均被玩家流加载时生效（参见[IsVehicleStreamedIn](IsVehicleStreamedIn)）。

:::

## 相关函数

- [DetachTrailerFromVehicle](DetachTrailerFromVehicle): 解除载具与拖车的连接
- [IsTrailerAttachedToVehicle](IsTrailerAttachedToVehicle): 检查载具是否连接拖车
- [GetVehicleTrailer](GetVehicleTrailer): 获取载具牵引的拖车 ID
