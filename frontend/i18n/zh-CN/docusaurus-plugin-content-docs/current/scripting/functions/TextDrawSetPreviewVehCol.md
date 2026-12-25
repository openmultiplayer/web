---
title: TextDrawSetPreviewVehCol
sidebar_label: TextDrawSetPreviewVehCol
description: 若在3D预览文本绘图中使用载具模型，此函数用于设置该载具的两个颜色值。
tags: ["textdraw"]
---

## 描述

若在 3D 预览文本绘图中使用载具模型，此函数用于设置该载具的两个颜色值。

| 参数        | 说明                                         |
| ----------- | -------------------------------------------- |
| Text:textid | 已设置为显示 3D 载具模型预览的文本绘图 ID    |
| colour1     | 载具[主颜色 ID](../resources/vehiclecolorid) |
| colour2     | 载具[副颜色 ID](../resources/vehiclecolorid) |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(320.0, 240.0, "_");
    TextDrawFont(gMyTextdraw, TEXT_DRAW_FONT_MODEL_PREVIEW);
    TextDrawUseBox(gMyTextdraw, true);
    TextDrawBoxColor(gMyTextdraw, 0x000000FF);
    TextDrawTextSize(gMyTextdraw, 40.0, 40.0);
    TextDrawSetPreviewModel(gMyTextdraw, 411); // 显示模型 411（Infernus）
    TextDrawSetPreviewVehCol(gMyTextdraw, 6, 6); // 将该 Infernus 的颜色设为 6 号（黄色）

    // 仍需使用TextDrawShowForAll/TextDrawShowForPlayer使文本绘图可见
    return 1;
}
```

## 值得了解

:::warning

文本绘图必须使用字体类型`TEXT_DRAW_FONT_MODEL_PREVIEW`，否则此函数将无效。

:::

## 相关函数

- [TextDrawSetPreviewModel](TextDrawSetPreviewModel): 设置文本绘图 3D 预览的模型
- [TextDrawSetPreviewRot](TextDrawSetPreviewRot): 设置 3D 模型预览文本绘图的旋转与缩放
- [TextDrawFont](TextDrawFont): 设置文本绘图的字体

## 相关回调

- [OnPlayerClickTextDraw](../callbacks/OnPlayerClickTextDraw): 当玩家点击文本绘图时触发
