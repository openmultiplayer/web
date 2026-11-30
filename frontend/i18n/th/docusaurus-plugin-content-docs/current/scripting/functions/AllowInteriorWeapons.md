---
title: AllowInteriorWeapons
sidebar_label: AllowInteriorWeapons
description: Toggle whether the usage of weapons in interiors is allowed or not.
tags: ["weapon", "interior"]
---

## คำอธิบาย

Toggle whether the usage of weapons in interiors is allowed or not.

| Name  | Description                                                                                       |
| ----- | ------------------------------------------------------------------------------------------------- |
| allow | **1** to enable weapons in interiors (enabled by default), **0** to disable weapons in interiors. |

## ส่งคืน

This function does not return any specific values.

## ตัวอย่าง

```pawn
public OnGameModeInit()
{
    // This will allow weapons inside interiors.
    AllowInteriorWeapons(1);
    return 1;
}
```

## ควรรู้

:::warning

This function does not work in the current SA:MP version!

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [SetPlayerInterior](SetPlayerInterior): Set a player's interior.
- [GetPlayerInterior](GetPlayerInterior): Get the current interior of a player.
- [OnPlayerInteriorChange](../callbacks/OnPlayerInteriorChange): Called when a player changes interior.
