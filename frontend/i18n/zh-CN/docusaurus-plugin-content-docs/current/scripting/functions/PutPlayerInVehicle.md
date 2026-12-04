---
title: PutPlayerInVehicle
sidebar_label: PutPlayerInVehicle
description: 将玩家放置到载具中
tags: ["player", "vehicle"]
---

## 描述

将玩家放置到载具中

| 参数      | 说明              |
| --------- | ----------------- |
| playerid  | 需要放置的玩家 ID |
| vehicleid | 目标载具 ID       |
| seatid    | 指定座位的 ID     |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败。玩家或载具不存在

## 示例

```pawn
public OnPlayerEnterVehicle(playerid, vehicleid, ispassanger)
{
    PutPlayerInVehicle(playerid, vehicleid, 0);
    return 1;
}
```

| 座位 ID | 对应位置           |
| ------- | ------------------ |
| 0       | 驾驶员             |
| 1       | 前排乘客           |
| 2       | 后排左侧乘客       |
| 3       | 后排右侧乘客       |
| 4+      | 乘客座位（大巴等） |

## 值得了解

:::tip

可通过循环调用 [GetPlayerVehicleSeat](GetPlayerVehicleSeat) 检查座位占用状态

:::

:::warning

- 若指定非法座位或座位已被占用，玩家离开载具时会导致客户端崩溃
- 将玩家放置到尚未流加载的载具中可能不可靠，因客户端可能未完成载具资源加载。此问题同样适用于刚创建的载具

:::

## 相关函数

- [RemovePlayerFromVehicle](RemovePlayerFromVehicle): 强制将玩家移出载具
- [GetPlayerVehicleID](GetPlayerVehicleID): 获取玩家当前所在载具 ID
- [GetPlayerVehicleSeat](GetPlayerVehicleSeat): 获取玩家所在载具座位
- [GetVehicleSeats](GetVehicleSeats): 获取载具最大座位数

## 相关回调

- [OnPlayerEnterVehicle](../callbacks/OnPlayerEnterVehicle): 当玩家开始进入载具时触发
