---
title: AllowInteriorWeapons
sidebar_label: AllowInteriorWeapons
description: Przełącza możliwość używania broni we wnętrzach.
tags: ["weapon", "interior"]
---

## Opis

Przełącza możliwość używania broni we wnętrzach.

| Nazwa | Opis                                                                                 |
| ----- | ------------------------------------------------------------------------------------ |
| allow | **1** - włącza bronie we wnętrzach (domyślnie), **0** - wyłącza bronie we wnętrzach. |

## Zwracane wartości

Ta funkcja nie zwraca żadnych konkretnych wartości.

## Przykłady

```pawn
public OnGameModeInit()
{
    // To zezwoli na bronie we wnętrzach.
    AllowInteriorWeapons(1);
    return 1;
}
```

## Warto wiedzieć

:::warning

Ta funkcja nie działa w aktualnej wersji SA:MP!

:::

## Powiązane funkcje

- [SetPlayerInterior](SetPlayerInterior): Ustawia graczowi wnętrze.
- [GetPlayerInterior](GetPlayerInterior): Pobiera aktualne wnętrze gracza.

## Powiązane callbacki

- [OnPlayerInteriorChange](../callbacks/OnPlayerInteriorChange): Wywoływane, gdy gracz zmienia wnętrze.
