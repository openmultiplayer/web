---
title: ToggleVehicleSirenEnabled
sidebar_label: ToggleVehicleSirenEnabled
description: 切换载具警报器的启用状态。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

切换载具警报器的启用状态。

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 参数

| 参数         | 说明                             |
| ------------ | -------------------------------- |
| vehicleid    | 目标载具的 ID                    |
| bool:enabled | **true**: 启用 - **false**: 禁用 |

## 示例

```pawn
ToggleVehicleSirenEnabled(vehicleid, true);
```

## 相关函数

- [GetVehicleSirenState](GetVehicleSirenState): 获取载具的警报器状态
- [GetPlayerSirenState](GetPlayerSirenState): 获取玩家载具警报器状态
