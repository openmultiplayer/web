---
title: TextDrawGetPreviewVehicleColours
sidebar_label: TextDrawGetPreviewVehicleColours
description: 获取3D预览文本绘图的载具配色方案
tags: ["textdraw"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取 3D 预览文本绘图所使用的载具颜色参数

| 参数        | 说明                                 |
| ----------- | ------------------------------------ |
| Text:textid | 需要获取配色的 3D 预览文本绘图 ID    |
| &colour1    | 用于存储载具主色的变量（按引用传递） |
| &colour2    | 用于存储载具次色的变量（按引用传递） |

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(320.0, 240.0, "_");
    TextDrawFont(gMyTextdraw, TEXT_DRAW_FONT_MODEL_PREVIEW);
    TextDrawUseBox(gMyTextdraw, true);
    TextDrawBoxColour(gMyTextdraw, 0x000000FF);
    TextDrawTextSize(gMyTextdraw, 40.0, 40.0);
    TextDrawSetPreviewModel(gMyTextdraw, 411);
    TextDrawSetPreviewVehicleColours(gMyTextdraw, 6, 8);

    new colour1, colour2;
    TextDrawGetPreviewVehicleColours(gMyTextdraw, colour1, colour2);
    // colour1 = 6（载具主色）
    // colour2 = 8（载具次色）
    return 1;
}
```

## 相关函数

- [TextDrawSetPreviewModel](TextDrawSetPreviewModel): 设置文本绘图 3D 预览的模型
- [TextDrawSetPreviewRot](TextDrawSetPreviewRot): 设置 3D 模型预览文本绘图的旋转与缩放
- [TextDrawFont](TextDrawFont): 设置文本绘图的字体

## 相关回调

- [OnPlayerClickTextDraw](../callbacks/OnPlayerClickTextDraw): 当玩家点击文本绘图时触发
