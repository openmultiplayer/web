---
title: StopPlayerHoldingObject
sidebar_label: StopPlayerHoldingObject
description: Uklanja prikvačene objekte.
tags: ["player"]
---

## Deskripcija

Uklanja prikvačene objekte.

| Ime      | Deskripcija                                         |
| -------- | --------------------------------------------------- |
| playerid | ID igrača kojem želite ukloniti prikvačeni objekat. |

## Returns

1 pri uspjehu, 0 pri grešci

## Primjeri

```pawn
public OnPlayerDeath(playerid, killerid, WEAPON:reason)
{
    if (IsPlayerHoldingObject(playerid))
    {
        StopPlayerHoldingObject(playerid);
    }
    return 1;
}
```

## Dobro je znati

:::warning

Je uklonjena u SA-MP 0.3c. provjerite [RemovePlayerAttachedObject](RemovePlayerAttachedObject)

:::

## Srodne Funkcije

- [SetPlayerHoldingObject](SetPlayerHoldingObject): Pričvršćuje objekat za kost.
