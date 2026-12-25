---
title: SetVehicleParamsForPlayer
sidebar_label: SetVehicleParamsForPlayer
description: 为特定玩家设置载具的参数。
tags: ["player", "vehicle"]
---

## 描述

为指定玩家设置载具参数。

| 参数        | 说明                                                                                          |
| ----------- | --------------------------------------------------------------------------------------------- |
| vehicle     | 目标载具的 ID                                                                                 |
| playerid    | 需要设置参数的玩家 ID                                                                         |
| objective   | **VEHICLE_PARAMS_OFF** 隐藏目标箭头，**VEHICLE_PARAMS_ON** 显示（载具上方上下浮动的黄色箭头） |
| doorslocked | **VEHICLE_PARAMS_OFF** 解锁车门，**VEHICLE_PARAMS_ON** 上锁                                   |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（玩家或载具不存在）

## 示例代码

```pawn
// 初始化时为玩家设置载具参数
SetVehicleParamsForPlayer(iPlayerVehicle, iPlayerID, VEHICLE_PARAMS_ON, VEHICLE_PARAMS_OFF);

// 需要重置载具时获取当前参数
new
    iEngine, iLights, iAlarm,
    iDoors, iBonnet, iBoot,
    iObjective;

GetVehicleParamsEx(iPlayerVehicle, iEngine, iLights, iAlarm, iDoors, iBonnet, iBoot, iObjective);
SetVehicleParamsEx(iPlayerVehicle, iEngine, iLights, iAlarm, iDoors, iBonnet, iBoot, VEHICLE_PARAMS_OFF);
```

```pawn
// 锁定自己载具（排除自己）
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/lock", true))
    {
        if (!IsPlayerInAnyVehicle(playerid))
        {
            return SendClientMessage(playerid, 0xFFFFFFAA, "请进入载具后使用此命令");
        }

        for (new i = 0; i < MAX_PLAYERS; i++)
        {
            if (i == playerid) continue;
            SetVehicleParamsForPlayer(GetPlayerVehicleID(playerid), i, VEHICLE_PARAMS_OFF, VEHICLE_PARAMS_ON);
        }
        return 1;
    }
    return 0;
}
```

```pawn
// 0.3a+版本流加载处理示例
new iVehicleObjective[MAX_VEHICLES][2];

public OnGameModeInit()
{
    new temp = AddStaticVehicleEx(400, 0.0, 0.0, 5.0, 0.0, 0, 0, -1); // 创建载具ID 1
    iVehicleObjective[temp][0] = VEHICLE_PARAMS_ON; // 标记
    iVehicleObjective[temp][1] = VEHICLE_PARAMS_OFF; // 车门锁定
    return 1;
}

stock SetVehicleParamsForPlayerEx(vehicleid, playerid, objective, doorslocked)
{
    SetVehicleParamsForPlayer(vehicleid, playerid, objective, doorslocked);
    iVehicleObjective[vehicleid][0] = objective;
    iVehicleObjective[vehicleid][1] = doorslocked;
}

public OnVehicleStreamIn(vehicleid, forplayerid)
{
    // 载具流加载时重新应用参数
    SetVehicleParamsForPlayer(vehicleid, forplayerid, iVehicleObjective[vehicleid][0], iVehicleObjective[vehicleid][1]);
}
```

```pawn
// 标记特定载具示例
new myMarkedCar;

public OnGameModeInit()
{
    myMarkedCar = AddStaticVehicleEx(400, 0.0, 0.0, 5.0, 0.0, 0, 0, -1); // 创建标记载具
    return 1;
}

public OnVehicleStreamIn(vehicleid, forplayerid)
{
    if (vehicleid == myMarkedCar)
    {
        // 流加载时显示目标箭头
        SetVehicleParamsForPlayer(myMarkedCar, forplayerid, VEHICLE_PARAMS_ON, VEHICLE_PARAMS_OFF);
    }
    return 1;
}
```

## 值得了解

:::note

需要[重置载具](SetVehicleToRespawn)才能移除「目标」箭头。可以改用 [GetVehicleParamsEx](GetVehicleParamsEx)/[SetVehicleParamsEx](SetVehicleParamsEx) 在一定程度上绕过，因为这两个函数不要求载具重生（见上方第一个示例）。但要注意，目标会在全局范围内被禁用，因此只有当只有一个玩家以该载具为目标时才有用。

:::

:::warning

必须通过[OnVehicleStreamIn](../callbacks/OnVehicleStreamIn)回调重新应用参数设置

:::

## 相关函数

- [SetVehicleParamsEx](SetVehicleParamsEx): 为所有玩家设置载具的扩展参数
