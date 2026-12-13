---
title: OnPlayerStateChange
description: Este callback se llama cuando un jugador cambia de estado.
tags: ["player"]
---

## Description

Este callback se llama cuando un jugador cambia de [estado](../resources/playerstates). Por ejemplo, cuando pasa de ser conductor a estár a pie (bajándose de vehículo).

| Nombre   | Descripción                             |
| -------- | --------------------------------------- |
| playerid | El ID del jugador que cambió de estado. |
| newstate | El nuevo estado del jugador.            |
| oldstate | El estado anterior del jugador.         |

## Devoluciones

Este callback no controla devoluciones.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnPlayerStateChange(playerid, PLAYER_STATE:newstate, PLAYER_STATE:oldstate)
{
    if (oldstate == PLAYER_STATE_ONFOOT && newstate == PLAYER_STATE_DRIVER) // El jugador entró a un vehículo como conductor
    {
        new vehicleid = GetPlayerVehicleID(playerid);
        AddVehicleComponent(vehicleid, 1010); //Añadir nitro al vehículo
    }
    return 1;
}
```

## Conviene saber

<NoteNPCCallbacksES />

## Funciones Relacionadas

- [GetPlayerState](../functions/GetPlayerState): Obtener el estado actual de un jugador.
- [GetPlayerSpecialAction](../functions/GetPlayerSpecialAction): Obtener la acción especial actual de un jugador.
- [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction): Establecer una acción especial a un jugador.
