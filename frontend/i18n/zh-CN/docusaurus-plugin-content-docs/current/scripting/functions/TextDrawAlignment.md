---
title: TextDrawAlignment
sidebar_label: TextDrawAlignment
description: 设置文本绘图中文字的对齐方式。
tags: ["textdraw"]
---

## 描述

设置文本绘图中文字内容的对齐方式。

| 参数名称                  | 说明                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Text:textid               | 需要设置对齐方式的文本绘图 ID                                                                                   |
| TEXT_DRAW_ALIGN:alignment | 对齐模式：`TEXT_DRAW_ALIGN_LEFT`（左对齐）/ `TEXT_DRAW_ALIGN_CENTER`（居中）/ `TEXT_DRAW_ALIGN_RIGHT`（右对齐） |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
/*
    TEXT_DRAW_ALIGN_LEFT
    TEXT_DRAW_ALIGN_CENTER
    TEXT_DRAW_ALIGN_RIGHT
*/

new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(320.0, 425.0, "这是一个示例文本绘图");
    TextDrawAlignment(gMyTextdraw, TEXT_DRAW_ALIGN_CENTER); // 设置文本内容居中对齐
    return 1;
}
```

## 值得了解

:::note

- 使用`TEXT_DRAW_ALIGN_CENTER`居中对齐时：
  - 必须交换[TextDrawTextSize](TextDrawTextSize)参数的 x/y 坐标值
  - 文本绘图的坐标定位点将变为中心点而非左上角
- 若文本绘图已处于显示状态，修改对齐方式后需重新调用显示函数([TextDrawShowForAll](TextDrawShowForAll)/[TextDrawShowForPlayer](TextDrawShowForPlayer))才能生效

:::

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawGetAlignment](TextDrawGetAlignment): 获取文本绘图的对齐方式
- [TextDrawColor](TextDrawColor): 设置文本绘图中文字的颜色
- [TextDrawBoxColor](TextDrawBoxColor): 设置文本绘图中方框的颜色
- [TextDrawBackgroundColor](TextDrawBackgroundColor): 设置文本绘图的背景颜色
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
