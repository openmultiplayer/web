---
title: floatsqroot
sidebar_label: floatsqroot
description: Izračunava kvadratni korijen zadate vrijednosti.
tags: ["math", "floating-point"]
---

## Deskripcija

Izračunava [kvadratni korijen](https://en.wikipedia.org/wiki/Square_root) zadate vrijednosti.

| Ime         | Deskripcija                                      |
| ----------- | ------------------------------------------------ |
| Float:value | Vrijednost za izračunavanje kvadratnog korijena. |

## Returns

Kvadratni korijen ulazne vrijednosti, kao float.

## Primjeri

```pawn
floatsqroot(25.0); // Vraća 5, zato što je 5x5 = 25
```

## Dobro je znati

:::note

Ova funkcija dovodi do greške "domene" ako je ulazna vrijednost negativna. Možete koristiti [floatabs](floatabs) da biste dobili apsolutnu (pozitivnu) vrijednost.

:::

## Srodne Funkcije

- [floatpower](floatpower): Povećava zadanu vrijednost u stepen eksponenta.
- [floatlog](floatlog): Nabavite logaritam plutajuće vrijednosti.
