---
title: OnPlayerExitedMenu
sidebar_label: OnPlayerExitedMenu
description: Pozvano kada igrač napusti meni.
tags: ["player", "menu"]
---

## Deskripcija

Pozvano kada igrač napusti meni.

| Ime      | Deskripcija                     |
| -------- | ------------------------------- |
| playerid | ID igrača koji je napustio meni |

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

Uvijek je pozvana prva u gamemode-u.

## Primjeri

```pawn
public OnPlayerExitedMenu(playerid)
{
    TogglePlayerControllable(playerid, 1); // odledi igrača kada napusti meni
    return 1;
}
```

## Srodne Funkcije

- [CreateMenu](../functions/CreateMenu): Kreiraj meni.
- [DestroyMenu](../functions/DestroyMenu): Uništi meni.
