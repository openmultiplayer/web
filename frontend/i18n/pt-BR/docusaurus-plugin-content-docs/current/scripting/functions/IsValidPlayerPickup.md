---
title: IsValidPlayerPickup
sidebar_label: IsValidPlayerPickup
description: "Verifica se um player-pickup é válido."
tags: ["player", "pickup", "playerpickup"]
---


<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Verifica se um player-pickup é válido.

| Nome | Descrição |
| -------- | ------------------------------------- |
| playerid | O ID do jogador.                 |
| pickupid | O ID do player-pickup a ser verificado. |

## Retornos

Esta função retorna **true** se a seleção do jogador for válida ou **false** se não for.

## Exemplos

```pawn
new PlayerPickup[MAX_PLAYERS]; // Crie uma variável para armazenar o ID de coleta do jogador

public OnPlayerConnect(playerid)
{
    PlayerPickup[playerid] = CreatePlayerPickup(playerid, 1242, 2, 2010.0979, 1222.0642, 10.8206, -1);
    // Crie um coletor de armadura e armazene o ID em 'PlayerPickup[playerid]'

    if (IsValidPlayerPickup(playerid, PlayerPickup[playerid]))
    {
        // Faça alguma coisa
    }
    return 1;
}
```
## Funções Relacionadas

- [CreatePlayerPickup](CreatePlayerPickup): Cria um pickup que ficará visível para apenas um jogador.
- [DestroyPlayerPickup](DestroyPlayerPickup): Destrua um player-pickup.
- [IsPlayerPickupStreamedIn](IsPlayerPickupStreamedIn): Verifica se um player-pickup foi transmitido para o jogador.
- [SetPlayerPickupPos](SetPlayerPickupPos): Define a posição de um player-pickup.
- [GetPlayerPickupPos](GetPlayerPickupPos): Obtém as coordenadas de um player-pickup.
- [SetPlayerPickupModel](SetPlayerPickupModel): Define o modelo de um player-pickup.
- [GetPlayerPickupModel](GetPlayerPickupModel): Obtém o ID do modelo de um player-pickup.
- [SetPlayerPickupType](SetPlayerPickupType): Define o tipo do player-pickup.
- [GetPlayerPickupType](GetPlayerPickupType): Obtém o tipo de pickup do jogador.
- [SetPlayerPickupVirtualWorld](SetPlayerPickupVirtualWorld): Define o ID do mundo virtual de um player-pickup.
- [GetPlayerPickupVirtualWorld](GetPlayerPickupVirtualWorld): Obtém o ID do mundo virtual de um player-pickup.
