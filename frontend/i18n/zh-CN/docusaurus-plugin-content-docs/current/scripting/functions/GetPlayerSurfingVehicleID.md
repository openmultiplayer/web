---
title: GetPlayerSurfingVehicleID
sidebar_label: GetPlayerSurfingVehicleID
description: 获取玩家正在“冲浪”（停留在车顶）的载具ID。
tags: ["player", "vehicle"]
---

## 描述

获取玩家当前正在“冲浪”（停留在车顶）的载具 ID。

| 参数     | 说明                                   |
| -------- | -------------------------------------- |
| playerid | 需要查询“冲浪”载具 ID 的目标玩家标识符 |

## 返回值

成功返回被“冲浪”的载具 ID。若玩家未“冲浪”任何载具或目标载具无驾驶员，返回`INVALID_VEHICLE_ID`。

若指定玩家未连接服务器，同样返回`INVALID_VEHICLE_ID`。

## 示例

```pawn
new surfingVehicleId = GetPlayerSurfingVehicleID(playerid);
if (surfingVehicleId == INVALID_VEHICLE_ID)
{
	SendClientMessage(playerid, COLOR_RED, "你当前没有“冲浪”任何载具。");
}
```

## 相关函数

- [GetPlayerVehicleID](GetPlayerVehicleID): 获取玩家当前所在载具 ID
- [GetPlayerVehicleSeat](GetPlayerVehicleSeat): 获取玩家所在载具座位
- [GetPlayerSurfingObjectID](GetPlayerSurfingObjectID): 获取玩家正在“冲浪”的物体 ID
- [GetPlayerSurfingOffsets](GetPlayerSurfingOffsets): 获取玩家“冲浪”时的坐标偏移量
