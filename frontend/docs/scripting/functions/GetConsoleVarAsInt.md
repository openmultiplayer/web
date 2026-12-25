---
title: GetConsoleVarAsInt
sidebar_label: GetConsoleVarAsInt
description: Get the integer value of a console variable.
tags: ["server", "console variable"]
---

## Description

Get the integer value of a console variable.

| Name         | Description                                           |
| ------------ | ----------------------------------------------------- |
| const cvar[] | The name of the integer variable to get the value of. |

## Returns

The value of the specified console variable. 0 if the specified console variable is not an integer or doesn't exist.

## Examples

```pawn
new serverPort = GetConsoleVarAsInt("network.port");
printf("Server Port: %i", serverPort);
```

## Good to know

:::tip

Type 'varlist' in the server console to display a list of available console variables and their types.

:::

## Related Functions

- [GetConsoleVarAsString](GetConsoleVarAsString): Retreive a server variable as a string.
- [GetConsoleVarAsBool](GetConsoleVarAsBool): Retreive a server variable as a boolean.
