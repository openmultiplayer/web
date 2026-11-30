---
title: OnPlayerConnect
sidebar_label: OnPlayerConnect
description: Ovaj callback je pozvan kada se igrač konektovao na server.
tags: ["player"]
---

## Deskripcija

Ovaj callback je pozvan kada se igrač konektovao na server.

| Ime      | Deskripcija                   |
| -------- | ----------------------------- |
| playerid | ID igrača koji se konektovao. |

## Returns

**0** - Spriječiti će da druge filterskripte primaju ovaj callback.

**1** - Označava da će ovaj callback biti proslijeđen do sljedeće filterskripte.

Uvijek je pozvana prva u filterskripti.

## Primjeri

```pawn
public OnPlayerConnect(playerid)
{
    new
        string[64],
        playerName[MAX_PLAYER_NAME];

    GetPlayerName(playerid, playerName, MAX_PLAYER_NAME);
    format(string, sizeof string, "%s je usao na server. Dobrodosao!", playerName);
    SendClientMessageToAll(0xFFFFFFAA, string);
    return 1;
}
```

## Dobro je znati

:::note

Ovaj callback pozvat će i NPC.

:::

## Srodne Funkcije
