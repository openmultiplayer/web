---
title: HideMenuForPlayer
sidebar_label: HideMenuForPlayer
description: Sakriva meni za igrača.
tags: ["player", "menu"]
---

## Deskripcija

Sakriva meni za igrača.

| Ime         | Deskripcija                                                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Menu:menuid | ID menija za sakriti. Vraćen od [CreateMenu](CreateMenu) i proslijeđen do [OnPlayerSelectedMenuRow](../callbacks/OnPlayerSelectedMenuRow). |
| playerid    | ID igrača za kojeg će meni biti sakriven.                                                                                                  |

## Returns

**1**: Funkcija uspješno izvršena.

**0**: Funkcija neuspješno izvršena.

## Primjeri

```pawn
if (strcmp(cmdtext, "/menuhide", true) == 0)
{
    new Menu: myMenu = GetPlayerMenu(playerid);
    HideMenuForPlayer(myMenu, playerid);
    return 1;
}
```

## Dobro je znati

:::warning

Ruši/crasha i server i igrača ako je dat nevažeći ID menija. (Ispravljeno u open.mp)

:::

## Srodne Funkcije

- [CreateMenu](CreateMenu): Kreiraj meni.
- [AddMenuItem](AddMenuItem): Dodaje artikal u određeni meni.
- [SetMenuColumnHeader](SetMenuColumnHeader): Postavi zaglavlje za jednu kolonu u meniju.
- [ShowMenuForPlayer](ShowMenuForPlayer): Prikaži meni za igrača.
