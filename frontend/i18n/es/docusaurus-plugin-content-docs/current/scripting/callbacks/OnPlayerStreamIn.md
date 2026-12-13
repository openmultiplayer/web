---
title: OnPlayerStreamIn
description: Este callback se llama cuando un jugador es cargado (se hace visible) por el cliente de otros jugadores.
tags: ["player"]
---

## Descripción

Este callback se llama cuando un jugador es cargado (se hace visible) por el cliente de otros jugadores.

| Nombre      | Descripción                                  |
| ----------- | -------------------------------------------- |
| playerid    | El ID del jugador que fue cargado.           |
| forplayerid | El ID del jugador que cargó al otro jugador. |

## Devoluciones

Este callback no controla devoluciones.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnPlayerStreamIn(playerid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "El jugador %d se cargó en tu cliente.", playerid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Conviene saber

<NoteNPCCallbacksES />

## Funciones Relacionadas

- [OnPlayerStreamOut](OnPlayerStreamOut): Llamado cuando un jugador es "descargado" para otro jugador.
- [OnVehicleStreamIn](OnVehicleStreamIn): Llamado cuando un vehiculo es "cargado" para un jugador.
