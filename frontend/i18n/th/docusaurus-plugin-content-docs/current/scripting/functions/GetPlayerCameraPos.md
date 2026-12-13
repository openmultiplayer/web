---
title: GetPlayerCameraPos
sidebar_label: GetPlayerCameraPos
description: Get the position of the player's camera.
tags: ["player", "camera"]
---

## คำอธิบาย

Get the position of the player's camera.

| Name     | Description                                                         |
| -------- | ------------------------------------------------------------------- |
| playerid | The ID of the player to get the camera position of.                 |
| &Float:x | A float variable to store the X coordinate in, passed by reference. |
| &Float:y | A float variable to store the Y coordinate in, passed by reference. |
| &Float:z | A float variable to store the Z coordinate in, passed by reference. |

## ส่งคืน

**true** on success.

**false** on failure (i.e. player not connected).

The position is stored in the specified variables.

## ตัวอย่าง

```pawn
public OnPlayerDisconnect(playerid, reason)
{
    new Float:x, Float:y, Float:z;
    GetPlayerCameraPos(playerid, x, y, z);

    printf("The player left when they had their camera at %f,%f,%f.", x, y, z);
    // You could write this to a userfile.

    return 1;
}
```

## ควรรู้

:::warning

Player's camera positions are only updated once a second, **unless aiming**. It is recommended to set a 1 second timer if you wish to take action that relies on a player's camera position.

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [SetPlayerCameraPos](SetPlayerCameraPos): Set a player's camera position.
- [GetPlayerCameraZoom](GetPlayerCameraZoom): Get the zoom level of a player's camera.
- [GetPlayerCameraAspectRatio](GetPlayerCameraAspectRatio): Get the aspect ratio of a player's camera.
- [GetPlayerCameraMode](GetPlayerCameraMode): Get a player's camera mode.
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): Get the player's camera front vector
