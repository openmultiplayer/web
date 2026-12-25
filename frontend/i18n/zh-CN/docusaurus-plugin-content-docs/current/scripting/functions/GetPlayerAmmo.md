---
title: GetPlayerAmmo
sidebar_label: GetPlayerAmmo
description: 获取玩家当前武器的弹药量
tags: ["player"]
---

## 描述

获取玩家当前武器的弹药量。

| 参数     | 说明                    |
| -------- | ----------------------- |
| playerid | 需要获取弹药量的玩家 ID |

## 返回值

玩家当前武器的弹药数量。

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/myammo", true))
    {
        new
            ammo = GetPlayerAmmo(playerid),
            string[32];

        format(string, sizeof(string), "你的弹药量: %i", ammo);
        SendClientMessage(playerid, -1, string);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

弹药量使用 16 位存储，超过 32767 时返回值会出现错误。

:::

## 相关函数

- [SetPlayerAmmo](SetPlayerAmmo): 设置指定玩家武器的弹药量
- [GetPlayerWeaponData](GetPlayerWeaponData): 获取玩家指定槽位的武器及弹药数据（例如 SMG 槽位）
