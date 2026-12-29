---
title: SetCameraBehindPlayer
sidebar_label: SetCameraBehindPlayer
description: Restore the camera to a place behind the player, after using a function like SetPlayerCameraPos.
tags: ["player", "camera"]
---

## คำอธิบาย

Restore the camera to a place behind the player, after using a function like [SetPlayerCameraPos](SetPlayerCameraPos).

| Name     | Description                                    |
| -------- | ---------------------------------------------- |
| playerid | The player you want to restore the camera for. |

## ส่งคืน

**1**: The function was executed successfully.

**0**: The function failed to execute. This means the player specified does not exist.

## ตัวอย่าง

```pawn
SetCameraBehindPlayer(playerid);
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [SetPlayerCameraPos](SetPlayerCameraPos): Set a player's camera position.
- [SetPlayerCameraLookAt](SetPlayerCameraLookAt): Set where a player's camera should face.
