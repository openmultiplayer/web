---
title: GetServerVarAsString
sidebar_label: GetServerVarAsString
description: Get the string value of a server variable.
tags: ["server", "console variable"]
---

:::warning

This function, as of 0.3.7 R2, is deprecated. Please see GetConsoleVarAsString

:::

## คำอธิบาย

Get the string value of a server variable.

| Name                  | Description                                                  |
| --------------------- | ------------------------------------------------------------ |
| const varname[]       | The name of the string variable to get the value of.         |
| buffer[]              | An array into which to store the value, passed by reference. |
| len = sizeof (buffer) | The length of the string that should be stored.              |

## ส่งคืน

The length of the returned string. 0 if the specified server variable is not a string or doesn't exist.

## ตัวอย่าง

```pawn
public OnGameModeInit()
{
    new hostname[64];
    GetServerVarAsString("hostname", hostname, sizeof(hostname));
    printf("Hostname: %s", hostname);
}
```

## ควรรู้

:::warning

When _filterscripts_ or _plugins_ are specified as the `varname`, this function only returns the name of the first specified filterscript or plugin. This is a bug.

:::

:::tip

Type 'varlist' in the server console to display a list of available server variables and their types.

:::

:::warning

Using this function on anything other than a **string** (int, bool or float) or a **nonexistent** server variable, will **crash** your server! This is a bug. (Fixed in open.mp)

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [GetServerVarAsInt](GetServerVarAsInt): Retrieve a server variable as an integer.
- [GetServerVarAsBool](GetServerVarAsBool): Retrieve a server variable as a boolean.
