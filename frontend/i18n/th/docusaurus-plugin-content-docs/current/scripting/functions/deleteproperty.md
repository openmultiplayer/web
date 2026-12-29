---
title: deleteproperty
sidebar_label: deleteproperty
description: Delete an earlier set property (setproperty).
tags: ["core", "property"]
---

## คำอธิบาย

Delete an earlier set property (setproperty).

| Name         | Description                                                                                                |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| id           | The [virtual machine](https://en.wikipedia.org/wiki/Virtual_machine) to use. You should keep this as zero. |
| const name[] | The property's name, you should keep this blank ("").                                                      |
| value        | The property's unique ID. Use the hash-function to calculate it from a string.                             |

## ส่งคืน

The value of the property. If the property does not exist, the function returns 0.

## ตัวอย่าง

```pawn
deleteproperty(0, "", 123984334);
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [setproperty](setproperty): Set a property.
- [getproperty](getproperty): Get the value of a property.
- [existproperty](existproperty): Check if a property exists.
