---
title: GetPlayerKeys
sidebar_label: GetPlayerKeys
description: 检测玩家当前按下的按键状态
tags: ["player"]
---

## 描述

检测玩家当前按下的按键状态

| 参数       | 说明                                                                                                                                                      |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| playerid   | 需要检测的玩家 ID                                                                                                                                         |
| &KEY:keys  | 存储按键[位掩码](<https://en.wikipedia.org/wiki/Mask_(computing)>)的变量（通过引用传递），用于检测特定功能键状态，详见[按键](../resources/keys) |
| &updown    | 存储上下方向键状态（KEY_UP/KEY_DOWN）                                                                                                                     |
| &leftright | 存储左右方向键状态（KEY_LEFT/KEY_RIGHT）                                                                                                                  |

## 返回值

按键状态数据将存储在指定的变量中

## 示例代码

下面的示例演示如何使用 [OnPlayerUpdate](../callbacks/OnPlayerUpdate) 定期检查上下左右方向键的值：

```pawn
public OnPlayerUpdate(playerid)
{
    new
        KEY:keys, updown, leftright;

    GetPlayerKeys(playerid, keys, updown, leftright);

    if (updown == KEY_UP)
    {
        SendClientMessage(playerid, -1, "上方向键按下");
    }
    else if (updown == KEY_DOWN)
    {
        SendClientMessage(playerid, -1, "下方向键按下");
    }

    if (leftright == KEY_LEFT)
    {
        SendClientMessage(playerid, -1, "左方向键按下");
    }
    else if (leftright == KEY_RIGHT)
    {
        SendClientMessage(playerid, -1, "右方向键按下");
    }
    return 1;
}
```

## 值得了解

:::warning

1. 仅能检测按键的功能，而非实际按键。例如无法检测玩家是否按下**空格键**，但可以检测是否按下 **SPRINT** 功能（该功能可绑定到任意按键，默认绑定为空格）。
2. 自 0.3.7 版本起，载具中的 A/D 键无法检测，但可通过 keys 参数检测 W/S 键

:::

## 相关回调

- [OnPlayerKeyStateChange](../callbacks/OnPlayerKeyStateChange): 当玩家操作任何受支持的按键状态发生改变（按下/释放）时触发此回调。

## 相关资源

- [按键](../resources/keys)
