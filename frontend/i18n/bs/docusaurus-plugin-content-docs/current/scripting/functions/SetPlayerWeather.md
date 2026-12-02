---
title: SetPlayerWeather
sidebar_label: SetPlayerWeather
description: Postavite vrijeme (weather) igrača.
tags: ["player"]
---

## Deskripcija

Postavite vrijeme (weather) igrača.

| Ime      | Deskripcija                     |
| -------- | ------------------------------- |
| playerid | ID igrača za postaviti vrijeme. |
| weather  | Vrijeme (weather) za postaviti. |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/storm", true))
    {
        SetPlayerWeather(playerid, 8);
        return 1;
    }
    return 0;
}
```

## Dobro je znati

:::note

- Ako je omogućen [TogglePlayerClock](TogglePlayerClock), vrijeme će se polako mijenjati s vremenom, umjesto da se promijeni trenutno.
- U igri postoje samo važeći 23 vremenski ID (0 - 22), ali igra nema bilo kakav oblik provjere dometa.

:::

## Srodne Funkcije

- [SetWeather](SetWeather): Postavite globalno vrijeme (weather).
- [SetGravity](SetGravity): Postavite globalnu gravitaciju.
