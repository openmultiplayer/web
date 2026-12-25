---
title: GetPlayerSurfingPlayerObjectID
sidebar_label: GetPlayerSurfingPlayerObjectID
description: "Retorna o ID do objeto do jogador em que o jogador está surfando."
tags: ["player", "object", "playerobject"]
---


<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Retorna o ID do objeto do jogador em que o jogador está surfando.

| Nome     | Descrição                           |
| -------- | ----------------------------------- |
| playerid | O ID do jogador surfando no objeto |

## Retornos

O ID do objeto em movimento em que o jogador está surfando. Se o jogador não estiver surfando em um objeto em movimento, ele retornará INVALID_OBJECT_ID

## Exemplos

```pawn
/* quando o jogador digitar 'objectsurfing' na caixa de bate-papo, ele verá isso. */
public OnPlayerText(playerid, text[])
{
    if (strcmp(text, "objectsurfing", true) == 0)
    {
        new
            szMessage[46];

        format(szMessage, sizeof(szMessage), "You're surfing on object #%d.", GetPlayerSurfingPlayerObjectID(playerid));
        SendClientMessage(playerid, 0xA9C4E4FF, szMessage);
    }
    return 0;
}
```
## Funções Relacionadas

- [GetPlayerSurfingObjectID](GetPlayerSurfingObjectID): Obtenha o ID do objeto em que o jogador está surfando.
- [GetPlayerSurfingVehicleID](GetPlayerSurfingVehicleID): Obtenha o ID do veículo em que o jogador está surfando (em cima do teto).
- [GetPlayerSurfingOffsets](GetPlayerSurfingOffsets): Obtém os deslocamentos de surf de um jogador.
