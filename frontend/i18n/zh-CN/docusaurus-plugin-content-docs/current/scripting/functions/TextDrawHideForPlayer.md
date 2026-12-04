---
title: TextDrawHideForPlayer
sidebar_label: TextDrawHideForPlayer
description: 对指定玩家隐藏文本绘图。
tags: ["player", "textdraw"]
---

## 描述

对指定玩家隐藏文本绘图。

| 参数        | 说明                      |
| ----------- | ------------------------- |
| playerid    | 需要隐藏文本绘图的玩家 ID |
| Text:textid | 需要隐藏的文本绘图 ID     |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(123.0, 123.0, "示例");
    return 1;
}

public OnGameModeExit()
{
    TextDrawDestroy(gMyTextdraw);
    return 1;
}

public OnPlayerSpawn(playerid)
{
    TextDrawShowForPlayer(playerid, gMyTextdraw);
    return 1;
}

public OnPlayerDeath(playerid, reason)
{
    TextDrawHideForPlayer(playerid, gMyTextdraw);
    return 1;
}
```

## 相关函数

- [TextDrawHideForAll](TextDrawHideForAll): 对所有玩家隐藏文本绘图
- [TextDrawShowForPlayer](TextDrawShowForPlayer): 为特定玩家显示文本绘图
- [TextDrawShowForAll](TextDrawShowForAll): 为所有玩家显示文本绘图
- [IsTextDrawVisibleForPlayer](IsTextDrawVisibleForPlayer): 检测文本绘图对玩家是否可见
