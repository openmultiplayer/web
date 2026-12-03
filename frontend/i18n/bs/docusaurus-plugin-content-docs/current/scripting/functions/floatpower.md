---
title: floatpower
sidebar_label: floatpower
description: Daje zadanu vrijednost u potenciju eksponenta.
tags: ["math", "floating-point"]
---

## Deskripcija

Daje zadanu vrijednost u potenciju eksponenta.

| Ime            | Deskripcija                                                                 |
| -------------- | --------------------------------------------------------------------------- |
| Float:value    | Vrijednost koju treba povisiti u stepen kao broj s pomičnom zarezom.        |
| Float:exponent | Eksponent je također broj s pomičnom zarezom. Može biti nula ili negativna. |

## Returns

Rezultat 'vrijednosti' u potenciji 'eksponenta'.

## Primjeri

```pawn
printf("2 do snage 8 je% f", floatpower(2.0, 8.0));
// Result: 256.0
```

## Srodne Funkcije

- [floatsqroot](floatsqroot): Izračunajte kvadratni korijen float vrijednosti.
- [floatlog](floatlog): Nabavite logaritam plutajuće vrijednosti.
