---
title: OnVehicleDamageStatusUpdate
sidebar_label: OnVehicleDamageStatusUpdate
description: 当载具部件（车门/轮胎/面板/车灯）的损坏状态发生变更时触发此回调函数。
tags: ["vehicle"]
---

:::tip

处理载具损坏状态的相关实用函数请参阅[此处](../resources/damagestatus)

:::

## 描述

当载具部件（车门、轮胎、面板或车灯）的损坏状态发生变更时触发此回调函数。

| 参数      | 说明                                                 |
| --------- | ---------------------------------------------------- |
| vehicleid | 损坏状态发生变化的载具ID                             |
| playerid  | 同步损坏状态变更的玩家ID（其载具被损坏或修复的玩家） |

## 返回值

**1** - 阻止其他滤镜脚本接收此回调  
**0** - 允许此回调传递给其他滤镜脚本

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnVehicleDamageStatusUpdate(vehicleid, playerid)
{
    // 获取所有部件的损坏状态
    new
        VEHICLE_PANEL_STATUS:panels,
        VEHICLE_DOOR_STATUS:doors,
        VEHICLE_LIGHT_STATUS:lights,
        VEHICLE_TYRE_STATUS:tyres;

    GetVehicleDamageStatus(vehicleid, panels, doors, lights, tyres);

    // 将轮胎状态重置为未爆胎
    tyres = VEHICLE_TYRE_STATUS_NONE;

    // 更新载具损坏状态（修复所有轮胎）
    UpdateVehicleDamageStatus(vehicleid, panels, doors, lights, tyres);
    return 1;
}
```

## 值得了解

:::note

此回调不包含载具耐久度变化的检测

:::

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [GetVehicleDamageStatus](../functions/GetVehicleDamageStatus): 获取载具各部件损坏状态
- [UpdateVehicleDamageStatus](../functions/UpdateVehicleDamageStatus): 更新载具损坏状态
