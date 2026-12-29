---
title: SetTeamCount
sidebar_label: SetTeamCount
description: 此函数用于设置游戏模式中使用的队伍数量。
tags: ["player", "team"]
---

## 描述

此函数用于设置游戏模式中使用的队伍数量。它没有明显的用途，但可用于标明队伍数量，以便进行更有效的内部处理。应仅在 [OnGameModeInit](../callbacks/OnGameModeInit) 回调函数中使用。**重要提示**：可传入任意数值（如 20 亿），此函数不会产生任何实际影响。

| 参数  | 说明                 |
| ----- | -------------------- |
| count | 游戏模式预设队伍数量 |

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnGameModeInit()
{
    // 我们在此团队死斗模式中使用18个队伍，进行定义
    SetTeamCount(18);
    return 1;
}
```

## 相关函数

- [GetPlayerTeam](GetPlayerTeam): 获取玩家当前所属队伍
- [SetPlayerTeam](SetPlayerTeam): 设置玩家队伍
