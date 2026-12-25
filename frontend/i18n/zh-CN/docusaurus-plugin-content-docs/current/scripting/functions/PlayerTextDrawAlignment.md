---
title: PlayerTextDrawAlignment
sidebar_label: PlayerTextDrawAlignment
description: 设置玩家文本绘图的文本对齐方式
tags: ["player", "textdraw", "playertextdraw"]
---

## 描述

设置玩家文本绘图的文本对齐方式

| 参数                      | 说明                                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------------------- |
| playerid                  | 目标玩家 ID                                                                                                 |
| PlayerText:textid         | 要设置的玩家文本绘图 ID                                                                                     |
| TEXT_DRAW_ALIGN:alignment | 对齐方式：`左对齐(TEXT_DRAW_ALIGN_LEFT)` / `居中(TEXT_DRAW_ALIGN_CENTER)` / `右对齐(TEXT_DRAW_ALIGN_RIGHT)` |

## 返回值

此函数不返回特定值。

## 示例

```pawn
/*
    可用对齐方式常量：
    TEXT_DRAW_ALIGN_LEFT   左对齐
    TEXT_DRAW_ALIGN_CENTER 居中对齐
    TEXT_DRAW_ALIGN_RIGHT  右对齐
*/

new PlayerText:gMyTextdraw[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    gMyTextdraw[playerid] = CreatePlayerTextDraw(playerid, 320.0, 425.0, "示例文本绘图");
    PlayerTextDrawAlignment(playerid, gMyTextdraw[playerid], TEXT_DRAW_ALIGN_CENTER); // 将文本绘图居中对齐
    return 1;
}
```

## 值得了解

:::note

- 使用居中对齐(TEXT_DRAW_ALIGN_CENTER)时，必须交换[PlayerTextDrawTextSize](PlayerTextDrawTextSize)的 x 和 y 参数值
- 若文本绘图已对玩家显示，需重新调用[PlayerTextDrawShow](PlayerTextDrawShow)才能使更改生效

:::

## 相关函数

- [CreatePlayerTextDraw](CreatePlayerTextDraw): 创建玩家文本绘图
- [PlayerTextDrawDestroy](PlayerTextDrawDestroy): 销毁玩家文本绘图
- [PlayerTextDrawGetAlignment](PlayerTextDrawGetAlignment): 获取玩家文本绘图的对齐方式
- [PlayerTextDrawColor](PlayerTextDrawColor): 设置玩家文本绘图的文本颜色
- [PlayerTextDrawBoxColor](PlayerTextDrawBoxColor): 设置玩家文本绘图方框颜色
- [PlayerTextDrawBackgroundColor](PlayerTextDrawBackgroundColor): 设置玩家文本绘图背景颜色
- [PlayerTextDrawFont](PlayerTextDrawFont): 设置玩家文本绘图的字体
- [PlayerTextDrawLetterSize](PlayerTextDrawLetterSize): 设置玩家文本绘图的字符尺寸
- [PlayerTextDrawTextSize](PlayerTextDrawTextSize): 设置玩家文本绘图方框尺寸（或 PlayerTextDrawSetSelectable 的可点击区域）
- [PlayerTextDrawSetOutline](PlayerTextDrawSetOutline): 切换玩家文本绘图轮廓显示
- [PlayerTextDrawSetShadow](PlayerTextDrawSetShadow): 设置玩家文本绘图的阴影
- [PlayerTextDrawSetProportional](PlayerTextDrawSetProportional): 按比例缩放玩家文本绘图的字符间距
- [PlayerTextDrawUseBox](PlayerTextDrawUseBox): 切换玩家文本绘图的方框显示
- [PlayerTextDrawSetString](PlayerTextDrawSetString): 设置玩家文本绘图的文本内容
- [PlayerTextDrawShow](PlayerTextDrawShow): 显示玩家文本绘图
- [PlayerTextDrawHide](PlayerTextDrawHide): 隐藏玩家文本绘图
