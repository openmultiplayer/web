---
title: GetVehicleTower
sidebar_label: GetVehicleTower
description: 获取载具连接的驾驶室ID（已弃用）
tags: ["vehicle"]
---

:::warning

此函数已弃用，请使用[GetVehicleCab](GetVehicleCab)。

:::

## 描述

获取与载具连接的驾驶室单元 ID。

| 参数      | 说明                        |
| --------- | --------------------------- |
| vehicleid | 需要查询驾驶室的目标载具 ID |

## 返回值

返回牵引车的载具 ID。若载具无效或未连接牵引车，则返回 `INVALID_VEHICLE_ID`。

## 示例

```pawn
new cabId = GetVehicleTower(vehicleid);
```

## 相关函数

- [GetVehicleTrailer](GetVehicleTrailer): 获取载具牵引的拖车 ID
