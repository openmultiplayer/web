---
title: existproperty
sidebar_label: existproperty
description: Provjeri da li imovina postoji.
tags: ["core", "property"]
---

## Deskripcija

Provjeri da li imovina postoji.

| Ime          | Deskripcija                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------- |
| id           | Virtualna [mašina](https://en.wikipedia.org/wiki/Virtual_machine) za upotrebu. Trebali biste ovo držati kao nulu. |
| const name[] | Ime imovine, trebali biste ovo ostaviti prazno ("").                                                              |
| value        | Jedinstveni ID imovine. Upotrijebite hash-funkciju za izračunavanje iz niza.                                      |

## Returns

Tačno (**true**) ako imovina postoji, uostalom netačno (**false**).

## Primjeri

```pawn
if (existproperty(0, "", 123984334))
{
    //imovina postoji, radi nešto
}
```

## Dobro je znati

:::tip

Preporučljivo je da koristite PVars/SVars ili [GVar plugin](https://github.com/samp-incognito/samp-gvar-plugin) umjesto ovih native-a zbog njihove brzine (spori su).

:::

## Srodne Funkcije

- [setproperty](setproperty): Postavi imovinu.
- [getproperty](getproperty): Dobij vrijednost imovine.
- [deleteproperty](deleteproperty): Obriši imovinu.
