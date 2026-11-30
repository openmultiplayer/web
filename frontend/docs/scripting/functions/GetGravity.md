---
title: GetGravity
sidebar_label: GetGravity
description: Get the currently global gravity.
tags: ["world", "gravity"]
---

## Description

Get the currently global [gravity](SetGravity).

## Returns

The current set gravity (as a float).

## Examples

**SA-MP server:**

```pawn
#include <a_samp>

#if !defined GetGravity
    native Float:GetGravity();
#endif

public OnGameModeInit()
{
    printf("Current gravity: %f", GetGravity());
    return 1;
}
```

**open.mp server:**

```pawn
#include <open.mp>

public OnGameModeInit()
{
    printf("Current gravity: %f", GetGravity());
    return 1;
}
```

## Good to know

:::warning

In SA-MP Server this function is not defined by default. Add 'native Float:GetGravity();' under the inclusion of a_samp.inc to use it.

:::

## Related Functions

- [SetGravity](SetGravity): Set the global gravity.
- [GetPlayerGravity](GetPlayerGravity): Get a player's gravity.
