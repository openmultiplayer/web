---
title: IsValidPlayerTextDraw
sidebar_label: IsValidPlayerTextDraw
description: 检测玩家文本绘图有效性
tags: ["player", "textdraw", "playertextdraw"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检测玩家文本绘图是否有效。

## 参数说明

| 参数              | 说明              |
| ----------------- | ----------------- |
| playerid          | 要检测的玩家 ID   |
| PlayerText:textid | 玩家的文本绘图 ID |

## 返回值

当玩家文本绘图有效时返回 **true**，否则返回 **false**

## 示例代码

```pawn
new PlayerText:welcomeText[MAX_PLAYERS]; // 玩家文本绘图存储数组

public OnPlayerConnect(playerid)
{
    welcomeText[playerid] = CreatePlayerTextDraw(playerid, 320.0, 240.0, "欢迎来到我的OPEN.MP服务器");

    if (IsValidPlayerTextDraw(playerid, welcomeText[playerid]))
    {
        // 玩家文本绘图有效
    }
    else
    {
        // 玩家文本绘图无效
    }
}
```

## 相关函数

- [TextDrawCreate](TextDrawCreate): 创建文本绘图
- [TextDrawDestroy](TextDrawDestroy): 销毁文本绘图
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
