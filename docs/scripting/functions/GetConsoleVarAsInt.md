---
title: "GetConsoleVarAsInt | open.mp"
description: "Get the integer value of a console variable."
canonical: https://open.mp/docs/scripting/functions/GetConsoleVarAsInt
language: en
---

# GetConsoleVarAsInt

## Description

Get the integer value of a console variable.

| Name | Description |
| --- | --- |
| const cvar\[\] | The name of the integer variable to get the value of. |

## Returns

The value of the specified console variable. 0 if the specified console variable is not an integer or doesn't exist.

## Examples

```pawn
new serverPort = GetConsoleVarAsInt("network.port");
printf("Server Port: %i", serverPort);
```

## Good to know

**tip**

Type 'varlist' in the server console to display a list of available console variables and their types.

## Related Functions

-   [GetConsoleVarAsString](https://open.mp/docs/scripting/functions/GetConsoleVarAsString): Retreive a server variable as a string.
-   [GetConsoleVarAsBool](https://open.mp/docs/scripting/functions/GetConsoleVarAsBool): Retreive a server variable as a boolean.
