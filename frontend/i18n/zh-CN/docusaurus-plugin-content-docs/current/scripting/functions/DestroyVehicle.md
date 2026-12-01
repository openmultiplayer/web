---
title: DestroyVehicle
sidebar_label: DestroyVehicle
description: 销毁一辆载具。
tags: ["vehicle"]
---

## 描述

销毁一辆载具。该载具将立即消失。

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要销毁的载具 ID |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（载具不存在）

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
     if (strcmp(cmdtext, "/destroyveh", true) == 0)
     {
          if (IsPlayerInAnyVehicle(playerid))
          {
               new vehicleid = GetPlayerVehicleID(playerid);
               DestroyVehicle(vehicleid);
          }
          return 1;
     }
     return 0;
}
```

## 相关函数

- [CreateVehicle](CreateVehicle): 动态创建载具
- [RemovePlayerFromVehicle](RemovePlayerFromVehicle): 强制将玩家移出载具
- [SetVehicleToRespawn](SetVehicleToRespawn): 重生一辆载具
