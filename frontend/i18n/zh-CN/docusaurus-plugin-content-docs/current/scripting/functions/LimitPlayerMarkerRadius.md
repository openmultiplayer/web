---
title: LimitPlayerMarkerRadius
sidebar_label: LimitPlayerMarkerRadius
description: 设置玩家标记的显示半径
tags: ["player"]
---

## 描述

设置玩家标记的半径。

| 参数               | 说明         |
| ------------------ | ------------ |
| Float:markerRadius | 标记可见半径 |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
public OnGameModeInit()
{
    LimitPlayerMarkerRadius(100.0);
    return 1;
}
```

## 相关函数

- [ShowPlayerMarkers](ShowPlayerMarkers): 控制玩家雷达标记的显示
- [SetPlayerMarkerForPlayer](SetPlayerMarkerForPlayer): 为指定玩家设置其他玩家的雷达标记
- [LimitGlobalChatRadius](LimitGlobalChatRadius): 设置全局聊天可见范围
