---
title: SetPlayerPickupVirtualWorld
sidebar_label: SetPlayerPickupVirtualWorld
description: "Define o ID do mundo virtual de um player-pickup."
tags: ["player", "pickup", "playerpickup"]
---


<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Define o ID do mundo virtual de um player-pickup.

| Nome | Descrição |
| ------------ | ---------------------------- |
| playerid | O ID do jogador.        |
| pickupid | O ID do player-pickup. |
| virtualWorld | O ID do mundo virtual para definir. |

## Retornos

Esta função sempre retorna **true**.

## Exemplos

```pawn
new PlayerPickup[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    PlayerPickup[playerid] = CreatePlayerPickup(playerid, 1242, 1, 2010.0979, 1222.0642, 10.8206, 20);

    SetPlayerPickupVirtualWorld(playerid, PlayerPickup[playerid], 10);
    return 1;
}
```
## Funções Relacionadas

- [CreatePlayerPickup](CreatePlayerPickup): Cria um pickup que ficará visível para apenas um jogador.
- [DestroyPlayerPickup](DestroyPlayerPickup): Destrua um player-pickup.
- [IsValidPlayerPickup](IsValidPlayerPickup): Verifica se o player-pickup é válido.
- [IsPlayerPickupStreamedIn](IsPlayerPickupStreamedIn): verifica se um player-pickup foi transmitido para o jogador.
- [SetPlayerPickupPos](SetPlayerPickupPos): Define a posição de um player-pickup.
- [GetPlayerPickupPos](GetPlayerPickupPos): Obtém as coordenadas de um player-pickup.
- [SetPlayerPickupModel](SetPlayerPickupModel): Define o modelo de um player-pickup.
- [GetPlayerPickupModel](GetPlayerPickupModel): Obtém o ID do modelo de um player-pickup.
- [SetPlayerPickupType](SetPlayerPickupType): Define o tipo do player-pickup.
- [GetPlayerPickupType](GetPlayerPickupType): Obtém o tipo de pickup do jogador.
- [GetPlayerPickupVirtualWorld](GetPlayerPickupVirtualWorld): Obtém o ID do mundo virtual de um player-pickup.
