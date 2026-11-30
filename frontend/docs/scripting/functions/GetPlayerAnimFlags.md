---
title: GetPlayerAnimFlags
sidebar_label: GetPlayerAnimFlags
description: Get the player animation flags.
tags: ["player", "animation"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Description

Get the player animation flags.

| Name     | Description                                            |
| -------- | ------------------------------------------------------ |
| playerid | The player id you want to get the animation flags from |

## Returns

Returns the player animation flags as integer.

## Examples

```pawn
new flags = GetPlayerAnimFlags(playerid);
```

## Related Functions

- [ApplyAnimation](ApplyAnimation): Apply an animation to a player.
