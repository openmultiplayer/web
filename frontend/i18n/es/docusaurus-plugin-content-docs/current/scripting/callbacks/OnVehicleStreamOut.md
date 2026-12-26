---
title: OnVehicleStreamOut
description: Este callback se llama cuando un vehículo es dejado de cargar (deja de ser visible) por el cliente de un jugador.
tags: ["vehicle"]
---

## Descripción

Este callback se llama cuando un vehículo es dejado de cargar (deja de ser visible) por el cliente de un jugador.

| Nombre      | Descripción                                       |
| ----------- | ------------------------------------------------- |
| vehicleid   | El ID del vehículo que es dejado de cargar.       |
| forplayerid | El ID del jugador que dejó de cargar el vehículo. |

## Devoluciones

Este callback no controla devoluciones.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnVehicleStreamOut(vehicleid, forplayerid)
{
    new string[48];
    format(string, sizeof(string), "Tu cliente dejó de cargar el vehículo %d", vehicleid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Conviene saber

<NoteNPCCallbacksES />

## Callbacks Relacionados

- [OnVehicleStreamIn](OnVehicleStreamIn): Llamado cuando un vehiculo es "cargado" para un jugador.
- [OnPlayerStreamIn](OnPlayerStreamIn): Llamado cuando un jugador es "cargado" para otro jugador.
- [OnPlayerStreamOut](OnPlayerStreamOut): Llamado cuando un jugador es "descargado" para otro jugador.

## Funciones Relacionadas
