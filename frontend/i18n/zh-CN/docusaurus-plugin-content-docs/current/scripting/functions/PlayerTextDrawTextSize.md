---
title: PlayerTextDrawTextSize
sidebar_label: PlayerTextDrawTextSize
description: 设置玩家文本绘图的尺寸（启用 PlayerTextDrawUseBox 时的方框尺寸，或用于 PlayerTextDrawSetSelectable 的可点击区域）
tags: ["player", "textdraw", "playertextdraw"]
---

## 描述

设置玩家文本绘图的尺寸（当启用[PlayerTextDrawUseBox](PlayerTextDrawUseBox)时的方框尺寸，或用于[PlayerTextDrawSetSelectable](PlayerTextDrawSetSelectable)的可点击区域）

| 参数              | 说明                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------- |
| playerid          | 要设置尺寸的玩家 ID                                                                     |
| PlayerText:textid | 要设置尺寸的玩家文本绘图的 ID                                                           |
| Float:width       | X 轴尺寸（左右方向），遵循与 [TextDrawCreate](TextDrawCreate) 相同的 640x480 网格坐标系 |
| Float:height      | Y 轴尺寸（上下方向），遵循与 [TextDrawCreate](TextDrawCreate) 相同的 640x480 网格坐标系 |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new PlayerText:welcomeText[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    welcomeText[playerid] = CreatePlayerTextDraw(playerid, 320.0, 240.0, "Welcome to my server!");
    PlayerTextDrawTextSize(playerid, welcomeText[playerid], 2.0, 3.6); // 设置尺寸为2.0x3.6

    PlayerTextDrawShow(playerid, welcomeText[playerid]);
    return 1;
}
```

## 值得了解

:::note

- 坐标含义根据[对齐方式](PlayerTextDrawAlignment)变化：
  - 对齐方式 1（左对齐）: width/height 表示方框右边界绝对坐标
  - 对齐方式 2（居中）: 需交换 width/height 参数，width 表示方框总宽度
  - 对齐方式 3（右对齐）: width/height 表示方框左边界起始坐标
- 特殊字体处理：使用[字体类型](PlayerTextDrawFont) 4（精灵图）和 5（模型预览）时，width/height 参数将从角点坐标转换为宽高偏移量
- 坐标系原点：方框从 [TextDrawCreate](TextDrawCreate) 坐标点向上 10.0 单位、向左 5.0 单位处开始
- 交互区域定义：此函数定义的区域将作为[PlayerTextDrawSetSelectable](PlayerTextDrawSetSelectable)的可点击区域（无论是否显示方框）

:::

## 相关函数

- [CreatePlayerTextDraw](CreatePlayerTextDraw): 创建玩家文本绘图
- [PlayerTextDrawDestroy](PlayerTextDrawDestroy): 销毁玩家文本绘图
- [PlayerTextDrawGetTextSize](PlayerTextDrawGetTextSize): 获取玩家文本绘图文本尺寸的 X 轴与 Y 轴值
- [PlayerTextDrawColor](PlayerTextDrawColor): 设置玩家文本绘图的文本颜色
- [PlayerTextDrawBoxColor](PlayerTextDrawBoxColor): 设置玩家文本绘图方框颜色
- [PlayerTextDrawBackgroundColor](PlayerTextDrawBackgroundColor): 设置玩家文本绘图背景颜色
- [PlayerTextDrawAlignment](PlayerTextDrawAlignment): 设置玩家文本绘图对齐方式
- [PlayerTextDrawFont](PlayerTextDrawFont): 设置玩家文本绘图的字体
- [PlayerTextDrawLetterSize](PlayerTextDrawLetterSize): 设置玩家文本绘图的字符尺寸
- [PlayerTextDrawSetOutline](PlayerTextDrawSetOutline): 切换玩家文本绘图轮廓显示
- [PlayerTextDrawSetShadow](PlayerTextDrawSetShadow): 设置玩家文本绘图的阴影
- [PlayerTextDrawSetProportional](PlayerTextDrawSetProportional): 按比例缩放玩家文本绘图的字符间距
- [PlayerTextDrawUseBox](PlayerTextDrawUseBox): 切换玩家文本绘图的方框显示
- [PlayerTextDrawSetString](PlayerTextDrawSetString): 设置玩家文本绘图的文本内容
- [PlayerTextDrawShow](PlayerTextDrawShow): 显示玩家文本绘图
- [PlayerTextDrawHide](PlayerTextDrawHide): 隐藏玩家文本绘图
