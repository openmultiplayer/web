---
title: SendCommand
sidebar_label: SendCommand
description: 强制 NPC 输入指定命令，从而产生该命令应有的效果。
tags: ["npc", "chat"]
---

:::warning

此函数已弃用。

请参阅 `PC_EmulateCommand` 在 [Pawn.CMD](https://github.com/katursis/Pawn.CMD) 中的用法，或其他命令处理器所提供的类似方法

:::

## 描述

此函数会强制 NPC 输入指定的命令，从而产生该命令应有的效果。

| 参数          | 说明                 |
| ------------- | -------------------- |
| commandtext[] | NPC 要执行的命令文本 |

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnPlayerText(playerid, text[])
{
    if (strfind(text, "stupid bot") != -1)
    {
        new string[80], name[MAX_PLAYER_NAME];
        GetPlayerName(playerid, name, sizeof(name));
        SendCommand("/kill"); // 发送/kill命令
        format(string, sizeof(string), "嘿 %s！你太刻薄了，这让我很伤心！", name);
        SendChat(string);
    }
    return 1;
}
```

## 相关函数

- [SendChat](SendChat): 以 NPC 身份发送聊天消息
