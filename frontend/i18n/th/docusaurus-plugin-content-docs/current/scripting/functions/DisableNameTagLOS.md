---
title: DisableNameTagLOS
sidebar_label: DisableNameTagLOS
description: Disables the nametag Line-Of-Sight checking so that players can see nametags through objects.
tags: ["player", "nametag"]
---

## คำอธิบาย

Disables the nametag Line-Of-Sight checking so that players can see nametags through objects.

| Name | Description |
| ---- | ----------- |

## ส่งคืน

This function does not return any specific values.

## ตัวอย่าง

```pawn
public OnGameModeInit()
{
    DisableNameTagLOS();
    return 1;
}
```

## ควรรู้

:::warning

This can not be reversed until the server restarts.

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [ShowNameTags](ShowNameTags): Set nametags on or off.
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): Show or hide a nametag for a certain player.
