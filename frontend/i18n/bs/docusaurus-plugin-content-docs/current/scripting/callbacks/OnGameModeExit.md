---
title: OnGameModeExit
sidebar_label: OnGameModeExit
description: Ovaj callback se poziva kada se gamemode završava, bilo to preko 'gmx', kada god se server ugasi, ili pod GameModeExit.
tags: ["gamemode"]
---

## Deskripcija

Ovaj callback se poziva kada se gamemode završava, bilo to preko 'gmx', kada god se server ugasi, ili pod [GameModeExit](../functions/GameModeExit).

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

Uvijek je pozvana prva u gamemode-u.

## Primjeri

```pawn
public OnGameModeExit()
{
    print("Gamemode se ugasio.");
    return 1;
}
```

## Dobro je znati

:::tip

- Ova funkcija također može biti korištena unutar filterskripte da detektuje ukoliko se gamemode promijeni koristeći RCON komande kao npr. changemode ili gmx, jer promjena gamemode-a ne pokreće ponovno filterskriptu.
- Kada se koristi OnGameModeExit u vezi sa 'rcon gmx' komandom u konzoli imajte na umu da može doći do potencijalnih bagova u klijentu, kao primjer ovoga je pretjerano pozivanje [RemoveBuildingForPlayer](../functions/RemoveBuildingForPlayer) tokom [OnGameModeInit](OnGameModeInit) što može rezultirati da klijent crashuje.
- Ovaj callback se NEĆE pozvati ukoliko server crashuje ili ako ubijete proces drugim sredstvima kao npr Linux kill komandom.

:::

## Srodne funkcije

- [GameModeExit](../functions/GameModeExit): Ugasi trenutni GameMode.
