---
title: OnVehicleStreamIn
description: Se llama cuando un vehículo es cargado (se hace visible) en el cliente de un jugador.
tags: ["vehicle"]
---

## Descripción

Se llama cuando un vehículo es cargado (se hace visible) en el cliente de un jugador.

| Nombre      | Descripción                                         |
| ----------- | --------------------------------------------------- |
| vehicleid   | El ID del vehículo que fue cargado para el jugador. |
| forplayerid | El ID del jugador por el que se cargó el vehículo.  |

## Devoluciones

Este callback no controla devoluciones.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnVehicleStreamIn(vehicleid, forplayerid)
{
    new string[32];
    format(string, sizeof(string), "Ahora podés ver el vehículo %d.", vehicleid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Conviene saber

<NoteNPCCallbacksES />

## Callbacks Relacionados

- [OnVehicleStreamOut](OnVehicleStreamOut): Llamado cuando un vehiculo es "descargado" para un jugador.
- [OnPlayerStreamIn](OnPlayerStreamIn): Llamado cuando un jugador es "cargado" para otro jugador.
- [OnPlayerStreamOut](OnPlayerStreamOut): Llamado cuando un jugador es "descargado" para otro jugador.

## Funciones Relacionadas
