---
title: GetMaxPlayers
sidebar_label: GetMaxPlayers
description: Returns the maximum number of players that can join the server, as set by the server variable 'max_players'.
tags: ["player"]
---

## คำอธิบาย

Returns the maximum number of players that can join the server, as set by the server variable 'max_players' in config.json.

| Name | Description |
| ---- | ----------- |

## ตัวอย่าง

```pawn
new str[128];
format(str, sizeof(str), "There are %i slots on this server!", GetMaxPlayers());
SendClientMessage(playerid, 0xFFFFFFFF, s);
```

## ควรรู้

:::warning

This function can not be used in place of `MAX_PLAYERS`. It can not be used at compile time (e.g. for array sizes). `MAX_PLAYERS` should always be re-defined to what the 'max_players' var will be, or higher. See `MAX_PLAYERS` for more info.

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [GetPlayerPoolSize](GetPlayerPoolSize): Gets the highest playerid connected to the server.
- [IsPlayerConnected](IsPlayerConnected): Check if a player is connected to the server.
