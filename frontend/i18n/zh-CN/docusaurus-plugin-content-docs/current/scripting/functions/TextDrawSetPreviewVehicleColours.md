---
title: TextDrawSetPreviewVehicleColours
sidebar_label: TextDrawSetPreviewVehicleColours
description: 当3D预览文本绘图使用载具模型时，设置该载具的两个颜色值。
tags: ["textdraw"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

当 3D 预览文本绘图使用载具模型时，设置该载具的两个颜色值。

| 参数          | 说明                                        |
| ----------- | ----------------------------------------- |
| Text:textid | 已设置为显示 3D 载具模型预览的文本绘图 ID                  |
| colour1     | 要设置的[主颜色 ID](../resources/vehiclecolorid) |
| colour2     | 要设置的[副颜色 ID](../resources/vehiclecolorid) |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(320.0, 240.0, "_");
    TextDrawFont(gMyTextdraw, TEXT_DRAW_FONT_MODEL_PREVIEW);
    TextDrawUseBox(gMyTextdraw, true);
    TextDrawBoxColor(gMyTextdraw, 0x000000FF);
    TextDrawTextSize(gMyTextdraw, 40.0, 40.0);
    TextDrawSetPreviewModel(gMyTextdraw, 411); // 显示411号模型（Infernus）
    TextDrawSetPreviewVehicleColours(gMyTextdraw, 6, 6); // 将Infernus的主副颜色设为6号（黄色）

    // 仍需使用TextDrawShowForAll/TextDrawShowForPlayer使文本绘图可见
    return 1;
}
```

## 值得了解

:::warning

文本绘图必须使用`TEXT_DRAW_FONT_MODEL_PREVIEW`字体类型，此函数才能生效。

:::

## 相关函数

- [TextDrawSetPreviewModel](TextDrawSetPreviewModel): 设置文本绘图 3D 预览的模型
- [TextDrawSetPreviewRot](TextDrawSetPreviewRot): 设置 3D 模型预览文本绘图的旋转与缩放
- [TextDrawFont](TextDrawFont): 设置文本绘图的字体

## 相关回调

- [OnPlayerClickTextDraw](../callbacks/OnPlayerClickTextDraw): 当玩家点击文本绘图时触发
