---
title: TextDrawLetterSize
sidebar_label: TextDrawLetterSize
description: 设置文本字符的宽度和高度
tags: ["textdraw"]
---

## 描述

设置文本绘图中字符的宽度和高度

| 参数         | 说明                  |
| ------------ | --------------------- |
| Text:textid  | 需要修改的文本绘图 ID |
| Float:width  | 单个字符的宽度        |
| Float:height | 单个字符的高度        |

## 返回值

此函数不返回特定值

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(100.0, 33.0, "示例文本绘图");
    TextDrawLetterSize(gMyTextdraw, 3.2, 5.1);
    return 1;
}
```

## 值得了解

:::tip

- 当仅为了影响文本绘图的方框而使用此函数时，可将 'Y' 乘以 0.135 来换算成类似 [TextDrawTextSize](TextDrawTextSize) 的尺寸。**提示**：对于纯方框型文本绘图，使用 **LD_SPAC:white** 精灵更简单且精度极高，此时 TextDrawTextSize 会使用常规偏移量。
- 修改已显示的文本绘图字符尺寸后，无需重新创建，调用[TextDrawShowForPlayer](TextDrawShowForPlayer)或[TextDrawShowForAll](TextDrawShowForAll)即可刷新显示
- 最佳视觉效果通常需要保持宽度与高度的 1:4 比例（例如宽度 0.5 对应高度 2.0）

:::

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawGetLetterSize](TextDrawGetLetterSize): 获取文本绘图中字符的宽高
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
