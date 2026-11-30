---
title: SetDeathDropAmount
sidebar_label: SetDeathDropAmount
description: .
tags: ["player", "death", "money"]
---

## Deskripcija

.

| Ime    | Deskripcija |
| ------ | ----------- |
| amount |             |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
public OnGameModeInit()
{
    SetDeathDropAmount(5000);

    // VIŠE KODA

    return 1;
}
```

## Dobro je znati

:::warning

Ova funkcija ne radi u trenutnoj verziji SA:MP-a!

:::

## Srodne Funkcije

- [CreatePickup](CreatePickup): Kreiraj pickup.
- [GivePlayerMoney](GivePlayerMoney): Dajte igraču novac.
- [OnPlayerDeath](../callbacks/OnPlayerDeath): Pozvano kada igrač umre.
