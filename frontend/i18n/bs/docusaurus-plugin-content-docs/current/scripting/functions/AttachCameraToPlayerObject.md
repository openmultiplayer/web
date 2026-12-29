---
title: AttachCameraToPlayerObject
sidebar_label: AttachCameraToPlayerObject
description: Prikvači kameru igrača za player objekat.
tags: ["player", "camera"]
---

## Deskripcija

Prikvači kameru igrača za player objekat. Igrač može pomicati svoju kameru dok je prikvačena za objekat. Može se koristiti s [MovePlayerObject](MovePlayerObject) i [AttachPlayerObjectToVehicle](AttachPlayerObjectToVehicle).

| Ime            | Deskripcija                                                  |
| -------------- | ------------------------------------------------------------ |
| playerid       | ID igrača koji će imati kameru prikvačenu za player-objekat. |
| playerobjectid | ID player-objekta za kojeg želite prikvačiti kameru igrača.  |

## Returns

Ova funkcija ne returna(vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/attach", false))
    {
        new playerobject = CreatePlayerObject(playerid, 1245, 0.0, 0.0, 3.0, 0.0, 0.0, 0.0);
        AttachCameraToPlayerObject(playerid, playerobject);
        SendClientMessage(playerid, 0xFFFFFFAA, "Vasa kamera je zakacena na objekat.");
        return 1;
    }
    return 0;
}
```

## Dobro je znati

:::note

Prvo morate stvoriti player-objekt, prije nego što pokušate za to prikvačiti kameru igrača.

:::

## Srodne Funkcije

- [AttachCameraToObject](AttachCameraToObject): Prikvači kameru igrača za globalni objekat.
- [SetPlayerCameraPos](SetPlayerCameraPos): Postavi poziciju kamere igrača.
- [SetPlayerCameraLookAt](SetPlayerCameraLookAt): Postavite gdje će igračeva kamera gledati.
