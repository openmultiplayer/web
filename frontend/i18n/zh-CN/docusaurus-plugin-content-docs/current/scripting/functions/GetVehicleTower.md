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

成功返回驾驶室的载具 ID，若未连接驾驶室则返回**0**

## 示例

```pawn
new cabId = GetVehicleTower(vehicleid);
```

## 相关函数

- [GetVehicleTrailer](GetVehicleTrailer): 获取载具牵引的拖车 ID
