---
title: SetGameModeText
sidebar_label: SetGameModeText
description: Set the name of the game mode, which appears in the server browser.
tags: ["gamemode", "server"]
---

## คำอธิบาย

Set the name of the game mode, which appears in the server browser.

| Name           | Description                   |
| -------------- | ----------------------------- |
| const string[] | The gamemode name to display. |

## ส่งคืน

This function does not return any specific values.

## ตัวอย่าง

```pawn
public OnGameModeInit()
{
    SetGameModeText("Team Deathmatch");
    return 1;
}
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน
