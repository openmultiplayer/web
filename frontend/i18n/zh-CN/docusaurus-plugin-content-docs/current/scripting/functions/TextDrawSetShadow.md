---
title: TextDrawSetShadow
sidebar_label: TextDrawSetShadow
description: 设置文本绘图中文本阴影的大小。
tags: ["textdraw"]
---

## 描述

设置文本绘图中文本阴影的大小。

| 参数        | 说明                                                            |
| ----------- | --------------------------------------------------------------- |
| Text:textid | 要设置阴影大小的文本绘图 ID                                     |
| shadowSize  | 阴影的大小。通常 **1** 表示标准阴影尺寸，**0** 表示完全禁用阴影 |

## 返回值

**true** - 函数执行成功。

**false** - 函数执行失败。文本绘图不存在。

## 示例

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(100.0, 33.0, "示例文本绘图");
    TextDrawSetShadow(gMyTextdraw, 1);
    return 1;
}
```

## 值得了解

:::note

如果阴影尺寸设置过大超出区域范围，可能会被文本框区域截断。

:::

:::tip

若要修改已显示文本绘图的阴影参数，无需重新创建。只需在修改后使用[TextDrawShowForPlayer](TextDrawShowForPlayer)/[TextDrawShowForAll](TextDrawShowForAll)即可实时更新显示效果。

:::

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
- [TextDrawGetShadow](TextDrawGetShadow): 获取文本绘图文字的阴影尺寸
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
