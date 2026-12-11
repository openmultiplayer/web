---
title: GetPlayerNetworkStats
sidebar_label: GetPlayerNetworkStats
description: 获取玩家的网络统计信息并保存到字符串中
tags: ["player", "network monitoring"]
---

## 描述

获取玩家的网络统计信息并保存到字符串中

| 参数                   | 说明                                     |
| ---------------------- | ---------------------------------------- |
| playerid               | 需要获取网络统计数据的玩家 ID            |
| output[]               | 存储网络统计数据的字符串（通过引用传递） |
| size = sizeof (output) | 存储字符串的缓冲区长度                   |

## 返回值

此函数总是返回 **1**

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/mynetstats"))
    {
        new stats[400 + 1];
        GetPlayerNetworkStats(playerid, stats, sizeof(stats));
        ShowPlayerDialog(playerid, 0, DIALOG_STYLE_MSGBOX, "我的网络统计", stats, "确定", "");
    }
    return 1;
}
```

## 值得了解

:::note

当在[OnPlayerDisconnect](../callbacks/OnPlayerDisconnect)回调中使用时，若玩家正常退出可能返回不准确数据。通常在玩家被踢出或超时的情况下数据准确

:::

## 相关函数

- [GetNetworkStats](GetNetworkStats): 获取服务器网络统计数据并存入字符串
- [NetStats_GetConnectedTime](NetStats_GetConnectedTime): 获取玩家持续连接时间
- [NetStats_MessagesReceived](NetStats_MessagesReceived): 获取服务器从玩家接收的网络消息数量
- [NetStats_BytesReceived](NetStats_BytesReceived): 获取服务器从玩家接收的数据量（以字节为单位）
- [NetStats_MessagesSent](NetStats_MessagesSent): 获取服务器发送给玩家的网络消息数量
- [NetStats_BytesSent](NetStats_BytesSent): 获取服务器发送给玩家的数据量（以字节为单位）
- [NetStats_MessagesRecvPerSecond](NetStats_MessagesRecvPerSecond): 获取服务器每秒从玩家接收的消息数量
- [NetStats_PacketLossPercent](NetStats_PacketLossPercent): 获取玩家丢包率百分比
- [NetStats_ConnectionStatus](NetStats_ConnectionStatus): 获取玩家连接状态
- [NetStats_GetIpPort](NetStats_GetIpPort): 获取玩家 IP 地址与端口号
