---
title: SetPlayerMarkerForPlayer
sidebar_label: SetPlayerMarkerForPlayer
description: 为特定玩家修改另一玩家的名牌颜色与雷达标记颜色。
tags: ["player"]
---

## 描述

修改指定玩家视角中另一玩家的**名牌**颜色与**雷达标记**颜色。

| 参数     | 说明                                                             |
| -------- | ---------------------------------------------------------------- |
| playerid | 将看到颜色变化的观察者玩家 ID                                    |
| targetid | 要修改其标记颜色的目标玩家 ID                                    |
| colour   | 新颜色值（支持 [RGBA 透明度](../resources/colorslist#透明度值)） |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
// 使玩家42看到玩家1的标记为红色
SetPlayerMarkerForPlayer(42, 1, 0xFF0000FF);

// 设置不可见的白色标记（聊天文字保持白色但标记消失）
SetPlayerMarkerForPlayer(42, 1, 0xFFFFFF00);

// 保持聊天颜色不变，仅隐藏标记（需配合SetPlayerColor使用）
SetPlayerMarkerForPlayer(42, 1, (GetPlayerColor(1) & 0xFFFFFF00));

// 设置不透明标记同时保留聊天颜色（需配合SetPlayerColor使用）
SetPlayerMarkerForPlayer(42, 1, (GetPlayerColor(1) | 0x000000FF));
```

## 相关函数

- [ShowPlayerMarkers](ShowPlayerMarkers): 控制玩家雷达标记的显示
- [LimitPlayerMarkerRadius](LimitPlayerMarkerRadius): 限制玩家标记显示半径
- [SetPlayerColor](SetPlayerColor): 设置玩家全局颜色
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): 显示/隐藏指定玩家的名称标签
- [GetPlayerMarkerForPlayer](GetPlayerMarkerForPlayer): 获取指定玩家在另一玩家视角下的名牌与雷达标记颜色
