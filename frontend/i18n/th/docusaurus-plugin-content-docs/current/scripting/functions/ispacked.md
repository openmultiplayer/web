---
title: ispacked
sidebar_label: ispacked
description: Checks if the given string is packed.
tags: ["string"]
---

## คำอธิบาย

Checks if the given string is packed.

| Name           | Description          |
| -------------- | -------------------- |
| const string[] | The string to check. |

## ส่งคืน

**1** if the string is packed, **0** if it's unpacked.

## ตัวอย่าง

```pawn
// Create a packed string
new string[24 char];

if (ispacked(string))
{
   print("The string is packed.");
}
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน
