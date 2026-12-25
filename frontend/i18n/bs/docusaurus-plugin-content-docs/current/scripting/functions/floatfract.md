---
title: floatfract
sidebar_label: floatfract
description: Nabavite razlomljeni dio floata.
tags: ["math", "floating-point"]
---

## Deskripcija

Nabavite razlomljeni dio floata. To znači vrijednost brojeva nakon decimalne točke.

| Ime         | Deskripcija                            |
| ----------- | -------------------------------------- |
| Float:value | Float za dobivanje frakcijskog dijela. |

## Returns

Djelomični dio float-a, kao vrijednost float-a.

## Primjeri

```pawn
new Float:fFract = floatfract(3.14159); // returns 0.14159
```

## Srodne Funkcije

- [floatround](floatround): Pretvori float u cijeli broj (zaokruživanje).
