---
title: IsPlayerAdmin
sidebar_label: IsPlayerAdmin
description: Check if a player is logged in as an RCON admin.
tags: ["player", "rcon", "administration"]
---

## คำอธิบาย

Check if a player is logged in as an RCON admin.

| Name     | Description                    |
| -------- | ------------------------------ |
| playerid | The ID of the player to check. |

## ส่งคืน

**1**: Player is an RCON admin.

**0**: Player is NOT an RCON admin.

## ตัวอย่าง

```pawn
public OnPlayerSpawn(playerid)
{
    if (IsPlayerAdmin(playerid))
    {
        SendClientMessageToAll(0xDEEE20FF, "An admin spawned.");
    }
    return 1;
}
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [SendRconCommand](SendRconCommand): Sends an RCON command via the script.

## Related Callbacks

- [OnRconLoginAttempt](../callbacks/OnRconLoginAttempt): Called when an attempt to login to RCON is made.
