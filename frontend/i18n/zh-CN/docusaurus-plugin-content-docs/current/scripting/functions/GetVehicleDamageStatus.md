---
title: GetVehicleDamageStatus
sidebar_label: GetVehicleDamageStatus
description: 获取载具的损坏状态信息
tags: ["vehicle"]
---

:::tip

有关处理载具损坏值的实用函数，请参阅[此处](../resources/damagestatus)。

:::

## 描述

获取载具的损坏状态信息

| 参数                                                     | 说明                     |
| -------------------------------------------------------- | ------------------------ |
| vehicleid                                                | 要获取损坏状态的载具 ID  |
| &VEHICLE_PANEL_STATUS:[panels](../resources/panelstates) | 包含面板损坏状态的位集合 |
| &VEHICLE_DOOR_STATUS:[doors](../resources/doorstates)    | 包含车门损坏状态的位集合 |
| &VEHICLE_LIGHT_STATUS:[lights](../resources/lightstates) | 包含车灯损坏状态的位集合 |
| &VEHICLE_TIRE_STATUS:[tires](../resources/tirestates)    | 包含轮胎损坏状态的位集合 |

## 返回值

**1** - 函数执行成功

**0** - 函数执行失败（指定载具不存在）

## 示例

```pawn
new
	VEHICLE_PANEL_STATUS:panels,
	VEHICLE_DOOR_STATUS:doors,
	VEHICLE_LIGHT_STATUS:lights,
	VEHICLE_TYRE_STATUS:tyres;

GetVehicleDamageStatus(vehicleid, panels, doors, lights, tyres);
printf("载具损坏状态: [面板]: %d - [车门]: %d - [车灯]: %d - [轮胎]: %d", panels, doors, lights, tyres);
```

## 相关函数

- [UpdateVehicleDamageStatus](UpdateVehicleDamageStatus): 更新载具损坏状态
- [SetVehicleHealth](SetVehicleHealth): 设置载具耐久度
- [GetVehicleHealth](GetVehicleHealth): 获取载具耐久度
- [RepairVehicle](RepairVehicle): 完全修复载具

## 相关回调

- [OnVehicleDamageStatusUpdate](../callbacks/OnVehicleDamageStatusUpdate): 当载具损坏状态变化时触发

## 相关资源

- [损坏状态处理](../resources/damagestatus)
- [载具面板状态](../resources/vehicle-panel-status)
- [载具车门状态](../resources/vehicle-door-status)
- [载具灯光状态](../resources/vehicle-light-status)
- [载具轮胎状态](../resources/vehicle-tire-status)
- [面板状态](../resources/panelstates)
- [车门状态](../resources/doorstates)
- [灯光状态](../resources/lightstates)
- [轮胎状态](../resources/tirestates)
