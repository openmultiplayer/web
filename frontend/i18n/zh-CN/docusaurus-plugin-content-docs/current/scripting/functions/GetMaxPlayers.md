---
title: GetMaxPlayers
sidebar_label: GetMaxPlayers
description: 返回服务器配置中设置的最大玩家数量（由config.json决定）。
tags: ["player"]
---

## 描述

返回服务器配置(config.json)中由服务器变量 `max_players` 决定、可加入服务器的最大玩家数量。

## 示例代码

```pawn
new string[128];
format(string, sizeof(string), "本服务器最大玩家数量: %i 人！", GetMaxPlayers());
SendClientMessage(playerid, 0xFFFFFFFF, string);  // 向玩家发送服务器最大人数信息
```

## 值得了解

:::warning

此函数不能替代 `MAX_PLAYERS` 宏定义，也不能用于编译时（例如定义数组大小）。应始终将 `MAX_PLAYERS` 重新定义为 `max_players` 变量的值或更大的值。

:::

## 相关函数

- [GetPlayerPoolSize](GetPlayerPoolSize): 获取当前连接服务器的最大玩家 ID
- [IsPlayerConnected](IsPlayerConnected): 检测玩家是否已连接服务器
