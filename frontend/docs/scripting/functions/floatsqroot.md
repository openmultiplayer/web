---
title: floatsqroot
sidebar_label: floatsqroot
description: Calculates the square root of given value.
tags: ["math", "floating-point"]
---

## Description

Calculates the [square root](https://en.wikipedia.org/wiki/Square_root) of given value.

| Name        | Description                                |
| ----------- | ------------------------------------------ |
| Float:value | The value to calculate the square root of. |

## Returns

The square root of the input value, as a float.

## Examples

```pawn
new Float:sqroot = floatsqroot(25.0); // Returns 5.0, because 5x5 = 25
```

## Good to know

:::note

This function raises a “domain” error if the input value is negative. You may use [floatabs](floatabs) to get the absolute (positive) value.

:::

## Related Functions

- [floatpower](floatpower): Raises given value to a power of exponent.
- [floatlog](floatlog): Get the logarithm of the float value.
