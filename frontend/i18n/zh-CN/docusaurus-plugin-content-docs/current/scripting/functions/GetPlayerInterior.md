---
title: GetPlayerInterior
sidebar_label: GetPlayerInterior
description: 获取玩家当前所在的室内场景
tags: ["player"]
---

## 描述

获取玩家当前所在的室内编号。已知室内编号及对应坐标位置可参考[室内ID](../resources/interiorids)

| 参数名   | 说明                      |
| -------- | ------------------------- |
| playerid | 需要获取室内场景的玩家 ID |

## 返回值

玩家当前所在的室内场景（整数类型）

## 示例代码

```pawn
public OnPlayerCommandText(playerid, text[])
{
    if (strcmp(cmdtext, "/int", true) == 0)
    {
        new string[64];
        format(string, sizeof(string), "你当前所在的室内场景是 %i", GetPlayerInterior(playerid));
        SendClientMessage(playerid, 0xFF8000FF, string);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

NPC 玩家将始终返回室内场景 0

:::

## 相关函数

- [SetPlayerInterior](SetPlayerInterior): 设置玩家的室内场景
- [GetPlayerVirtualWorld](GetPlayerVirtualWorld): 获取玩家当前所在的虚拟世界
