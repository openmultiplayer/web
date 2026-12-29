---
title: DeleteSVar
sidebar_label: DeleteSVar
description: Deletes a previously set server variable.
tags: ["server variable", "svar"]
---

## คำอธิบาย

Deletes a previously set server variable.

| Name      | Description                                |
| --------- | ------------------------------------------ |
| varname[] | The name of the server variable to delete. |

## ส่งคืน

**1**: The function executed successfully.

**0**: The function failed to execute. There is no variable set with the given name.

## ตัวอย่าง

```pawn
SetSVarInt("SomeVarName", 69);

// Later on, when the variable is no longer needed...

DeleteSVar("SomeVarName");
```

## ควรรู้

:::note

Once a variable is deleted, attempts to retrieve the value will return **0** (for integers and floats and **NULL** for strings.

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [SetSVarInt](SetSVarInt): Set an integer for a server variable.
- [GetSVarInt](GetSVarInt): Get the previously set integer from a server variable.
- [SetSVarString](SetSVarString): Set a string for a server variable.
- [GetSVarString](GetSVarString): Get the previously set string from a server variable.
- [SetSVarFloat](SetSVarFloat): Set a float for a server variable.
- [GetSVarFloat](GetSVarFloat): Get the previously set float from a server variable.
