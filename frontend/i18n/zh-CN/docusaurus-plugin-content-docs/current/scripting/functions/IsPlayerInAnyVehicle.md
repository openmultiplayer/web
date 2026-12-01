---
title: IsPlayerInAnyVehicle
sidebar_label: IsPlayerInAnyVehicle
description: 检查玩家是否处于任何载具内（作为驾驶员或乘客）
tags: ["player", "vehicle"]
---

## 描述

检测玩家是否乘坐于任何载具内（包含驾驶位或乘客座位）

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要检测的玩家 ID |

## 返回值

**true** - 玩家正在载具内

**false** - 玩家未处于任何载具

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/invehicle", true) == 0)
    {
        if (IsPlayerInAnyVehicle(playerid))
        {
            SendClientMessage(playerid, 0x00FF00FF, "你正在载具中");
        }
        else
        {
            SendClientMessage(playerid, 0xFF0000FF, "你未乘坐任何载具");
        }
        return 1;
    }
    return 0;
}
```

## 相关函数

- [IsPlayerInVehicle](IsPlayerInVehicle): 检测玩家是否处于特定载具
- [GetPlayerVehicleSeat](GetPlayerVehicleSeat): 获取玩家所在载具座位
