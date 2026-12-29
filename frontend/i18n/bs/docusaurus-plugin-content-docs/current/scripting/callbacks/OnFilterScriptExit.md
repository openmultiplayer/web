---
title: OnFilterScriptExit
sidebar_label: OnFilterScriptExit
description: Ovaj callback se poziva kada se filterskripta stopirala.
tags: ["filterscript"]
---

## Deskripcija

Ovaj callback se poziva kada se filterskripta stopirala. Poziva se samo unutar filterskripte u kojoj se poziva stopiranje.

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

## Primjeri

```pawn
public OnFilterScriptExit()
{
    print("\n--------------------------------------");
    print(" Moja filterskripta je stopirana");
    print("--------------------------------------\n");
    return 1;
}
```

## Srodne Funkcije
