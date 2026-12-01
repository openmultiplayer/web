---
title: GetPlayerVehicleID
sidebar_label: GetPlayerVehicleID
description: 获取玩家当前所在的载具ID
tags: ["player", "vehicle"]
---

## 描述

获取玩家当前乘坐的载具 ID

:::note

**并非**载具的模型 ID，获取模型 ID 请参考 [GetVehicleModel](GetVehicleModel)。

:::

| 参数     | 说明                      |
| -------- | ------------------------- |
| playerid | 需要获取载具信息的玩家 ID |

## 返回值

载具 ID，若不在载具中则返回**0**

## 示例代码

```pawn
// 当玩家在载具中时添加10倍氮气加速（可通过指令触发）
new vehicleId = GetPlayerVehicleID(playerid);
if (vehicleId != 0)
{
    AddVehicleComponent(vehicleId, 1010);
}
```

## 相关函数

- [IsPlayerInVehicle](IsPlayerInVehicle): 检测玩家是否处于特定载具
- [IsPlayerInAnyVehicle](IsPlayerInAnyVehicle): 检测玩家是否处于任何载具
- [GetPlayerVehicleSeat](GetPlayerVehicleSeat): 获取玩家所在载具座位
- [GetVehicleModel](GetVehicleModel): 获取载具的模型 ID
