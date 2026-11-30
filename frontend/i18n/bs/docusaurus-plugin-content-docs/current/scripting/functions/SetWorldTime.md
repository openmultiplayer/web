---
title: SetWorldTime
sidebar_label: SetWorldTime
description: Postavlja vrijeme svijeta (za sve igrače) na određeni sat.
tags: ["worldtime"]
---

## Deskripcija

Postavlja vrijeme svijeta (za sve igrače) na određeni sat.

| Ime  | Deskripcija             |
| ---- | ----------------------- |
| hour | Sat za postaviti (0-23) |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
// Postavi vrijeme na 12 sati (podne)
SetWorldTime(12);
```

## Dobro je znati

:::note

Ova je funkcija relevantna samo za igrače koji ne koriste sat koji prolazi - pogledajte [TogglePlayerClock](TogglePlayerClock).

:::

:::tip

Da biste postavili minute i/ili postavili vrijeme za pojedine igrače, pogledajte [SetPlayerTime](SetPlayerTime).

:::

## Srodne Funkcije

- [SetPlayerTime](SetPlayerTime): Postavi igraču vrijeme.
- [SetWeather](SetWeather): Postavite globalno vrijeme (weather).
- [SetGravity](SetGravity): Postavite globalnu gravitaciju.
