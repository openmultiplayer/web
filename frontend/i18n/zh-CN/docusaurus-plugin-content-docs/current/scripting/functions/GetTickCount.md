---
title: GetTickCount
sidebar_label: GetTickCount
description: 返回一个每毫秒递增的数值。
tags: ["time"]
---

## 描述

返回一个每毫秒递增的数值，应当用于比较两个时间点。

## 示例

限制玩家每 10 秒（10000 毫秒）只能使用一次指令：

```pawn
static gLastCommandUse[MAX_PLAYERS];

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/limited") == 0)
    {
        if (GetTickCount() - gLastCommandUse[playerid] >= 10000)
        {
            // 时间间隔足够
            SendClientMessage(playerid, COLOUR_ERROR, "指令已执行！");
            gLastCommandUse[playerid] = GetTickCount();
        }
        else
        {
            SendClientMessage(playerid, COLOUR_ERROR, "请等待冷却");
        }
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

`GetTickCount` 的有效差值上限略低于 25 天（2147483647 毫秒）。只要事件间隔在此范围内，此函数能完美工作，但需注意整数溢出的情况：

```pawn
new start = GetTickCount();
// 长时间代码
new end = GetTickCount();
if (start + 2000 > end)
{
    // 代码执行时间小于两秒
}
```

当`start`接近最大值时，计算可能产生溢出导致错误判断。建议改用以下安全方式：

```pawn
new start = GetTickCount();
// 长时间代码
new end = GetTickCount();
if (end - start < 2000)
{
    // 代码执行时间小于两秒
}
```

只需重新排列比较式，使 `start` 和 `end` 位于同一侧，即可彻底解决该问题。两种写法在数学上完全等价，但在模运算中后者才是更正确的写法。

:::

## 相关函数

- [tickcount](tickcount): 获取服务器的实际运行时间
