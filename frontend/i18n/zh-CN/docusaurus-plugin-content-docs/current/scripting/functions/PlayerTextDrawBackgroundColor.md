---
title: PlayerTextDrawBackgroundColor
sidebar_label: PlayerTextDrawBackgroundColor
description: 调整玩家文本绘图的背景颜色。
tags: ["player", "textdraw", "playertextdraw"]
---

## 描述

调整玩家文本绘图的背景颜色。

| 参数              | 说明                                      |
| ----------------- | ----------------------------------------- |
| playerid          | 要设置背景颜色的玩家文本绘图所属玩家的 ID |
| PlayerText:textid | 要设置背景颜色的玩家文本绘图的 ID         |
| backgroundColour  | 需要设置的背景颜色数值                    |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new PlayerText:gMyTextdraw[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    gMyTextdraw[playerid] = CreatePlayerTextDraw(playerid, 320.0, 240.0, "欢迎来到我的OPEN.MP服务器");
    PlayerTextDrawUseBox(playerid, gMyTextdraw[playerid], true);
    PlayerTextDrawBackgroundColor(playerid, gMyTextdraw[playerid], 0xFFFFFFFF); // 将gMyTextdraw的背景颜色设置为白色
    return 1;
}
```

## 值得了解

:::note

如果使用 [PlayerTextDrawSetOutline](PlayerTextDrawSetOutline) 且尺寸大于 0，轮廓颜色会与 PlayerTextDrawBackgroundColour 中使用的颜色一致。修改颜色值似乎会改变 [PlayerTextDrawColour](PlayerTextDrawColour) 中使用的颜色。

:::

## 相关函数

- [CreatePlayerTextDraw](CreatePlayerTextDraw): 创建玩家文本绘图
- [PlayerTextDrawDestroy](PlayerTextDrawDestroy): 销毁玩家文本绘图
- [PlayerTextDrawColor](PlayerTextDrawColor): 设置玩家文本绘图的文本颜色
- [PlayerTextDrawBoxColor](PlayerTextDrawBoxColor): 设置玩家文本绘图方框颜色
- [PlayerTextDrawAlignment](PlayerTextDrawAlignment): 设置玩家文本绘图对齐方式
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
