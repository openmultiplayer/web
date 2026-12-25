---
title: TextDrawBackgroundColor
sidebar_label: TextDrawBackgroundColor
description: 调整文本绘图区域的背景颜色（轮廓/阴影部分，非盒子背景）
tags: ["textdraw"]
---

## 描述

调整文本绘图区域的背景颜色（仅影响轮廓/阴影部分，盒子背景颜色需使用[TextDrawBoxColor](TextDrawBoxColor)）。

| 参数             | 说明                        |
| ---------------- | --------------------------- |
| Text:textid      | 要设置背景颜色的文本绘图 ID |
| backgroundColour | 目标背景颜色值              |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(320.0, 425.0, "示例文本绘图");
    TextDrawUseBox(gMyTextdraw, true);
    TextDrawBackgroundColor(gMyTextdraw, 0xFFFFFFFF); // 将文本绘图背景设为白色
    return 1;
}
```

## 值得了解

:::note

当使用[TextDrawSetOutline](TextDrawSetOutline)且尺寸大于 0 时，轮廓颜色将与此函数设置的颜色一致。修改颜色值似乎会影响 [TextDrawColor](TextDrawColor) 使用的颜色。

:::

:::tip

已显示的文本绘图修改后无需重建，使用[TextDrawShowForPlayer](TextDrawShowForPlayer)/[TextDrawShowForAll](TextDrawShowForAll)即可刷新显示

:::

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawColor](TextDrawColor): 设置文本绘图中文字的颜色
- [TextDrawBoxColor](TextDrawBoxColor): 设置文本绘图中方框的颜色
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
