---
title: OnPlayerExitVehicle
sidebar_label: OnPlayerExitVehicle
description: Ovaj callback je pozvan kada igrač krene da izlazi iz vozila.
tags: ["player", "vehicle"]
---

## Deskripcija

Ovaj callback je pozvan kada igrač **krene** da izlazi iz vozila.

| Name      | Deskripcija                      |
| --------- | -------------------------------- |
| playerid  | ID igrača koji izlazi iz vozila. |
| vehicleid | ID vozila iz kojeg igrač izlazi. |

## Return-ovi

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

Uvijek je pozvana prva u filterskripti.

## Primjeri

```pawn
public OnPlayerExitVehicle(playerid, vehicleid)
{
    new string[35];
    format(string, sizeof(string), "INFO: Izlaziš iz vozila ID %i", vehicleid);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Dobro je znati

:::warning

- Nije pozvan kada igrač spadne sa bicikla ili ako je uklonjen iz vozila iz drugih namjera ili načina kao npr. korištenjem funkcije [SetPlayerPos](../functions/SetPlayerPos).
- Moraš koristiti [OnPlayerStateChange](OnPlayerStateChange) i provjeriti da li je igračevo posljednje stanje `PLAYER_STATE_DRIVER` ili `PLAYER_STATE_PASSENGER` i da li je njihovo novo stanje `PLAYER_STATE_ONFOOT`.

:::

## Srodne Funkcije

- [RemovePlayerFromVehicle](../functions/RemovePlayerFromVehicle): Izbaci igrača iz njihovog vozila.
- [GetPlayerVehicleSeat](../functions/GetPlayerVehicleSeat): Provjeri na kojem sjedištu se nalazi igrač.
