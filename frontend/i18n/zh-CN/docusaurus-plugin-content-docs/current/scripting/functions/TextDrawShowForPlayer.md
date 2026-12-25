---
title: TextDrawShowForPlayer
sidebar_label: TextDrawShowForPlayer
description: 为特定玩家显示文本绘图。
tags: ["player", "textdraw"]
---

## 描述

为特定玩家显示[文本绘图](TextDrawCreate)。

| 参数        | 说明                                                                |
| ----------- | ------------------------------------------------------------------- |
| playerid    | 要显示文本绘图的玩家 ID                                             |
| Text:textid | 要显示的文本绘图 ID<br />由[TextDrawCreate](TextDrawCreate)创建返回 |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（指定的玩家或文本绘图不存在）

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(100.0, 100.0, "欢迎！");
    return 1;
}

public OnPlayerConnect(playerid)
{
    TextDrawShowForPlayer(playerid, gMyTextdraw);
    return 1;
}
```

## 值得了解

:::tip

若只需单个玩家查看文本绘图，建议使用[玩家文本绘图](CreatePlayerTextDraw)(PlayerTextDraw)。这种方式也适用于需要展示玩家个性化信息的场景。

:::

## 相关函数

- [TextDrawHideForPlayer](TextDrawHideForPlayer): 对指定玩家隐藏文本绘图
- [TextDrawShowForAll](TextDrawShowForAll): 为所有玩家显示文本绘图
- [TextDrawHideForAll](TextDrawHideForAll): 对所有玩家隐藏文本绘图
- [IsTextDrawVisibleForPlayer](IsTextDrawVisibleForPlayer): 检测文本绘图对玩家是否可见
