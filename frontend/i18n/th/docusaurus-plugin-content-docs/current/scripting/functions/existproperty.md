---
title: existproperty
sidebar_label: existproperty
description: Check if a property exists.
tags: ["core", "property"]
---

## คำอธิบาย

Check if a property exists.

| Name         | Description                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------- |
| id           | The [virtual machine](https://en.wikipedia.org/wiki/Virtual_machine) to use, you should keep this zero. |
| const name[] | The property's name, you should keep this "".                                                           |
| value        | The property's unique ID. Use the hash-function to calculate it from a string.                          |

## ส่งคืน

**true** if the property exists and **false** otherwise.

## ตัวอย่าง

```pawn
if (existproperty(0, "", 123984334))
{
    //the property exists, do something
}
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [setproperty](setproperty): Set a property.
- [getproperty](getproperty): Get the value of a property.
- [deleteproperty](deleteproperty): Delete a property.
