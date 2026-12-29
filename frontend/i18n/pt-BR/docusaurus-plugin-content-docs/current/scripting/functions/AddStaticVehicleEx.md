---
title: AddStaticVehicleEx
sidebar_label: AddStaticVehicleEx
description: Adiciona um veículo 'fixo' (modelos são pré-carregados para os jogadores) ao gamemode.
tags: ["vehicle"]
---

## Descrição

Adiciona um veículo 'fixo' (modelos são pré-carregados para os jogadores) ao gamemode. Diferente do [AddStaticVehicle](AddStaticVehicle) numa única maneira: permite re-spawnar após um tempo, quando o veículo estiver sem condutor.

| Nome                                  | Descrição                                                                                                                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [modelid](../resources/vehicleid)     | O ID do modelo para o veículo.                                                                                                                                       |
| Float:spawn_X                         | A coordenada-X para o veículo.                                                                                                                                    |
| Float:spawn_Y                         | A coordenada-Y para o veículo.                                                                                                                                    |
| Float:spawn_Z                         | A coordenada-Z para o veículo.                                                                                                                                    |
| Float:z_angle                         | Direção do veículo - Ângulo.                                                                                                                                      |
| [color1](../resources/vehiclecolorid) | O ID da cor primária. -1 para aleatório.                                                                                                                          |
| [color2](../resources/vehiclecolorid) | O ID da cor secundária. -1 para aleatório.                                                                                                                        |
| respawn_delay                         | O delay em segundos, em que o carro pode permanecer sem condutor antes de re-spawnar.                                                                             |
| addsiren                              | Adicionado na 0.3.7; Não irá funcionar em versões anteriores. Tem um valor padrão de 0. Permite que o veículo tenha uma sirene, desde que o veículo tenha buzina. |

## Retorno

O ID do veículo criado (1 - `MAX_VEHICLES`).

**INVALID_VEHICLE_ID (65535)** caso o veículo não tenha sido criado (limite de veículos alcançado ou modelo inválido).

## Exemplos

```pawn
public OnGameModeInit()
{
    // Adiciona um Hydra (520) ao jogo, que irá re-spawnar 15 segundos após ser deixado.
    AddStaticVehicleEx(520, 2109.1763, 1503.0453, 32.2887, 82.2873, -1, -1, 15);

    return 1;
}
```

## Funções Relacionadas

- [AddStaticVehicle](AddStaticVehicle): Adiciona um veículo fixo.
- [CreateVehicle](CreateVehicle): Cria um veículo.

## Callbacks Relacionadas

- [OnVehicleSpawn](../callbacks/OnVehicleSpawn): Chamada quando um veículo reaparece.
- [OnVehicleSirenStateChange](../callbacks/OnVehicleSirenStateChange): Chamando quando um veículo alterna a sirene ligada/desligada.

## Recursos relacionados

- [Vehicle Models](../resources/vehicleid): Lista abrangente de todos os modelos de veículos disponíveis no jogo.
- [Vehicle Colour IDs](../resources/vehiclecolorid): Lista de todos os IDs de cores de veículos.
