---
title: SelectTextDraw
sidebar_label: SelectTextDraw
description: 显示光标并允许玩家选择文本绘图
tags: ["textdraw"]
---

## 描述

显示光标并允许玩家选择文本绘图

| 参数        | 说明                                      |
| ----------- | ----------------------------------------- |
| playerid    | 可进行文本绘图选择的玩家 ID               |
| hoverColour | 鼠标悬停时文本绘图的高亮颜色（RGBA 格式） |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/tdselect", true))
    {
        SelectTextDraw(playerid, 0x00FF00FF); // 悬停时显示绿色高亮
        SendClientMessage(playerid, 0xFFFFFFFF, "服务器：请选择一个文本绘图！");
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

- 必须先使用 [TextDrawSetSelectable](TextDrawSetSelectable) 或 [PlayerTextDrawSetSelectable](PlayerTextDrawSetSelectable)，文本绘图才能被选择。
- 悬停时高亮显示的是文本内容而非方框（如果显示了方框）。

:::

## 相关函数

- [CancelSelectTextDraw](CancelSelectTextDraw): 取消用鼠标选择文本绘图
- [TextDrawSetSelectable](TextDrawSetSelectable): 设置文本绘图是否可被选择
- [PlayerTextDrawSetSelectable](PlayerTextDrawSetSelectable): 切换玩家文本绘图是否可被选择

## 相关回调

- [OnPlayerClickTextDraw](../callbacks/OnPlayerClickTextDraw): 当玩家点击文本绘图时触发
- [OnPlayerClickPlayerTextDraw](../callbacks/OnPlayerClickPlayerTextDraw): 当玩家点击玩家文本绘图时触发
