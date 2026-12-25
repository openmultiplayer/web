---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Ta callback se aktivira, ko se zažene "gamemode".
tags: ["gamemode"]
---

## Opis

Ta callback se aktivira, ko se zažene "gamemode".

## Returns

Ta "callback" se ne obdeluje (return).

## Primeri

```pawn
public OnGameModeInit()
{
    print("Gamemode začela!");
    return 1;
}
```

## Dobro je vedeti

:::tip

To funkcijo lahko uporabljate tudi znotraj "filterscript" da zazna, če "gamemode" spremenite z uporabo ukazov RCON, kot je "changemode" ali "gmx", ker sprememba "gamemode" se ne zažene znova "filterscript".

:::

## Povezane Funkcijo
