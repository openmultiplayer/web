---
title: SendClientMessageToAllf
sidebar_label: SendClientMessageToAllf
description: 向所有玩家发送格式化聊天消息（已弃用）。
tags: ["player", "chat"]
---

<VersionWarn version='open.mp beta build 6' />

:::warning

此函数已被弃用

[SendClientMessageToAll](SendClientMessageToAll) 现已内置格式化功能！

:::

## 描述

向所有玩家发送格式化聊天消息（此函数已弃用，请使用 SendClientMessageToAll 替代）。此函数等同于对每个玩家调用 [SendClientMessage](SendClientMessage)。

| 参数               | 说明                      |
| ---------------- | ----------------------- |
| color            | 消息颜色（0xRRGGBBAA 十六进制格式） |
| const format[]   | 格式化消息内容（**最多 144 个字符**） |
| OPEN_MP_TAGS:... | 可变参数列表（支持任意类型参数）        |

## 返回值

此函数始终返回 **true (1)**。

## 示例

```pawn
#define HELLO_WORLD "Hello World"

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/helloworld", true) == 0)
    {
        // 向所有玩家发送消息
        SendClientMessageToAllf(-1, "%s!", HELLO_WORLD);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

避免在消息中直接使用未格式化的格式说明符（如%），否则会导致服务器崩溃

:::

## 相关函数

- [SendClientMessage](SendClientMessage): 向指定玩家发送消息
- [SendPlayerMessageToAll](SendPlayerMessageToAll): 模拟玩家发送全服消息
