---
title: floatstr
sidebar_label: floatstr
description: Converts a string to a float.
tags: ["string", "floating-point"]
---

## คำอธิบาย

Converts a string to a float.

| Name           | Description                         |
| -------------- | ----------------------------------- |
| const string[] | The string to convert into a float. |

## ส่งคืน

The requested float value.

## ตัวอย่าง

```pawn
new before[4] = "6.9"; // A STRING holding a FLOAT.
SetPlayerPos(playerid, 0, 0, floatstr(before));
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [floatround](floatround): Convert a float to an integer (rounding).
- [float](float): Convert an integer to a float.
