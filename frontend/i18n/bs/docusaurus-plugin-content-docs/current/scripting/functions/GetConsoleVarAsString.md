---
title: GetConsoleVarAsString
sidebar_label: GetConsoleVarAsString
description: Dobij string vrijednost varijable iz konzole.
tags: ["server", "console variable"]
---

## Deskripcija

Dobij string vrijednost varijable iz konzole.

| Ime                   | Deskripcija                                                     |
| --------------------- | --------------------------------------------------------------- |
| const cvar[]          | Ime string varijable za dobijanje vrijednosti.                  |
| buffer[]              | Array u koji se pohranjuje vrijednost, proslijeđena referencom. |
| len = sizeof (buffer) | Dužina stringa koju treba pohraniti.                            |

## Returns

Dužina returnanog stringa. 0 ako navedena console varijabla nije string ili ne postoji.

## Primjeri

```pawn
public OnGameModeInit()
{
    new hostname[64];
    GetConsoleVarAsString("hostname", hostname, sizeof(hostname));
    printf("Hostname: %s", hostname);
}
```

## Dobro je znati

:::note

Kada su _filterscripts_ ili _plugins_ specificirani kao `cvar`, ova funkcija returna samo ime prve specificirane filterskripte ili plugina.

:::

:::tip

Upišite 'varlist' u konzolu servera da biste prikazali listu dostupnih console varijabli i njihove tipove.

:::

:::warning

Korištenje ove funkcije s bilo čim drugim osim **stringom** (integerom, booleanom ili floatom) će uzrokovati pad vašeg servera. Korištenje s nepostojećom console varijablom također će uzrokovati pad vašeg servera. (Ispravljeno u open.mp.)

:::

## Srodne Funkcije

- [GetConsoleVarAsInt](GetConsoleVarAsInt): Dobij cjelobrojnu (integer) vrijednost varijable iz konzole.
- [GetConsoleVarAsBool](GetConsoleVarAsBool): Dobij bool(ean) vrijednost varijable iz konzole.
