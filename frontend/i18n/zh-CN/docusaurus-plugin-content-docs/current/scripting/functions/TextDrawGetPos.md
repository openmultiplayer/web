---
title: TextDrawGetPos
sidebar_label: TextDrawGetPos
description: 获取文本绘图的位置
tags: ["textdraw"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取文本绘图在屏幕中的位置（X 轴与 Y 轴）

| 参数        | 说明                                    |
| ----------- | --------------------------------------- |
| Text:textid | 需要获取位置的文本绘图 ID               |
| &Float:x    | 用于存储 X 坐标的浮点变量（按引用传递） |
| &Float:y    | 用于存储 Y 坐标的浮点变量（按引用传递） |

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(100.0, 33.0, "Example TextDraw");

    new Float:x, Float:y;
    TextDrawGetPos(gMyTextdraw, x, y);
    // x的值将为100.0，y的值将为33.0
    return 1;
}
```

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawSetPos](TextDrawSetPos): 设置文本绘图的位置
- [TextDrawColor](TextDrawColor): 设置文本绘图中文字的颜色
- [TextDrawBoxColor](TextDrawBoxColor): 设置文本绘图中方框的颜色
- [TextDrawBackgroundColor](TextDrawBackgroundColor): 设置文本绘图的背景颜色
- [TextDrawAlignment](TextDrawAlignment): 设置文本绘图的对齐方式
- [TextDrawFont](TextDrawFont): 设置文本绘图的字体
- [TextDrawLetterSize](TextDrawLetterSize): 设置文本绘图中文字的字符尺寸
- [TextDrawTextSize](TextDrawTextSize): 设置文本绘图的方框尺寸
- [TextDrawSetOutline](TextDrawSetOutline): 设置文本绘图中文字的描边
- [TextDrawSetProportional](TextDrawSetProportional): 按比例缩放文本绘图中的字符间距
- [TextDrawUseBox](TextDrawUseBox): 切换文本绘图是否使用方框
- [TextDrawSetString](TextDrawSetString): 设置现有文本绘图的文本内容
- [TextDrawShowForPlayer](TextDrawShowForPlayer): 为特定玩家显示文本绘图
- [TextDrawHideForPlayer](TextDrawHideForPlayer): 对指定玩家隐藏文本绘图
- [TextDrawShowForAll](TextDrawShowForAll): 为所有玩家显示文本绘图
- [TextDrawHideForAll](TextDrawHideForAll): 对所有玩家隐藏文本绘图
