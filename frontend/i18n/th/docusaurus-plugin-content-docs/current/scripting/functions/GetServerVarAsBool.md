---
title: GetServerVarAsBool
sidebar_label: GetServerVarAsBool
description: Get the boolean value of a server variable.
tags: ["server", "console variable"]
---

:::warning

This function, as of 0.3.7 R2, is deprecated. Please see GetConsoleVarAsBool

:::

## คำอธิบาย

Get the boolean value of a server variable.

| Name            | Description                                           |
| --------------- | ----------------------------------------------------- |
| const varname[] | The name of the boolean variable to get the value of. |

## ส่งคืน

The value of the specified server variable. 0 if the specified server variable is not a boolean or doesn't exist.

## ตัวอย่าง

```pawn
public OnGameModeInit()
{
    new queryEnabled = GetServerVarAsBool("query");
    if (!queryEnabled)
    {
        print("WARNING: Querying is disabled. The server will appear offline in the server browser.");
    }
    return 1;
}
```

## ควรรู้

:::tip

Type 'varlist' in the server console to display a list of available server variables and their types.

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [GetServerVarAsString](GetServerVarAsString): Retrieve a server variable as a string.
- [GetServerVarAsInt](GetServerVarAsInt): Retrieve a server variable as an integer.
