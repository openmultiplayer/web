---
title: OnPlayerEnterVehicle
sidebar_label: OnPlayerEnterVehicle
description: 当玩家开始进入载具时触发此回调函数（此时玩家尚未进入载具）。
tags: ["player", "vehicle"]
---

## 描述

当玩家**开始**进入载具时触发此回调函数（此时玩家尚未进入载具）。

| 参数        | 说明                                   |
| ----------- | -------------------------------------- |
| playerid    | 尝试进入载具的玩家ID                   |
| vehicleid   | 玩家尝试进入的载具ID                   |
| ispassenger | 0表示作为驾驶员进入，1表示作为乘客进入 |

## 返回值

此回调不处理返回值。

此回调始终在滤镜脚本中优先触发

## 示例

```pawn
public OnPlayerEnterVehicle(playerid, vehicleid, ispassenger)
{
    new string[128];
    format(string, sizeof(string), "你正在进入载具 %i", vehicleid);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

## 值得了解

:::note

- 此回调在玩家**开始**进入载具时触发，而非完全进入后触发。详见 [OnPlayerStateChange](OnPlayerStateChange)
- 即使玩家被拒绝进入载具（例如载具已上锁或满员），此回调仍会被触发（但仅限作为乘客的情况）

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerExitVehicle](OnPlayerExitVehicle): 当玩家离开载具时触发
- [OnPlayerStateChange](OnPlayerStateChange): 当玩家状态改变时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [PutPlayerInVehicle](../functions/PutPlayerInVehicle): 将玩家放入载具中
- [GetPlayerVehicleSeat](../functions/GetPlayerVehicleSeat): 获取玩家所在载具座位
