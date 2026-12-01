---
title: EnableVehicleFriendlyFire
sidebar_label: EnableVehicleFriendlyFire
description: 启用队伍载具的友军伤害机制。
tags: ["vehicle"]
---

## 描述

启用队伍载具的友军伤害机制。玩家将无法伤害同队成员的载具（必须使用 [SetPlayerTeam](SetPlayerTeam) 设置队伍）。

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnGameModeInit()
{
    EnableVehicleFriendlyFire(); // 启用友军伤害
    return 1;
}
```

## 相关函数

- [SetPlayerTeam](SetPlayerTeam): 设置玩家队伍
