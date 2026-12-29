---
title: OnPlayerStateChange
sidebar_label: OnPlayerStateChange
description: Ovaj callback je pozvan kada igrač promijeni stanje.
tags: ["player"]
---

## Deskripcija

Ovaj callback je pozvan kada igrač promijeni [stanje](../resources/playerstates). Naprimjer, kada igrač promijeni stanje votača vozila u stanje da bude na nogama (on-foot) (napustio vozilo).

| Ime      | Deskripcija                          |
| -------- | ------------------------------------ |
| playerid | ID igrača koji je promijenio stanje. |
| newstate | Igračevo novo stanje.                |
| oldstate | Igračevo prethodno stanje.           |

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

Uvijek je pozvan prvo u filterskripti.

## Primjeri

```pawn
public OnPlayerStateChange(playerid, PLAYER_STATE:newstate, PLAYER_STATE:oldstate)
{
    if (oldstate == PLAYER_STATE_ONFOOT && newstate == PLAYER_STATE_DRIVER) // Igrač ušao u vozilo kao vozač
    {
        new vehicleid = GetPlayerVehicleID(playerid);
        AddVehicleComponent(vehicleid, 1010); // Dodaje nitro na vozilo
    }
    return 1;
}
```

## Dobro je znati

:::note

Ovaj callback pozvat će i NPC.

:::

## Srodne Funkcije

- [GetPlayerState](../functions/GetPlayerState): Dobij trenutno igračevo stanje.
- [GetPlayerSpecialAction](../functions/GetPlayerSpecialAction): Dobij trenutnu igračevu specijalnu akciju (special action).
- [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction): Postavi igraču specijalnu akciju (special action).
