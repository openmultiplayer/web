---
title: SetVehicleParamsSirenState
sidebar_label: SetVehicleParamsSirenState
description: 控制载具警报器的开启与关闭状态。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

控制载具警报器的开启与关闭状态。

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 参数

| 参数         | 说明                                            |
| ------------ | ----------------------------------------------- |
| vehicleid    | 要操作的载具 ID                                 |
| bool:enabled | **true**表示开启警报器，**false**表示关闭警报器 |

## 示例

```pawn
SetVehicleParamsSirenState(vehicleid, true);
```

## 相关函数

- [GetVehicleParamsSirenState](GetVehicleParamsSirenState): 检测载具警报器状态
- [GetVehicleSirenState](GetVehicleSirenState): 获取载具的警报器状态
- [GetPlayerSirenState](GetPlayerSirenState): 获取玩家载具警报器状态
