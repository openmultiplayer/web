---
title: PlayerSpectatePlayer
sidebar_label: PlayerSpectatePlayer
description: 使玩家观战其他玩家
tags: ["player"]
---

## 描述

此函数用于使指定玩家观战（观看）另一名玩家

| 参数               | 说明                                                           |
| ------------------ | -------------------------------------------------------------- |
| playerid           | 观战者玩家 ID                                                  |
| targetplayerid     | 被观战目标玩家 ID                                              |
| SPECTATE_MODE:mode | [观战模式](../resources/spectatemodes)（可选，默认为普通模式） |

## 返回值

**true** - 函数执行成功

**false** - 执行失败（指定的玩家中有任一不存在）

## 示例

```pawn
public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    TogglePlayerSpectating(playerid, 1); // 启用观战模式
    PlayerSpectatePlayer(playerid, killerid); // 观察击杀者视角
    return 1;
}
```

## 值得了解

:::warning

- 调用顺序至关重要！必须先使用 [TogglePlayerSpectating](TogglePlayerSpectating) 启用观战模式
- 观战者与被观战者必须处于相同[虚拟世界](SetPlayerVirtualWorld)和[室内环境](SetPlayerInterior)

:::

## 相关函数

- [PlayerSpectateVehicle](PlayerSpectateVehicle): 观战指定载具
- [TogglePlayerSpectating](TogglePlayerSpectating): 切换观战状态
- [GetPlayerSpectateID](GetPlayerSpectateID): 获取当前观战目标 ID
- [GetPlayerSpectateType](GetPlayerSpectateType): 获取玩家观战类型

## 相关资源

- [观战模式说明](../resources/spectatemodes)
