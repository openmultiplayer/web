---
title: TextDrawColour
sidebar_label: TextDrawColour
description: 设置文本绘图的文字颜色
tags: ["textdraw"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

设置文本绘图的文字颜色

| 参数        | 说明                            |
| ----------- | ------------------------------- |
| Text:textid | 需要修改颜色的文本绘图 ID       |
| textColour  | 要设置的文字颜色值（RGBA 格式） |

## 返回值

此函数不返回特定值

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(123.0, 123.0, "示例文字");
    TextDrawColour(gMyTextdraw, 0x000000FF);
    return 1;
}
```

## 值得了解

:::tip

可在文本内容中使用[游戏文本颜色代码](../resources/gametextstyles)

:::

:::note

若文本绘图已显示，必须重新显示（[TextDrawShowForAll](TextDrawShowForAll)/[TextDrawShowForPlayer](TextDrawShowForPlayer)）才能使此函数修改生效

:::

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawBoxColour](TextDrawBoxColour): 设置文本绘图的方框颜色
- [TextDrawBackgroundColour](TextDrawBackgroundColour): 设置文本绘图的背景颜色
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
