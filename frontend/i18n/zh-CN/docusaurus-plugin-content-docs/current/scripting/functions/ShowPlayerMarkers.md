---
title: ShowPlayerMarkers
sidebar_label: ShowPlayerMarkers
description: 切换玩家雷达标记（小地图上的光点显示状态）。
tags: ["player"]
---

## 描述

切换玩家雷达标记（小地图上的光点显示状态）。必须在服务器启动时调用（[OnGameModeInit](../callbacks/OnGameModeInit) 回调中）。如需运行时控制，请使用[SetPlayerMarkerForPlayer](SetPlayerMarkerForPlayer)。

| 参数名称                 | 说明                                                                           |
| ------------------------ | ------------------------------------------------------------------------------ |
| PLAYER_MARKERS_MODE:mode | 使用的[标记模式](../resources/markermodes)。支持流加载模式，仅对附近玩家可见。 |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
public OnGameModeInit()
{
    // 玩家标记仅对附近玩家可见
    ShowPlayerMarkers(PLAYER_MARKERS_MODE_STREAMED);
}
```

## 标记模式对照表

| ID  | 模式标识符                             |
| --- | -------------------------------------- |
| 0   | PLAYER_MARKERS_MODE_OFF（禁用标记）    |
| 1   | PLAYER_MARKERS_MODE_GLOBAL（全局显示） |
| 2   | PLAYER_MARKERS_MODE_STREAMED（流加载） |

## 值得了解

:::tip

通过[设置玩家颜色](SetPlayerColor)为完全透明（无 Alpha 通道值），可实现按玩家单独控制标记显示。此方法支持基于玩家的个性化标记显示方案。

:::

## 相关函数

- [SetPlayerMarkerForPlayer](SetPlayerMarkerForPlayer): 为指定玩家设置其他玩家的雷达标记
- [LimitPlayerMarkerRadius](LimitPlayerMarkerRadius): 限制玩家标记显示半径
- [ShowNameTags](ShowNameTags): 设置名称标签显示开关
- [SetPlayerColor](SetPlayerColor): 设置玩家全局颜色

## 相关资源

- [标记模式说明](../resources/markermodes)
