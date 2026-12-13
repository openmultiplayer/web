---
title: OnObjectMoved
description: Este callback se llama cuando un objeto es movido después de usar MoveObject (cuando este termina de moverse).
tags: ["object"]
---

## Descripción

Este callback se llama cuando un objeto es movido después de usar MoveObject (cuando este termina de moverse).

| Nombre   | Descripción                      |
| -------- | -------------------------------- |
| objectid | El ID del objeto que fue movido. |

## Devoluciones

Este callback no controla devoluciones.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnObjectMoved(objectid)
{
    printf("El objeto %d finalizó su movimiento.", objectid);
    return 1;
}
```

## Conviene saber

:::note

SetObjectPos no funciona cuando es usado en este callback. Para solucionarlo, vuelva a crear el objeto.

:::

## Funciones Relacionadas

- [MoveObject](../functions/MoveObject): Mover un objeto.
- [MovePlayerObject](../functions/MovePlayerObject): Mover un objeto de jugador.
- [IsObjectMoving](../functions/IsObjectMoving): Chequear si el objeto está moviéndose.
- [StopObject](../functions/StopObject): Para el movimiento de un objeto.
- [OnPlayerObjectMoved](OnPlayerObjectMoved): Se llama cuando un objeto de jugador deja de moverse.
