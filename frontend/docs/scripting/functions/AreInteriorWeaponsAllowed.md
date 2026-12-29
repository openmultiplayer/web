---
title: AreInteriorWeaponsAllowed
sidebar_label: AreInteriorWeaponsAllowed
description: Can weapons be used in interiors?
tags: ["weapon", "interior"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Description

Can weapons be used in interiors?

## Returns

**true**: Allowed.

**false**: Not allowed.

## Examples

```pawn
if (AreInteriorWeaponsAllowed())
{
    // Do something
}
```

## Related Functions

- [AllowInteriorWeapons](AllowInteriorWeapons): Toggle whether the usage of weapons in interiors is allowed or not.
