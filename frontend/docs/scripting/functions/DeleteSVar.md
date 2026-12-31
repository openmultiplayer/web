---
title: DeleteSVar
sidebar_label: DeleteSVar
description: Deletes a previously set server variable.
tags: ["server variable", "svar"]
---

## Description

Deletes a previously set server variable.

| Name         | Description                                |
| ------------ | ------------------------------------------ |
| const svar[] | The name of the server variable to delete. |

## Returns

**true** - The function executed successfully.

**false** - The function failed to execute. There is no variable set with the given name.

## Examples

```pawn
SetSVarInt("SomeVarName", 69);

// Later on, when the variable is no longer needed...

DeleteSVar("SomeVarName");
```

## Good to know

:::note

Once a variable is deleted, attempts to retrieve the value will return **0** for integers and **0.0** for floats and **NULL** for strings.

:::

## Related Functions

- [SetSVarInt](SetSVarInt): Set an integer for a server variable.
- [GetSVarInt](GetSVarInt): Get the previously set integer from a server variable.
- [SetSVarString](SetSVarString): Set a string for a server variable.
- [GetSVarString](GetSVarString): Get the previously set string from a server variable.
- [SetSVarFloat](SetSVarFloat): Set a float for a server variable.
- [GetSVarFloat](GetSVarFloat): Get the previously set float from a server variable.
