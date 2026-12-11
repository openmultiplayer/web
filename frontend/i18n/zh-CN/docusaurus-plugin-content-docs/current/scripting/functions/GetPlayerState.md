---
title: GetPlayerState
sidebar_label: GetPlayerState
description: 获取玩家当前的状态
tags: ["player"]
---

## 描述

获取玩家当前的游戏[状态](../resources/playerstates)

| 参数名   | 说明                  |
| -------- | --------------------- |
| playerid | 需要获取状态的玩家 ID |

## 返回值

返回玩家当前的[**状态值**](../resources/playerstates)（整数形式）

## 示例代码

```pawn
public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    new PLAYER_STATE:playerState = GetPlayerState(killerid); // 获取击杀者的状态

    if (playerState == PLAYER_STATE_DRIVER) // 如果击杀者处于驾驶状态
    {
        // 这是驾驶员驾车射击（drive-by）击杀，扣除金钱
        GivePlayerMoney(killerid, -10000);
    }
    return 1;
}
```

## 相关函数

- [GetPlayerSpecialAction](GetPlayerSpecialAction): 获取玩家当前特殊动作
- [SetPlayerSpecialAction](SetPlayerSpecialAction): 设置玩家特殊动作

## 相关回调

- [OnPlayerStateChange](../callbacks/OnPlayerStateChange): 当玩家状态改变时触发

## 相关资源

- [玩家状态列表](../resources/playerstates)
