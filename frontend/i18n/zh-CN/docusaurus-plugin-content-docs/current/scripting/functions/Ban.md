---
title: Ban
sidebar_label: Ban
description: 封禁当前在线的玩家。
tags: ["player", "administration"]
---

## 描述

封禁当前在线的玩家。被禁玩家将无法再次连接服务器。

封禁将基于 IP 地址，并保存在服务器根目录的 **bans.json** 文件中。

使用[BanEx](BanEx)可以指定封禁原因。

可通过 [RCON](../../server/RemoteConsole) 命令`banip`和`unbanip`管理 IP 封禁（见[SendRconCommand](SendRconCommand)）。

| 参数     | 说明            |
| -------- | --------------- |
| playerid | 要封禁的玩家 ID |

## 返回值

此函数不返回特定值。

## 值得了解

:::warning

在 Ban之前立即执行的操作（如使用[SendClientMessage](SendClientMessage)发送消息）将无法送达玩家。必须使用定时器延迟封禁操作。

:::

## 示例

```pawn
// 为了在连接关闭前显示消息（如封禁原因）
// 必须使用定时器延迟操作。延迟仅需数毫秒，
// 本示例使用1秒确保可靠性

forward DelayedBan(playerid);
public DelayedBan(playerid)
{
    Ban(playerid);
}

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/banme", true) == 0)
    {
        // 封禁执行此命令的玩家

        // 第一步：发送提示信息
        SendClientMessage(playerid, 0xFF0000FF, "你已被封禁!");

        // 通过定时器在1秒后执行封禁
        SetTimerEx("DelayedBan", 1000, false, "d", playerid);
        return 1;
    }
    return 0;
}
```

## 相关函数

- [BanEx](BanEx): 封禁玩家并指定原因
- [Kick](Kick): 踢出服务器
- [BlockIpAddress](BlockIpAddress): 阻止指定IP地址在指定时间内连接服务器
- [UnBlockIpAddress](UnBlockIpAddress): 解除先前被阻止的 IP 地址
