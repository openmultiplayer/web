---
title: EnableTirePopping
sidebar_label: EnableTirePopping
description: Sa ovom funkcijom možete da omogućite ili onemogućite pucanje guma.
tags: ["vehicle"]
---

## Deskripcija

Sa ovom funkcijom možete da omogućite ili onemogućite pucanje guma.

| Ime  | Deskripcija                                            |
| ---- | ------------------------------------------------------ |
| show | **1** da omogućite, **0** da onemogućite pucanje guma. |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
public OnGameModeInit()
{
    // Ovo će onemogućiti pucanje guma na vašem gamemode-u.
    EnableTirePopping(0);
    return 1;
}
```

## Dobro je znati

:::warning

Ova je funkcija uklonjena u SA-MP 0.3.

:::

:::note

Pucanje guma je omogućeno prema zadanim postavkama. Ako želite onemogućiti pucanje guma, morat ćete ga ručno skriptati koristeći [OnVehicleDamageStatusUpdate](../callbacks/OnVehicleDamageStatusUpdate).

:::

## Srodne Funkcije

- [SetPlayerTeam](SetPlayerTeam): Postavi tim igrača.
