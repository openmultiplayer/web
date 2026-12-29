---
title: GetSVarFloat
sidebar_label: GetSVarFloat
description: Gets a float server variable's value.
tags: ["server variable", "svar"]
---

<VersionWarn version='SA-MP 0.3.7 R2' />

## Description

Gets a float server variable's value.

| Name         | Description                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------- |
| const svar[] | The name of the server variable (case-insensitive).<br />Assigned in [SetSVarFloat](SetSVarFloat). |

## Returns

The float value of the specified server variable.

It will still return **0.0** if the variable is not set.

## Examples

```pawn
// set "Version"
SetSVarFloat("Version", 0.37);

// will print version that server has
printf("Version: %.2f", GetSVarFloat("Version"));
```

## Related Functions

- [SetSVarInt](SetSVarInt): Set an integer for a server variable.
- [GetSVarInt](GetSVarInt): Get the previously set integer from a server variable.
- [SetSVarString](SetSVarString): Set a string for a server variable.
- [GetSVarString](GetSVarString): Get the previously set string from a server variable.
- [SetSVarFloat](SetSVarFloat): Set a float for a server variable.
- [DeleteSVar](DeleteSVar): Delete a server variable.
