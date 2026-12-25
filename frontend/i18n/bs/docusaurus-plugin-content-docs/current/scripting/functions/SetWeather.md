---
title: SetWeather
sidebar_label: SetWeather
description: Postavite vrijeme (weather) za sve igrače.
tags: ["world", "weather"]
---

## Deskripcija

Postavite vrijeme (weather) za sve igrače.

| Ime       | Deskripcija                                             |
| --------- | ------------------------------------------------------- |
| weatherid | [Vrijeme/weather](../resources/weatherid) za postaviti. |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
if (!strcmp(cmdtext, "/sandstorm", true))
{
    SetWeather(19);
    return 1;
}
```

## Dobro je znati

:::note

- Ako je omogućen [TogglePlayerClock](TogglePlayerClock), vrijeme će se polahko mijenjati s vremenom, umjesto da se promijeni trenutno.
- U igri postoje samo važeći 23 vremenski ID (0 - 22), ali igra nema bilo kakav oblik provjere dometa.

:::

## Srodne Funkcije

- [SetPlayerWeather](SetPlayerWeather): Postavite vrijeme (weather) igrača.
- [SetGravity](SetGravity): Postavite globalnu gravitaciju.
