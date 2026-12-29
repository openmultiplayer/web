---
title: OnPlayerText
description: Se llama cuando un jugador envía un mensaje en el chat.
tags: ["player"]
---

## Descripción

Se llama cuando un jugador envía un mensaje en el chat.

| Nombre   | Descripción                              |
| -------- | ---------------------------------------- |
| playerid | El ID del jugador que escribió el texto. |
| text[]   | El texto que escribió el jugador.        |

## Devoluciones

Retornar **0** en esta callback evitará que el texto escrito se muestre en el chat.

**0** - Prevendrá a otros filterscripts de recibir este callback.

**1** - Indica que este callback será pasado al siguiente filterscript.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnPlayerText(playerid, text[])
{
    new pText[144];
    format(pText, sizeof (pText), "(%d) %s", playerid, text);
    SendPlayerMessageToAll(playerid, pText);
    return 0; // ignora el texto predeterminado y envía el personalizado
}
```

## Conviene saber

<NoteNPCCallbacksES />

## Callbacks Relacionados

Los siguientes callbacks pueden ser útiles, ya que están relacionados de alguna forma u otra con OnPlayerText:

- [OnPlayerCommandText](OnPlayerCommandText): Llamado cuando el jugador envia un texto que empieza con el caracter '/'.

## Funciones Relacionadas

Las siguientes funciones pueden ser útiles, ya que están relacionadas de alguna forma u otra con OnPlayerText:

- [SendPlayerMessageToPlayer](../functions/SendPlayerMessageToPlayer): Obliga a un jugador a enviar mensajes de texto para un jugador.
- [SendPlayerMessageToAll](../functions/SendPlayerMessageToAll): Obliga a un jugador a enviar texto para todos los jugadores.
