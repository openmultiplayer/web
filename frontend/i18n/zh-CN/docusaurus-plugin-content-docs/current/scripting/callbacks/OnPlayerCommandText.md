---
title: OnPlayerCommandText
sidebar_label: OnPlayerCommandText
description: 当玩家在聊天窗口输入命令时触发此回调
tags: ["player"]
---

## 描述

当玩家在客户端聊天窗口输入命令时触发此回调。命令需以斜杠`/`开头，例如`/help`。

| 参数      | 说明                             |
| --------- | -------------------------------- |
| playerid  | 输入命令的玩家ID                 |
| cmdtext[] | 输入的命令内容（包含开头的斜杠） |

## 返回值

**1** - 命令已被处理。

**0** - 命令未被处理。如果在滤镜脚本和游戏模式中都找不到该命令，玩家将收到 `SERVER: Unknown command.` 消息。

此回调在滤镜脚本中总是优先触发，因此在滤镜脚本中返回 1 会阻止其他脚本继续处理该命令。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/help", true))
    {
        SendClientMessage(playerid, -1, "服务器：这是 /help 命令！");
        return 1;
        // 返回1表示命令已被处理
        // 其他脚本将不会触发OnPlayerCommandText
    }
    return 0;
    // 返回0表示命令未被当前脚本处理
    // 其他脚本将继续触发 OnPlayerCommandText，直到某个脚本返回 1
    // 若所有脚本均未处理，玩家将看到'SERVER: Unknown Command'提示
}
```

## 值得了解

<NoteNPCCallbacksZH_CN />

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerText](OnPlayerText)：当玩家发送聊天消息时触发
- [OnRconCommand](OnRconCommand)：当通过服务器控制台、远程RCON或游戏内/rcon命令执行时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [SendRconCommand](../functions/SendRconCommand)：通过脚本发送RCON命令
