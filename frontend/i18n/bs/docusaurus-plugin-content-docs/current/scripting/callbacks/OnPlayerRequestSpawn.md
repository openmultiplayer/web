---
title: OnPlayerRequestSpawn
sidebar_label: OnPlayerRequestSpawn
description: Pozvano kada igrač pokuša da se spawnuje (stvori) preko selekcije klase bilo pritiskom SHIFT tipke ili klikom na 'Spawn' dugme.
tags: ["player", "class"]
---

## Deskripcija

Pozvano kada igrač pokuša da se spawnuje (stvori) preko selekcije klase bilo pritiskom SHIFT tipke ili klikom na 'Spawn' dugme.

| Ime      | Deskripcija                                         |
| -------- | --------------------------------------------------- |
| playerid | ID igrača koji je zatražio da se spawnuje (stvori). |

## Returns

Uvijek je pozvan prvi u filterskripti tako da return-ovanje **0** ovdje će blokirati da ga ostale skripte vide.

## Primjeri

```pawn
public OnPlayerRequestSpawn(playerid)
{
    if (!IsPlayerAdmin(playerid))
    {
        SendClientMessage(playerid, -1, "You may not spawn.");
        return 0;
    }
    return 1;
}
```

## Dobro je znati

:::note

Ovaj callback pozvat će i NPC.

:::

:::tip

Kako biste spriječili da se igrači spawnaju (stvore) sa određenim klasama, zadnja viđena klasa mora biti sačuvana u varijabli u [OnPlayerRequestClass](OnPlayerRequestClass).

:::

## Srodne Funkcije
