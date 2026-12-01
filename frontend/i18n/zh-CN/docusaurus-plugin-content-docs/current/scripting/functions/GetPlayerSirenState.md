---
title: GetPlayerSirenState
sidebar_label: GetPlayerSirenState
description: 获取玩家载具的警报器状态
tags: ["player", "vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取玩家当前所处载具的警报器开关状态

## 参数

| 参数名   | 说明    |
| -------- | ------- |
| playerid | 玩家 ID |

## 返回值

返回载具警报器状态

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/siren", true))
    {
        if (!IsPlayerInAnyVehicle(playerid))
        {
            return 1;
        }

        new bool:sirenState = GetPlayerSirenState(playerid);

        SendClientMessage(playerid, 0xFFFF00FF, "载具警报器状态：%s", sirenState ? "开启" : "关闭");
        return 1;
    }
    return 0;
}
```

## 相关函数

- [SetVehicleParamsSirenState](SetVehicleParamsSirenState): 设置载具警报器状态
- [ToggleVehicleSirenEnabled](ToggleVehicleSirenEnabled): 切换载具警报器状态
- [IsVehicleSirenEnabled](IsVehicleSirenEnabled): 检测载具警报器是否启用
- [GetVehicleSirenState](GetVehicleSirenState): 获取载具的警报器状态
