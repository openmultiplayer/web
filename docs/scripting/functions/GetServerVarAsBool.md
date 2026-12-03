---
title: "GetServerVarAsBool | open.mp"
description: "Get the boolean value of a server variable."
canonical: https://open.mp/docs/scripting/functions/GetServerVarAsBool
language: en
---

# GetServerVarAsBool

**warning**

This function, as of 0.3.7 R2, is deprecated. Please see [GetConsoleVarAsBool](https://open.mp/docs/scripting/functions/GetConsoleVarAsBool)

## Description

Get the boolean value of a server variable.

| Name | Description |
| --- | --- |
| const varname\[\] | The name of the boolean variable to get the value of. |

## Returns

The value of the specified server variable. 0 if the specified server variable is not a boolean or doesn't exist.

## Examples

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

## Good to know

**tip**

Type 'varlist' in the server console to display a list of available server variables and their types.

## Related Functions

-   [GetServerVarAsString](https://open.mp/docs/scripting/functions/GetServerVarAsString): Retreive a server variable as a string.
-   [GetServerVarAsInt](https://open.mp/docs/scripting/functions/GetServerVarAsInt): Retreive a server variable as an integer.
