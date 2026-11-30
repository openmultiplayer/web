---
title: GetGravity
sidebar_label: GetGravity
description: Kunin ang kasalukuyang naka set na gravity.
tags: ["world", "gravity"]
---

## Description

Kunin ang kasalukuyang naka set na [gravity](SetGravity).

## Examples

```pawn
#if !defined GetGravity
    native Float:GetGravity();
#endif

printf("Current gravity: %f", GetGravity());
```

## Mabuting malaman

:::warning

Ang function na ito ay hindi tinukoy bilang default. Magdagdag ng 'native Float:GetGravity();' sa ilalim ng inclusion ng a_samp.inc para gamitin ito.

:::

## Related Functions

- [SetGravity](SetGravity): I-set ang global gravity.
