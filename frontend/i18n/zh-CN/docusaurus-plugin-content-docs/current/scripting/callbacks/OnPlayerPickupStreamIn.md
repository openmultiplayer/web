---
title: OnPlayerPickupStreamIn
sidebar_label: OnPlayerPickupStreamIn
description: 当玩家拾取物进入玩家的可视范围时触发此回调函数
tags: ["player", "pickup", "playerpickup"]
---

<VersionWarn name='callback' version='omp v1.1.0.2612' />

## 描述

当玩家拾取物进入玩家可视范围时触发此回调函数

| 参数     | 说明                                                                        |
| -------- | --------------------------------------------------------------------------- |
| pickupid | 玩家拾取物ID（由[CreatePlayerPickup](../functions/CreatePlayerPickup)返回） |
| playerid | 所属玩家ID                                                                  |

## 返回值

此回调始终在游戏模式中优先触发

## 示例

```pawn
new g_PlayerPickupHealth[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    // 为每个玩家创建生命值拾取物
    g_PlayerPickupHealth[playerid] = CreatePlayerPickup(playerid, 1240, 2, 2009.8474, 1218.0459, 10.8175);
    return 1;
}

public OnPlayerPickupStreamIn(pickupid, playerid)
{
    if (pickupid == g_PlayerPickupHealth[playerid])
    {
        printf("玩家 %d 的生命值拾取物已完成流加载", playerid);
    }
    return 1;
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerPickUpPlayerPickup](OnPlayerPickUpPlayerPickup): 当玩家拾取仅对其可见的拾取物时触发
- [OnPlayerPickupStreamOut](OnPlayerPickupStreamOut): 当玩家拾取物离开玩家的可视范围时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [CreatePlayerPickup](../functions/CreatePlayerPickup): 创建仅对单个玩家可见的拾取物
- [DestroyPlayerPickup](../functions/DestroyPlayerPickup): 销毁玩家拾取物
