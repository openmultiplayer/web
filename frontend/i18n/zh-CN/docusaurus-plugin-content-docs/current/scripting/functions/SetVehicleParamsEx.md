---
title: SetVehicleParamsEx
sidebar_label: SetVehicleParamsEx
description: 为所有玩家设置载具的参数。
tags: ["vehicle"]
---

## 描述

设置载具的全局参数，对所有玩家生效。

| 参数           | 说明                                       |
| -------------- | ------------------------------------------ |
| vehicleid      | 目标载具的 ID                              |
| bool:engine    | 引擎状态（0=关闭，1=启动）                 |
| bool:lights    | 车灯状态（0=关闭，1=开启）                 |
| bool:alarm     | 警报状态（0=关闭，1=开启；开启后警报响起） |
| bool:doors     | 车门锁状态（0=解锁，1=上锁）               |
| bool:bonnet    | 引擎盖状态（0=关闭，1=开启）               |
| bool:boot      | 行李箱状态（0=关闭，1=开启）               |
| bool:objective | 目标箭头显示（0=隐藏，1=显示）             |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（通常表示载具不存在）

## 示例代码

```pawn
// 修改单个参数时需先获取当前状态
new
    bool:engine, bool:lights, bool:alarm, bool:doors, bool:bonnet, bool:boot, bool:objective;

// 创建载具时的设置
GetVehicleParamsEx(vehicleid, engine, lights, alarm, doors, bonnet, boot, objective);
SetVehicleParamsEx(vehicleid, VEHICLE_PARAMS_ON, lights, alarm, doors, bonnet, boot, objective); // 仅修改引擎状态
```

```pawn
// 全局变量声明
new
    gVehicleAlarmTimer[MAX_VEHICLES] = {0, ...};

// 带警报自动关闭的增强函数
SetVehicleParamsEx_Fixed(vehicleid, &bool:engine, &bool:lights, &bool:alarm, &bool:doors, &bool:bonnet, &bool:boot, &bool:objective)
{
    SetVehicleParamsEx(vehicleid, engine, lights, alarm, doors, bonnet, boot, objective);
    if (alarm)
    {
        // 重置定时器实现20秒后自动关闭警报
        KillTimer(gVehicleAlarmTimer[vehicleid]);
        gVehicleAlarmTimer[vehicleid] = 0;
        gVehicleAlarmTimer[vehicleid] = SetTimerEx("DisableVehicleAlarm", 20000, false, "d", vehicleid);
    }
}

forward DisableVehicleAlarm(vehicleid);
public DisableVehicleAlarm(vehicleid)
{
    new
        bool:engine, bool:lights, bool:alarm, bool:doors, bool:bonnet, bool:boot, bool:objective;

    GetVehicleParamsEx(vehicleid, engine, lights, alarm, doors, bonnet, boot, objective);
    if (alarm == VEHICLE_PARAMS_ON)
    {
        SetVehicleParamsEx(vehicleid, engine, lights, VEHICLE_PARAMS_OFF, doors, bonnet, boot, objective);
    }

    gVehicleAlarmTimer[vehicleid] = 0;
}
```

## 定义常量

- `VEHICLE_PARAMS_UNSET` (-1) 未设置
- `VEHICLE_PARAMS_OFF` (0) 关闭
- `VEHICLE_PARAMS_ON` (1) 开启

## 值得了解

:::note

- 警报结束后不会自动复位，需要自行调用此函数重置。
- 启用 [ManualVehicleEngineAndLights](ManualVehicleEngineAndLights) 后，车灯在白天也能正常工作（白天同样可开关）。

:::

## 相关函数

- [GetVehicleParamsEx](GetVehicleParamsEx): 获取载具参数状态
- [SetVehicleParamsForPlayer](SetVehicleParamsForPlayer): 为指定玩家设置载具参数
- [UpdateVehicleDamageStatus](UpdateVehicleDamageStatus): 更新载具损坏状态
