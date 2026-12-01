---
title: PlayerSpectateVehicle
sidebar_label: PlayerSpectateVehicle
description: 设置玩家观战指定载具
tags: ["player", "vehicle"]
---

## 描述

使玩家观战另一辆载具，其视角会附着在该载具上，如同自己在驾驶一样

| 参数               | 说明                                                             |
| ------------------ | ---------------------------------------------------------------- |
| playerid           | 观战者玩家 ID                                                    |
| targetvehicleid    | 被观战载具 ID                                                    |
| SPECTATE_MODE:mode | [观战模式](../resources/spectatemodes)（可选参数，默认普通模式） |

## 返回值

**true** - 函数执行成功（注意：未启用观战模式时也会返回成功，但实际无效，必须先调用 [TogglePlayerSpectating](TogglePlayerSpectating)）

**false** - 执行失败（玩家/载具不存在）

## 示例

```pawn
TogglePlayerSpectating(playerid, 1);         // 激活观战模式
PlayerSpectateVehicle(playerid, vehicleid); // 开始观察指定载具
```

## 值得了解

:::warning

- 调用顺序强制要求：必须先使用 [TogglePlayerSpectating](TogglePlayerSpectating) 启用观战状态
- 观战者与被观战载具必须处于相同室内空间和虚拟世界

:::

## 相关函数

- [PlayerSpectatePlayer](PlayerSpectatePlayer): 观战指定玩家
- [TogglePlayerSpectating](TogglePlayerSpectating): 切换观战状态
- [GetPlayerSpectateID](GetPlayerSpectateID): 获取当前观战目标 ID
- [GetPlayerSpectateType](GetPlayerSpectateType): 获取玩家观战类型

## 相关资源

- [观战模式详解](../resources/spectatemodes)
