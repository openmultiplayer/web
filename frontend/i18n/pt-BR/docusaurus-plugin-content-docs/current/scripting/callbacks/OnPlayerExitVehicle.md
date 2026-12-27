---
title: OnPlayerExitVehicle
sidebar_label: OnPlayerExitVehicle
description: Esta callback é chamada quando um jogador sai do veículo.
tags: ["player", "vehicle"]
---

## Descrição

Esta callback é chamada quando um jogador sai do veículo.

| Nome      | Descrição                                   |
| --------- | ------------------------------------------- |
| playerid  | O ID do jogador que esta saindo do veículo. |
| vehicleid | O ID do veículo que o jogador está saindo.  |

## Retorno

Esta callback não lida com retornos.

Sempre é chamada primeiro em filterscripts.

## Exemplos

```pawn
public OnPlayerExitVehicle(playerid, vehicleid)
{
    new string[35];
    format(string, sizeof(string), "INFO: Você está saindo do veículo %i", vehicleid);
    SendClientMessage(playerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bom saber

:::warning

- Não é chamada quando o jogador cai de uma bicicleta ou é removido do veículo por outros meios como o uso do [SetPlayerPos](../functions/SetPlayerPos).
- Você deve usar [OnPlayerStateChange](OnPlayerStateChange) e checar se o antigo estado é `PLAYER_STATE_DRIVER` ou `PLAYER_STATE_PASSENGER` e se o novo estado é `PLAYER_STATE_ONFOOT`.

:::

## Callbacks Relacionadas

As seguintes Callbacks também podem ser úteis, pois estão relacionadas a esta Callback.

- [OnPlayerEnterVehicle](OnPlayerEnterVehicle): Chamado quando um jogador começa a entrar em um veículo.
- [OnPlayerStateChange](OnPlayerStateChange): Chamado quando um jogador muda de estado.

## Funções Relacionadas

As seguintes funções podem ser úteis, pois estão relacionadas a esta callback.

- [RemovePlayerFromVehicle](../functions/RemovePlayerFromVehicle): Tira o jogador do veículo.
- [GetPlayerVehicleSeat](../functions/GetPlayerVehicleSeat): Verifica que assento o jogador está.
