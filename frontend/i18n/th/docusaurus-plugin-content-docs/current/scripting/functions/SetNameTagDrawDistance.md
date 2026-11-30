---
title: SetNameTagDrawDistance
sidebar_label: SetNameTagDrawDistance
description: Set the maximum distance to display the names of players.
tags: ["player", "nametag"]
---

## คำอธิบาย

Set the maximum distance to display the names of players.

| Name           | Description          |
| -------------- | -------------------- |
| Float:distance | The distance to set. |

## ส่งคืน

This function does not return any specific values.

## ตัวอย่าง

```pawn
SetNameTagDrawDistance(20.0);
```

## ควรรู้

:::note

Default distance is 70 SA units

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- LimitGlobalChatRadius: Limit the distance between players needed to see their chat.
- ShowNameTags: Set nametags on or off.
- ShowPlayerNameTagForPlayer: Show or hide a nametag for a certain player.
