---
title: OnActorStreamOut
description: Este callback se llama cuando un actor se deja de cargar (se hace invisible) por el cliente de un jugador.
tags: ["actor"]
---

<VersionWarnES name='callback' version='SA-MP 0.3.7' />

## Descripción

Este callback se llama cuando un actor se deja de transmitir por el cliente de un jugador.

| Nombre      | Descripción                                                 |
| ----------- | ----------------------------------------------------------- |
| actorid     | El ID del actor que dejó de ser transmitido por el jugador. |
| forplayerid | El ID del jugador que dejó de transmitir al actor.          |

## Devoluciones

Este callback no controla devoluciones.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnActorStreamOut(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "El actor %d dejó de ser transmitido a tu jugador.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Conviene saber

<NoteNPCCallbacksES />

## Funciones Relacionadas

Los siguientes callbacks pueden ser útiles, ya que están relacionados de alguna forma u otra con OnActorStreamOut:

- [OnActorStreamIn](OnActorStreamIn): Este callback es llamado cuando un actor se transmite (se vuelve visible) por el cliente de un jugador.
