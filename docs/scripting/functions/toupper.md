---
title: "toupper | open.mp"
description: "This function changes a single character to uppercase."
canonical: https://open.mp/docs/scripting/functions/toupper
language: en
---

# toupper

## Description

This function changes a single character to uppercase.

| Name | Description |
| --- | --- |
| c | The character to change to uppercase. |

## Returns

The ASCII value of the character provided, but in uppercase.

## Examples

```pawn
public OnPlayerText(playerid, text[])
{
    text[0] = toupper(text[0]);
    //This sets the first character to upper case.
    return 1;
}
```

## Related Functions

-   [tolower](https://open.mp/docs/scripting/functions/tolower): This function changes a single character to lowercase.
