---
title: PlayerTextDrawSetSelectable
sidebar_label: PlayerTextDrawSetSelectable
description: 设置玩家文本绘图的可选状态
tags: ["player", "textdraw", "playertextdraw"]
---

## 描述

设置玩家文本绘图是否可被鼠标选择

| 参数              | 说明                                                   |
| ----------------- | ------------------------------------------------------ |
| playerid          | 要设置其玩家文本绘图可选状态的玩家 ID                  |
| PlayerText:textid | 要设置可选状态的玩家文本绘图的 ID                      |
| bool:selectable   | 设置为 true 可被选择，false 不可被选择。默认值为 false |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new PlayerText:welcomeText[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    welcomeText[playerid] = CreatePlayerTextDraw(playerid, 320.0, 240.0, "Welcome to my server");
    PlayerTextDrawTextSize(playerid, welcomeText[playerid], 30.0, 10.0);

    // 设置文本为可选
    PlayerTextDrawSetSelectable(playerid, welcomeText[playerid], true);

    // 启用玩家选择模式
    SelectTextDraw(playerid, 0xFF0000FF);

    // 向玩家显示文本
    PlayerTextDrawShow(playerid, welcomeText[playerid]);
    return 1;
}
```

## 值得了解

:::tip

使用[PlayerTextDrawTextSize](PlayerTextDrawTextSize)定义可点击区域尺寸

:::

:::warning

[PlayerTextDrawSetSelectable](PlayerTextDrawSetSelectable) 和 [SelectTextDraw](SelectTextDraw) 必须在向玩家显示文本绘图之前调用。

:::

## 相关函数

- [PlayerTextDrawIsSelectable](PlayerTextDrawIsSelectable): 检查玩家文本绘图是否可被选择
- [SelectTextDraw](SelectTextDraw): 启用鼠标，使玩家可以选择文本绘图
- [CancelSelectTextDraw](CancelSelectTextDraw): 取消用鼠标选择文本绘图

## 相关回调

- [OnPlayerClickPlayerTextDraw](../callbacks/OnPlayerClickPlayerTextDraw): 当玩家点击玩家文本绘图时触发
