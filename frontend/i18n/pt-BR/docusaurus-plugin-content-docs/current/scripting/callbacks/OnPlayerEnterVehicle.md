---
title: OnPlayerEnterVehicle
sidebar_label: OnPlayerEnterVehicle
description: Esta callback é chamada quando um jogador começa a entrar em um veículo, isso significa que o jogador não está no veículo ainda quando esta callback é chamada.
tags: ["player", "vehicle"]
---

## Descrição

Esta callback é chamada quando um jogador **começa** a entrar em um veículo, isso significa que o jogador não está no veículo ainda quando esta callback é chamada.

| Nome        | Descrição                                             |
| ----------- | ----------------------------------------------------- |
| playerid    | O ID do jogador que está tentando entra no veículo.   |
| vehicleid   | O ID do veículo que o jogador está tentando entrar.   |
| ispassenger | 0 se entrar como piloto. 1 se entrar como passageiro. |

## Retorno

Esta callback não lida com retornos.

Sempre é chamada primeiro em filterscripts.

## Exemplo

```pawn
public OnPlayerEnterVehicle(playerid, vehicleid, ispassenger)
{
    new string[128];
    format(string, sizeof(string), "Você está entrando no veículo de id %i", vehicleid);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bom saber

:::note

- Esta callback é chamada quando um jogador **começa** a entrar em um veículo, não quando ele entram nele. Veja [OnPlayerStateChange](OnPlayerStateChange).
- Esta callback ainda é chamada se o jogador for impedido de entrar no veículo.

:::

## Callbacks Relacionadas

As seguintes Callbacks também podem ser úteis, pois estão relacionadas a esta Callback.

- [OnPlayerExitVehicle](OnPlayerExitVehicle): Chamado quando um jogador deixa o veículo.
- [OnPlayerStateChange](OnPlayerStateChange): Chamado quando um jogador muda de estado.

## Funções Relacionadas

As seguintes funções podem ser úteis, pois estão relacionadas a esta callback.

- [PutPlayerInVehicle](../functions/PutPlayerInVehicle): Coloca um jogador em um veículo.
- [GetPlayerVehicleSeat](../functions/GetPlayerVehicleSeat): Verifica qual assento o jogador está.
