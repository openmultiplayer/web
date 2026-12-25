---
title: numargs
sidebar_label: numargs
description: Get the number of arguments passed to a function.
tags: ["core", "arguments", "args"]
---

## Description

Get the number of arguments passed to a function.

## Returns

The number of arguments passed.

## Examples

```pawn
SomeFunction(...)
{
    printf("numargs(): %i", numargs());
}

public OnFilterScriptInit()
{
    SomeFunction(1, 2, 3);
}

// Output: "numargs(): 3"
// Because 3 parameters (1, 2, 3) were passed.
```

## Related Functions

- [getarg](getarg): Retrieve an argument from a variable argument list.
- [setarg](setarg): Set an argument.
