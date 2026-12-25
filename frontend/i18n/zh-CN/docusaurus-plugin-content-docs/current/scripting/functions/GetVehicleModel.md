---
title: GetVehicleModel
sidebar_label: GetVehicleModel
description: 获取载具的模型ID。
tags: ["vehicle"]
---

## 描述

获取指定载具的[模型 ID](../resources/vehicleid)。

| 参数      | 说明                  |
| --------- | --------------------- |
| vehicleid | 需要查询的目标载具 ID |

## 返回值

返回载具的[模型 ID](../resources/vehicleid)，若载具不存在则返回 **0**

## 示例代码

```pawn
public OnPlayerEnterVehicle(playerid, vehicleid, ispassenger)
{
    if (GetVehicleModel(vehicleid) == 411) // 411是Infernus车型
    {
        SendClientMessage(playerid, 0xFFFFFFFF, "酷炫的Infernus!");
    }
    return 1;
}
```

## 相关函数

- [GetPlayerVehicleID](GetPlayerVehicleID): 获取玩家当前所在载具 ID
- [GetVehiclePos](GetVehiclePos): 获取载具的位置
- [GetVehicleZAngle](GetVehicleZAngle): 获取载具 Z 轴水平旋转角度
- [GetPlayerVehicleSeat](GetPlayerVehicleSeat): 获取玩家所在载具座位

## 相关资源

- [载具模型 ID 对照表](../resources/vehicleid)
