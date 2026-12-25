---
title: GetVehicleTrailer
sidebar_label: GetVehicleTrailer
description: 获取载具所连接拖车的ID编号。
tags: ["vehicle"]
---

## 描述

获取与当前载具连接的拖车单元 ID。

| 参数      | 说明                          |
| --------- | ----------------------------- |
| vehicleid | 需要查询拖车连接的目标载具 ID |

## 返回值

成功返回拖车的载具 ID 编号，若未连接拖车则返回**0**

## 示例

```pawn
new
	trailerId = GetVehicleTrailer(vehicleid);
DetachTrailerFromVehicle(trailerId);
```

## 值得了解

:::warning

此函数不适用于火车类轨道载具

:::

## 相关函数

- [AttachTrailerToVehicle](AttachTrailerToVehicle): 将拖车连接到载具
- [DetachTrailerFromVehicle](DetachTrailerFromVehicle): 解除载具与拖车的连接
- [IsTrailerAttachedToVehicle](IsTrailerAttachedToVehicle): 检查载具是否连接拖车
