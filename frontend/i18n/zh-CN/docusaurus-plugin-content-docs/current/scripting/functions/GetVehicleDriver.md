---
title: GetVehicleDriver
sidebar_label: GetVehicleDriver
description: 获取驾驶指定载具的玩家ID
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取驾驶指定载具的玩家 ID

## 参数说明

| 参数      | 说明                  |
| --------- | --------------------- |
| vehicleid | 要获取驾驶员的载具 ID |

## 返回值

返回驾驶员 ID（玩家 ID）

`INVALID_PLAYER_ID` - 表示载具当前无驾驶员

## 示例

```pawn
public OnPlayerExitVehicle(playerid, vehicleid)
{
    new driverid = GetVehicleDriver(vehicleid);
    if (driverid != INVALID_PLAYER_ID)
    {
        SendClientMessage(driverid, -1, "有人正在离开你的载具。");
    }
    return 1;
}
```

## 相关函数

- [GetVehicleLastDriver](GetVehicleLastDriver): 获取载具最后驾驶员
