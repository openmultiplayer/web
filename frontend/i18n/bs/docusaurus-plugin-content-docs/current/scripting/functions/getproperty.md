---
title: getproperty
sidebar_label: getproperty
description: Uzmite određenu imovinu iz memorije, string se vraća kao spakirani string!
tags: ["core", "property"]
---

## Deskripcija

Uzmite određenu imovinu iz memorije, string se vraća kao spakirani string!

| Ime          | Deskripcija                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------- |
| id           | Virtualna [mašina](https://en.wikipedia.org/wiki/Virtual_machine) za upotrebu, trebali biste zadržati ovu nulu. |
| const name[] | Ime imovine, trebali biste ovo zadržati "".                                                                     |
| value        | Jedinstveni ID imovine, upotrijebite hash-funkciju za izračunavanje iz stringa.                                 |
| string[]     | Varijabla za pohraniti rezultat, proslijeđeno referencom.                                                       |

## Returns

Vrijednost imovine kada se prenese ime; popunjava argument niza kada se vrijednost preda. Ako imovina ne postoji, ova funkcija vraća nulu.

## Primjeri

```pawn
new value[16];

getproperty(0, "", 123984334, value);

strunpack(value, value, sizeof(value));

print(value);
```

## Dobro je znati

:::tip

Preporučljivo je da koristite PVars/SVars ili [GVar plugin](https://github.com/samp-incognito/samp-gvar-plugin) umjesto ovih native-a zbog njihove brzine (spori su).

:::

## Srodne Funkcije

- [setproperty](setproperty): Postavi imovinu.
- [deleteproperty](deleteproperty): Obriši imovinu.
- [existproperty](existproperty): Provjeri da li imovina postoji.
