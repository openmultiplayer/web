---
title: OnClientMessage
sidebar_label: OnClientMessage
description: 当NPC接收到客户端消息时触发此回调
tags: ["npc", "chat"]
---

<DeprecatedNPC name='callback' />

## 描述

当 NPC 检测到客户端消息时触发此回调。以下情况均会触发：

- 使用[SendClientMessageToAll](../functions/SendClientMessageToAll)函数时
- 向 NPC 发送[SendClientMessage](../functions/SendClientMessage)函数时

此回调不会在任何人于聊天中发言时触发；如需处理玩家文本的版本，请参阅[NPC:OnPlayerText](OnPlayerText)。

| 参数   | 说明               |
| ------ | ------------------ |
| color  | 客户端消息的颜色值 |
| text[] | 实际消息内容       |

## 返回值

此回调不处理返回值。

## 示例

```pawn
public OnClientMessage(color, text[])
{
    if (strfind(text, "银行余额: $0") != -1)
    {
        SendClientMessage(playerid, -1, "我是个穷光蛋 :(");
    }
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerText](OnPlayerText)：当聊天中任何人发言时触发，包括任意玩家、其他 NPC 或该 NPC 本身
