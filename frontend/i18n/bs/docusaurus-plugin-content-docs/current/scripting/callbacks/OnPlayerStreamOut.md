---
title: OnPlayerStreamOut
sidebar_label: OnPlayerStreamOut
description: Ovaj callback je pozvan kada se igrač prestane pojavljivati u klijentu drugog igrača.
tags: ["player"]
---

## Deskripcija

Ovaj callback je pozvan kada se igrač prestane pojavljivati u klijentu drugog igrača.

| Ime         | Deskripcija                                                  |
| ----------- | ------------------------------------------------------------ |
| playerid    | Igrač koji se prestao pojavljivati u klijentu drugog igrača. |
| forplayerid | Igrač u čijem se klijentu prestao pojavljivati prvi igrač.   |

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

Uvijek je pozvan prvo u filterskripti.

## Primjeri

```pawn
public OnPlayerStreamOut(playerid, forplayerid)
{
    new string[80];
    format(string, sizeof(string), "Your computer has just unloaded player ID %d", playerid);
    SendClientMessage(forplayerid, 0xFF0000FF, string);
    return 1;
}
```

## Dobro je znati

:::note

Ovaj callback pozvat će i NPC.

:::

## Srodne Funkcije
