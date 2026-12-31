---
title: TextDrawIsSelectable
sidebar_label: TextDrawIsSelectable
description: 检测文本绘图是否处于可选状态
tags: ["textdraw"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

检测文本绘图是否支持玩家点击交互

## 参数说明

| 参数        | 说明                  |
| ----------- | --------------------- |
| Text:textid | 需要检测的文本绘图 ID |

## 返回值

若文本绘图处于可选状态返回 **true**，否则返回 **false**

## 示例用法

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(100.0, 33.0, "示例文本绘图");
    TextDrawTextSize(gMyTextdraw, 30.0, 10.0);
    TextDrawSetSelectable(gMyTextdraw, true);

    if (TextDrawIsSelectable(gMyTextdraw))
    {
        // 文本绘图处于可选状态
    }
    else
    {
        // 文本绘图不可交互
    }
    return 1;
}
```

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawSetSelectable](TextDrawSetSelectable): 设置文本绘图是否可被选择
- [TextDrawColor](TextDrawColor): 设置文本绘图中文字的颜色
- [TextDrawBoxColor](TextDrawBoxColor): 设置文本绘图中方框的颜色
- [TextDrawBackgroundColor](TextDrawBackgroundColor): 设置文本绘图的背景颜色
- [TextDrawAlignment](TextDrawAlignment): 设置文本绘图的对齐方式
- [TextDrawFont](TextDrawFont): 设置文本绘图的字体
- [TextDrawLetterSize](TextDrawLetterSize): 设置文本绘图中文字的字符尺寸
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
