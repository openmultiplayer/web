---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Ovaj callback se aktivira kada se gamemode pokrene.
tags: ["gamemode"]
---

## Deskripcija

Ovaj callback se aktivira kada se gamemode pokrene.

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

Uvijek je pozvana prva u gamemode-u.

## Primjeri

```pawn
public OnGameModeInit()
{
    print("Gamemode pokrenut!");
    return 1;
}
```

## Dobro je znati

:::tip

Ova funkcija se također može koristiti unutar filterskripte da detektuje ukoliko se gamemode promijeni pomoću neke od RCON komandi poput changemode ili gmx, s obzirom da promjena gamemode-a ne pokreće ponovno filterskriptu.

:::

## Srodne Funkcije
