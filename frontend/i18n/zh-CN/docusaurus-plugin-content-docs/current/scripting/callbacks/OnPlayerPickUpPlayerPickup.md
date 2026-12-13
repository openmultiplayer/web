---
title: OnPlayerPickUpPlayerPickup
sidebar_label: OnPlayerPickUpPlayerPickup
description: 当玩家拾取通过CreatePlayerPickup创建的玩家拾取物时触发此回调函数
tags: ["player", "pickup", "playerpickup"]
---

<VersionWarn name='callback' version='omp v1.1.0.2612' />

## 描述

当玩家拾取通过[CreatePlayerPickup](../functions/CreatePlayerPickup)创建的玩家拾取物时触发此回调函数。

| 参数     | 说明                                                                        |
| -------- | --------------------------------------------------------------------------- |
| playerid | 拾取玩家拾取物的玩家ID                                                      |
| pickupid | 玩家拾取物ID（由[CreatePlayerPickup](../functions/CreatePlayerPickup)返回） |

## 返回值

此回调不处理返回值。

此回调始终在游戏模式中优先触发

## 示例

```pawn
new player_pickup_Cash[MAX_PLAYERS];
new player_pickup_Health[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    // 为每个玩家创建拾取物
    player_pickup_Cash[playerid] = CreatePlayerPickup(playerid, 1274, 2, 2009.8658, 1220.0293, 10.8206, -1);
    player_pickup_Health[playerid] = CreatePlayerPickup(playerid, 1240, 2, 2009.8474, 1218.0459, 10.8175, -1);
    return 1;
}

public OnPlayerPickUpPlayerPickup(playerid, pickupid)
{
    if (pickupid == player_pickup_Cash[playerid])
    {
        GivePlayerMoney(playerid, 1000); // 给予玩家$1000
    }
    else if (pickupid == player_pickup_Health[playerid])
    {
        SetPlayerHealth(playerid, 100.0); // 恢复玩家满生命值
    }
    return 1;
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerPickupStreamIn](OnPlayerPickupStreamIn): 当玩家拾取物进入玩家的可视范围时触发
- [OnPlayerPickupStreamOut](OnPlayerPickupStreamOut): 当玩家拾取物离开玩家的可视范围时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [CreatePlayerPickup](../functions/CreatePlayerPickup): 创建仅对单个玩家可见的拾取物
- [DestroyPlayerPickup](../functions/DestroyPlayerPickup): 销毁玩家拾取物
