---
title: TextDrawGetLetterSize
sidebar_label: TextDrawGetLetterSize
description: 获取字符的宽度和高度。
tags: ["textdraw"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取字符的宽度和高度。

| 参数          | 说明                                 |
| ------------- | ------------------------------------ |
| Text:textid   | 需要获取字符尺寸的文本绘图 ID        |
| &Float:width  | 用于存储宽度的浮点变量（按引用传递） |
| &Float:height | 用于存储高度的浮点变量（按引用传递） |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(100.0, 33.0, "示例文本绘图");
    TextDrawLetterSize(gMyTextdraw, 3.2, 5.1);

    new Float:width, Float:height;
    TextDrawGetLetterSize(gMyTextdraw, width, height);
    // 此时`width`将为3.2，`height`将为5.1
    return 1;
}
```

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawLetterSize](TextDrawLetterSize): 设置文本绘图中文字的字符尺寸
- [TextDrawColor](TextDrawColor): 设置文本绘图中文字的颜色
- [TextDrawBoxColor](TextDrawBoxColor): 设置文本绘图中方框的颜色
- [TextDrawBackgroundColor](TextDrawBackgroundColor): 设置文本绘图的背景颜色
- [TextDrawAlignment](TextDrawAlignment): 设置文本绘图的对齐方式
- [TextDrawFont](TextDrawFont): 设置文本绘图的字体
- [TextDrawTextSize](TextDrawTextSize): 设置文本绘图的方框尺寸
- [TextDrawSetOutline](TextDrawSetOutline): 设置文本绘图中文字的描边
- [TextDrawSetShadow](TextDrawSetShadow): 切换文本绘图的阴影
- [TextDrawSetProportional](TextDrawSetProportional): 按比例缩放文本绘图中的字符间距
- [TextDrawUseBox](TextDrawUseBox): 切换文本绘图是否使用方框
- [TextDrawSetString](TextDrawSetString): 设置现有文本绘图的文本内容
- [TextDrawShowForPlayer](TextDrawShowForPlayer): 为特定玩家显示文本绘图
- [TextDrawHideForPlayer](TextDrawHideForPlayer): 对指定玩家隐藏文本绘图
- [TextDrawShowForAll](TextDrawShowForAll): 为所有玩家显示文本绘图
- [TextDrawHideForAll](TextDrawHideForAll): 对所有玩家隐藏文本绘图
