---
title: GetSVarType
sidebar_label: GetSVarType
description: Gets the type (integer, float or string) of a server variable.
tags: ["server variable", "svar"]
---

## Description

Gets the type (integer, float or string) of a server variable.

| Name         | Description                                         |
| ------------ | --------------------------------------------------- |
| const svar[] | The name of the server variable to get the type of. |

## Returns

Returns the [type](../resources/svartypes) of the SVar.

Returns `SERVER_VARTYPE_NONE` (0) if a server variable with the given name does not exist.

## Examples

```pawn
stock PrintSVar(varname[])
{
    switch (GetSVarType(varname))
    {
        case SERVER_VARTYPE_NONE:
        {
            return 0;
        }
        case SERVER_VARTYPE_INT:
        {
            printf("Integer SVar '%s': %i", varname, GetSVarInt(varname));
        }
        case SERVER_VARTYPE_FLOAT:
        {
            printf("Float SVar '%s': %f", varname, GetSVarFloat(varname));
        }
        case SERVER_VARTYPE_STRING:
        {
            new varstring[256];
            GetSVarString(varname, varstring);

            printf("String SVar '%s': %s", varname, varstring);
        }
    }
    return 1;
}

public OnGameModeInit()
{
    SetSVarInt("Version", 37);

    PrintSVar("Version"); // Output: "Integer SVar 'Version': 37"
    return 1;
}
```

## Related Functions

- [SetSVarInt](SetSVarInt): Set an integer for a server variable.
- [GetSVarInt](GetSVarInt): Get the previously set integer from a server variable.
- [SetSVarString](SetSVarString): Set a string for a server variable.
- [GetSVarString](GetSVarString): Get the previously set string from a server variable.
- [SetSVarFloat](SetSVarFloat): Set a float for a server variable.
- [GetSVarFloat](GetSVarFloat): Get the previously set float from a server variable.
- [DeleteSVar](DeleteSVar): Delete a server variable.

## Related Resources

- [Server Variable Types](../resources/svartypes)
