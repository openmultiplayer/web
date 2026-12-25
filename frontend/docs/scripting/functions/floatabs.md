---
title: floatabs
sidebar_label: floatabs
description: This function returns the absolute value of float.
tags: ["math", "floating-point"]
---

## Description

This function returns the [absolute value](https://en.wikipedia.org/wiki/Absolute_value) of float.

| Name        | Description                                   |
| ----------- | --------------------------------------------- |
| Float:value | The float value to get the absolute value of. |

## Returns

The absolute value of the float (as a float value).

## Examples

```pawn
new Float:value;

value = floatabs(47.0); // This will return 47.0

value = floatabs(-47.0); // This will return the same.
```
