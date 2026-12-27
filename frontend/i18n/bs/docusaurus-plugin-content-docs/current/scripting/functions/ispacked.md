---
title: ispacked
sidebar_label: ispacked
description: Provjerava je li zadati string spakovan.
tags: ["string"]
---

## Deskripcija

Provjerava je li zadati string spakovan.

| Ime            | Deskripcija           |
| -------------- | --------------------- |
| const string[] | String za provjeriti. |

## Returns

**1** ako je string upakovan, **0** if ako je raspakiran.

## Primjeri

```pawn
// Kreiraj upakovani string
new string[24 char];

if (ispacked(string))
{
   print("String je spakovan.");
}
```

## Srodne Funkcije
