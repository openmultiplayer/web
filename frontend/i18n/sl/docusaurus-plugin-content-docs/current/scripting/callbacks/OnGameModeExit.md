---
title: OnGameModeExit
sidebar_label: OnGameModeExit
description: Ta "callback" se pokliče, ko se "gamemode" izklopi prek 'gmx', kadar koli se strežnik izklopi, bodisi pod GameModeExit
tags: ["gamemode"]
---

## Opis

Ta "callback" se pokliče, ko se "gamemode" izklopi prek 'gmx', kadar koli se strežnik izklopi, bodisi pod GameModeExit

## Returns

Ta "callback" se ne obdeluje (return).

## Primeri

```pawn
public OnGameModeExit()
{
    print("Gamemode se ustavil.");
    return 1;
}
```

## Dobro je vedeti

:::tip

- Ta funkcijo se lahko uporablja tudi znotraj "filterscript" da zazna, če "gamemode" spremenite z uporabo ukazov RCON, kot je "changemode" ali "gmx", ker sprememba "gamemode" se ne zažene znova "filterscript".
- Ko se uporablja OnGameModeExit skupaj z'rcon gmx' ukaz v konzoli, upoštevajte, da lahko v "client" obstajajo morebitne napake, kot primer tega je pretirano kliče RemoveBuildingForPlayer med [OnGameModeInit](OnGameModeInit) kar lahko povzroči "client" odjemalca.
- Ta "callback" ne bo poklican, če se strežnik zruši ali če postopek ubijete z drugimi sredstvi, kot je ukaz Linux "kill".

:::

## Povezane Funkcijo

- [GameModeExit](../functions/GameModeExit): Izklopite trenutn "GameMode".
