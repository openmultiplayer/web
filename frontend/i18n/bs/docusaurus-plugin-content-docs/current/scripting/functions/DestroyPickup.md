---
title: DestroyPickup
sidebar_label: DestroyPickup
description: Uništava pickup kreiran sa CreatePickup.
tags: ["pickup"]
---

## Deskripcija

Uništava pickup kreiran sa [CreatePickup](CreatePickup).

| Ime    | Deskripcija                                                           |
| ------ | --------------------------------------------------------------------- |
| pickup | ID pickup-a koji se unišava (kreiran sa [CreatePickup](CreatePickup)) |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
// Kreira pickup za pancir.
pickup_armour = CreatePickup(1242, 2, 1503.3359, 1432.3585, 10.1191);

//nekoliko trenutaka kasnije...
DestroyPickup(pickup_armour);
```

## Srodne Funkcije

- [CreatePickup](CreatePickup): Kreiraj pickup.
- [OnPlayerPickUpPickup](../callbacks/OnPlayerPickUpPickup): Pozvano kada igrač pokupi pickup.
