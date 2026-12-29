---
title: SetPlayerCameraPos
sidebar_label: SetPlayerCameraPos
description: Sets the camera to a specific position for a player.
tags: ["player", "camera", "position"]
---

## Description

Sets the camera to a specific position for a player.

| Name     | Description                              |
| -------- | ---------------------------------------- |
| playerid | ID of the player                         |
| Float:x  | The X coordinate to place the camera at. |
| Float:y  | The Y coordinate to place the camera at. |
| Float:z  | The Z coordinate to place the camera at. |

## Returns

**true** - The function executed successfully.

**false** - The function failed to execute. The player specified doesn't exist.

## Examples

```pawn
SetPlayerCameraPos(playerid, 652.23, 457.21, 10.84);
```

## Good to know

:::tip

- You may also have to use [SetPlayerCameraLookAt](SetPlayerCameraLookAt) with this function in order to work properly.
- Use [SetCameraBehindPlayer](SetCameraBehindPlayer) to reset the camera to behind the player.

:::

:::warning

Using the camera functions directly after [enabling spectator mode](TogglePlayerSpectating) doesn't work.

:::

## Related Functions

- [SetPlayerCameraLookAt](SetPlayerCameraLookAt): Set where a player's camera should face.
- [SetCameraBehindPlayer](SetCameraBehindPlayer): Set a player's camera behind them.
