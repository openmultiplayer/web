---
title: AddStaticVehicle
sidebar_label: AddStaticVehicle
description: Adiciona um veículo 'fixo' (modelos são pré-carregados para os jogadores) ao gamemode.
tags: ["vehicle"]
---

## Descrição

Adiciona um veículo 'fixo' (modelos são pré-carregados para os jogadores) ao gamemode.

| Name                                  | Descrição                                  |
| ------------------------------------- | ------------------------------------------ |
| [modelid](../resources/vehicleid)     | O ID do modelo para o veículo.                |
| Float:spawn_X                         | A coordenada-X para o veículo.             |
| Float:spawn_Y                         | A coordenada-Y para o veículo.             |
| Float:spawn_Z                         | A coordenada-Z para o veículo.             |
| Float:z_angle                         | Direção do veículo - Ângulo.               |
| [color1](../resources/vehiclecolorid) | O ID da cor primária. -1 para aleatório.   |
| [color2](../resources/vehiclecolorid) | O ID da cor secundária. -1 para aleatório. |

## Retorno

O ID do veículo criado (entre 1 e `MAX_VEHICLES`).

**INVALID_VEHICLE_ID (65535)** caso o veículo não tenha sido criado (limite de veículos alcançado ou modelo inválido).

## Exemplos

```pawn
public OnGameModeInit()
{
    // Adiciona um Hydra ao jogo
    AddStaticVehicle(520, 2109.1763, 1503.0453, 32.2887, 82.2873, 0, 1);

    return 1;
}
```

## Funções Relacionadas

- [AddStaticVehicleEx](AddStaticVehicleEx): Adiciona um veículo fixo com tempo de respawn específico.
- [CreateVehicle](CreateVehicle): Cria um veículo.
- [DestroyVehicle](DestroyVehicle): Destrói um veículo.

## Callbacks Relacionadas

- [OnVehicleSpawn](../callbacks/OnVehicleSpawn): Chamada quando um veículo reaparece.
- [OnVehicleSirenStateChange](../callbacks/OnVehicleSirenStateChange): Chamando quando um veículo alterna a sirene ligada/desligada.

## Recursos relacionados

- [Vehicle Models](../resources/vehicleid): Lista abrangente de todos os modelos de veículos disponíveis no jogo.
- [Vehicle Colour IDs](../resources/vehiclecolorid): Lista de todos os IDs de cores de veículos.
