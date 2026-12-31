---
title: SendDeathMessageToPlayer
sidebar_label: SendDeathMessageToPlayer
description: 向指定玩家屏幕右侧的击杀信息栏添加死亡记录。玩家屏幕右侧会显示最近 5 条击杀记录，按 **F9** 可隐藏/显示该列表。
tags: ["player"]
---

## 描述

向指定玩家屏幕右侧的击杀信息栏添加死亡记录。玩家屏幕右侧会显示最近 5 条击杀记录，按 **F9** 可隐藏/显示该列表。

| 参数名   | 说明                                                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| playerid | 接收死亡信息的玩家 ID                                                                                                         |
| killer   | 凶手玩家 ID（可使用 `INVALID_PLAYER_ID` 表示无凶手）                                                                          |
| killee   | 死亡玩家的 ID                                                                                                                 |
| weapon   | [死亡原因](../resources/weaponids)（不一定是武器 ID），可使用特殊图标（`ICON_CONNECT` 连接图标和 `ICON_DISCONNECT` 断开图标） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败

## 示例代码

```pawn
public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    // 向"playerid"发送死亡信息，显示"killerid"因"reason"击杀了"playerid"
    SendDeathMessageToPlayer(playerid, killerid, playerid, reason);

    return 1;
}
```

## 相关函数

- [SendDeathMessage](SendDeathMessage): 向击杀列表添加记录

## 相关回调

- [OnPlayerDeath](../callbacks/OnPlayerDeath): 当玩家死亡时触发
