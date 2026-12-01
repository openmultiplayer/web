---
title: HideGameTextForAll
sidebar_label: HideGameTextForAll
description: 隐藏所有玩家的指定样式游戏文本。
tags: ["player", "gametext"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

停止为所有玩家显示指定样式的游戏文本。

| 参数名 | 说明                                                    |
| ------ | ------------------------------------------------------- |
| style  | 要隐藏的[游戏文本样式](../resources/gametextstyles)编号 |

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/hidegametext3", true))
    {
        if (!IsPlayerAdmin(playerid))
        {
            return 1;
        }

        HideGameTextForAll(3);
        return 1;
    }
    return 0;
}
```

## 相关函数

- [HideGameTextForPlayer](HideGameTextForPlayer): 停止为玩家显示游戏文本样式
- [GameTextForPlayer](GameTextForPlayer): 向玩家显示游戏文本
- [GameTextForAll](GameTextForAll): 向所有玩家显示游戏文本
- [TextDrawHideForAll](TextDrawHideForAll): 对所有玩家隐藏文本绘图
