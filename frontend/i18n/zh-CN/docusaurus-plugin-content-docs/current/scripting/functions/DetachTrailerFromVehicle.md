---
title: DetachTrailerFromVehicle
sidebar_label: DetachTrailerFromVehicle
description: 断开载具与其拖车之间的连接（如果存在）。
tags: ["vehicle"]
---

## 描述

断开载具与其拖车之间的连接（如果存在）。

| 参数      | 说明          |
| --------- | ------------- |
| vehicleid | 牵引载具的 ID |

## 返回值

此函数不返回特定值。

## 示例

```pawn
DetachTrailerFromVehicle(vehicleid);
```

## 相关函数

- [AttachTrailerToVehicle](AttachTrailerToVehicle): 将拖车连接到载具
- [IsTrailerAttachedToVehicle](IsTrailerAttachedToVehicle): 检查载具是否连接拖车
- [GetVehicleTrailer](GetVehicleTrailer): 获取载具牵引的拖车 ID
