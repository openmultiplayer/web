---
title: "min | open.mp"
description: "Return the lowest of two numbers."
canonical: https://open.mp/docs/scripting/functions/min
language: en
---

# min

## Description

Function used to compare the values.

| Name | Description |
| --- | --- |
| value1 | Value 1 (a) to compare. |
| value2 | Value 2 (b) to compare. |

## Returns

The lower value of `value1` and `value2`

If both are equivalent, `value1` is returned.

## Examples

```pawn

public OnGameModeInit()
{
    new a, b, result;

    a = 5;
    b = 10;
    result = min(a, b);

    printf("min(%d, %d) = %d", a, b, result);
    // Since a is smaller than b so result will be 5.

    return 1;
}
```

## Related Functions

-   [max](https://open.mp/docs/scripting/functions/max): Compare and get the maximum value.
