---
title: IsPlayerInVehicle
sidebar_label: IsPlayerInVehicle
description: 验证玩家是否乘坐于特定载具实例
tags: ["player", "vehicle"]
---

## 描述

检测玩家当前是否乘坐于指定载具实例内

| 参数      | 说明                                     |
| --------- | ---------------------------------------- |
| playerid  | 目标玩家 ID                              |
| vehicleid | 载具实例 ID（**注意**：非载具模型 ID！） |

## 返回值

**true** - 玩家处于该载具内

**false** - 玩家未处于该载具内

## 示例代码

```pawn
new gSpecialCar;

public OnGameModeInit()
{
    gSpecialCar = AddStaticVehicle(411, 0.0, 0.0, 5.0, 0.0, -1, -1);
    return 1;
}

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/gSpecialCar", true) == 0)
    {
        if (IsPlayerInVehicle(playerid, gSpecialCar))
        {
            SendClientMessage(playerid, -1, "你正在特殊载具中！");
        }
        return 1;
    }
    return 0;
}
```

## 相关函数

- [IsPlayerInAnyVehicle](IsPlayerInAnyVehicle): 检测玩家是否处于任何载具
- [GetPlayerVehicleSeat](GetPlayerVehicleSeat): 获取玩家所在载具座位
