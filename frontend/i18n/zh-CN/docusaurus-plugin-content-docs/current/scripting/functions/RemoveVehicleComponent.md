---
title: RemoveVehicleComponent
sidebar_label: RemoveVehicleComponent
description: 移除载具的组件
tags: ["vehicle"]
---

## 描述

从载具上移除指定组件。

| 参数                                     | 说明            |
| ---------------------------------------- | --------------- |
| vehicleid                                | 目标载具的 ID   |
| [component](../resources/carcomponentid) | 要移除的组件 ID |

## 返回值

**true** - 组件成功从载具移除

**false** - 移除失败，因为载具不存在

## 示例

```pawn
// 移除玩家载具的氮气加速组件
new vehicleid = GetPlayerVehicleID(playerid);
RemoveVehicleComponent(vehicleid, 1010);
```

## 相关函数

- [AddVehicleComponent](AddVehicleComponent): 为载具添加改装组件
- [GetVehicleComponentInSlot](GetVehicleComponentInSlot): 获取载具指定槽位的组件
- [GetVehicleComponentType](GetVehicleComponentType): 通过组件 ID 获取其类型
- [VehicleCanHaveComponent](VehicleCanHaveComponent): 验证组件是否适配该载具

## 相关回调

- [OnVehicleMod](../callbacks/OnVehicleMod): 当载具被改装时触发
- [OnEnterExitModShop](../callbacks/OnEnterExitModShop): 当载具进入/离开改装店时触发

## 相关资源

- [载具组件 ID 列表](../resources/carcomponentid)
