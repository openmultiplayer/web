---
title: ResetPlayerWeapons
sidebar_label: ResetPlayerWeapons
description: Uklanja sva oružja od igrača.
tags: ["player"]
---

## Deskripcija

Uklanja sva oružja od igrača.

| Ime      | Deskripcija                              |
| -------- | ---------------------------------------- |
| playerid | ID igrača čija će oružja biti uklonjena. |

## Returns

**1**: Funkcija uspješno izvršena.

**0**: Funkcija neuspješno izvršena. Ovo znači da navedeni igrač ne postoji.

## Primjeri

```pawn
public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    // Ukloni oružja ubice
    ResetPlayerWeapons(killerid);
    return 1;
}
```

## Dobro je znati

:::tip

Da biste uklonili pojedinačno oružje sa igrača, postavite njegovu municiju na 0 pomoću [SetPlayerAmmo](SetPlayerAmmo).

:::

## Srodne Funkcije

- [GivePlayerWeapon](GivePlayerWeapon): Daj igraču oružje.
- [GetPlayerWeapon](GetPlayerWeapon): Provjeri koje oružje igrač trenutno drži.
