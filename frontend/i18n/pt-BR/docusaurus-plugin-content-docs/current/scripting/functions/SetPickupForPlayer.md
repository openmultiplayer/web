---
title: SetPickupForPlayer
sidebar_label: SetPickupForPlayer
description: "Ajusta o modelo, tipo e posição do pickup para um jogador específico."
tags: ["player", "pickup"]
---


<VersionWarn version='omp v1.1.0.2612' />

:::warning

Esta função ainda não foi implementada.

:::

## Descrição

Ajusta o modelo, tipo e posição do pickup para um jogador específico.

| Nome | Descrição |
| -------- | --------------------------------------------------- |
| playerid | O ID do jogador.                               |
| pickupid | O ID do pickup.                               |
| model | O [modelo](../resources/pickupids) a ser definido.         |
| tipo | O [tipo de pickup](../resources/pickuptypes) a ser definido. |
| Float:x | A coordenada x para definir o pickup.              |
| Float:y | A coordenada y para definir o pickup.              |
| Float:z | A coordenada z para definir o pickup.              |

## Retornos

Esta função sempre retorna **true**.

## Exemplos

```pawn
new g_Pickup;

public OnGameModeInit()
{
    g_Pickup = CreatePickup(1239, 1, 1686.6160, 1455.4277, 10.7705, -1);
    return 1;
}

public OnPlayerSpawn(playerid)
{
    new Float:x, Float:y, Float:z;
    GetPlayerPos(playerid, x, y, z);
    SetPickupForPlayer(playerid, g_Pickup, 1210, 2, x + 2.0, y + 2.0, z);
    return 1;
}
```
## Funções Relacionadas

- [CreatePickup](CreatePickup): Crie um pickup.
- [AddStaticPickup](AddStaticPickup): Adicione um pickup estático.
- [DestroyPickup](DestroyPickup): Destrua um pickup.
- [IsValidPickup](IsValidPickup): Verifica se um pickup é válido.
- [IsPickupStreamedIn](IsPickupStreamedIn): Verifica se um pickup foi transmitido para um jogador específico.
- [IsPickupHiddenForPlayer](IsPickupHiddenForPlayer): Verifica se um pickup está oculto para um jogador específico.
- [SetPickupPos](SetPickupPos): Define a posição de um pickup.
- [GetPickupPos](GetPickupPos): Obtém as coordenadas de um pickup.
- [SetPickupModel](SetPickupModel): Define o modelo do pickup.
- [GetPickupModel](GetPickupModel): Obtém o ID do modelo de um pickup.
- [SetPickupType](SetPickupType): Define o tipo de pickup.
- [GetPickupType](GetPickupType): Obtém o tipo de pickup.
- [SetPickupVirtualWorld](SetPickupVirtualWorld): Define o ID do mundo virtual de um pickup.
- [GetPickupVirtualWorld](GetPickupVirtualWorld): Obtém o ID do mundo virtual de um pickup.
- [ShowPickupForPlayer](ShowPickupForPlayer): Mostra um pickup para um jogador específico.
- [HidePickupForPlayer](HidePickupForPlayer): Oculta um pickup para um jogador específico.
