---
title: UpdateVehicleDamageStatus
sidebar_label: UpdateVehicleDamageStatus
description: 设置载具的各类视觉损坏状态，包括爆胎、车灯破损和车身面板损伤。
tags: ["vehicle"]
---

:::tip

关于处理载具损坏值的实用函数，请参阅[损坏状态](../resources/damagestatus)。

:::

## 描述

设置载具的各类视觉损坏状态，包括爆胎、车灯破损和车身面板损伤。

| 参数                        | 说明                                                 |
| --------------------------- | ---------------------------------------------------- |
| vehicleid                   | 需要设置损坏状态的载具 ID                            |
| VEHICLE_PANEL_STATUS:panels | 包含[面板损坏状态](../resources/panelstates)的位集合 |
| VEHICLE_DOOR_STATUS:doors   | 包含[车门损坏状态](../resources/doorstates)的位集合  |
| VEHICLE_LIGHT_STATUS:lights | 包含[车灯损坏状态](../resources/lightstates)的位集合 |
| VEHICLE_TIRE_STATUS:tires   | 包含[轮胎损坏状态](../resources/tirestates)的位集合  |

## 返回值

**true** - 操作成功

**false** - 操作失败（指定载具不存在）

## 示例

```pawn
new
	VEHICLE_PANEL_STATUS:panels,
	VEHICLE_DOOR_STATUS:doors,
	VEHICLE_LIGHT_STATUS:lights,
	VEHICLE_TIRE_STATUS:tires;

GetVehicleDamageStatus(vehicleid, panels, doors, lights, tires);

tires = VEHICLE_TIRE_STATUS:15; // 将轮胎状态设为15会使所有轮胎爆裂

// 或使用位运算方式：
tires = (VEHICLE_TIRE_STATUS_FRONT_LEFT_POPPED | VEHICLE_TIRE_STATUS_FRONT_RIGHT_POPPED | VEHICLE_TIRE_STATUS_REAR_LEFT_POPPED | VEHICLE_TIRE_STATUS_REAR_RIGHT_POPPED);

UpdateVehicleDamageStatus(vehicleid, panels, doors, lights, tires);
```

## 相关函数

- [SetVehicleHealth](SetVehicleHealth): 设置载具耐久度
- [GetVehicleHealth](GetVehicleHealth): 获取载具耐久度
- [RepairVehicle](RepairVehicle): 完全修复载具
- [GetVehicleDamageStatus](GetVehicleDamageStatus): 获取载具各部件损坏状态

## 相关回调

- [OnVehicleDamageStatusUpdate](../callbacks/OnVehicleDamageStatusUpdate): 当载具损坏状态变化时触发

## 相关资源

- [损坏状态](../resources/damagestatus)
- [载具面板状态](../resources/vehicle-panel-status)
- [载具车门状态](../resources/vehicle-door-status)
- [载具车灯状态](../resources/vehicle-light-status)
- [载具轮胎状态](../resources/vehicle-tire-status)
- [面板状态](../resources/panelstates)
- [车门状态](../resources/doorstates)
- [灯光状态](../resources/lightstates)
- [轮胎状态](../resources/tirestates)
