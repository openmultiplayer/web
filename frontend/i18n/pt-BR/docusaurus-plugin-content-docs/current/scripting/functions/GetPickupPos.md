---
title: GetPickupPos
sidebar_label: GetPickupPos
description: "Obtém as coordenadas de um pickup."
tags: ["pickup"]
---


<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Obtém as coordenadas de um pickup.

| Nome | Descrição |
| -------- | ------------------------------------------------------------------------- |
| pickupid | O ID do pickup para obter a posição.                              |
| &Float:x | Uma variável float na qual armazenar a coordenada x, passada por referência. |
| &Float:y | Uma variável float na qual armazenar a coordenada y, passada por referência. |
| &Float:z | Uma variável float na qual armazenar a coordenada z, passada por referência. |

## Retornos

**true** – A função foi executada com sucesso.

**false** - Falha na execução da função. A retirada especificada não existe.

## Exemplos

```pawn
new g_Pickup;

public OnGameModeInit()
{
    g_Pickup = CreatePickup(1239, 1, 1686.6160, 1455.4277, 10.7705, -1);

    new
        Float:x,
        Float:y,
        Float:z;

    GetPickupPos(g_Pickup, x, y, z);
    // x = 1686.6160
    // y = 1455.4277
    // z = 10.7705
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
- [SetPickupModel](SetPickupModel): Define o modelo do pickup.
- [GetPickupModel](GetPickupModel): Obtém o ID do modelo de um pickup.
- [SetPickupType](SetPickupType): Define o tipo de pickup.
- [GetPickupType](GetPickupType): Obtém o tipo de pickup.
- [SetPickupVirtualWorld](SetPickupVirtualWorld): Define o ID do mundo virtual de um pickup.
- [GetPickupVirtualWorld](GetPickupVirtualWorld): Obtém o ID do mundo virtual de um pickup.
- [ShowPickupForPlayer](ShowPickupForPlayer): Mostra um pickup para um jogador específico.
- [HidePickupForPlayer](HidePickupForPlayer): Oculta um pickup para um jogador específico.
- [SetPickupForPlayer](SetPickupForPlayer): Ajusta o modelo, tipo e posição do pickup para um jogador específico.
