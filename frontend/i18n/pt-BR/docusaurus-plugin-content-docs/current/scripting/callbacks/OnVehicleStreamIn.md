---
title: OnVehicleStreamIn
sidebar_label: OnVehicleStreamIn
description: Essa callback é chamada quando um veículo entra na área visível de um jogador.
tags: ["vehicle"]
---

## Descrição

Essa callback é chamada quando um veículo entra na área visível de um jogador.

| Nome        | Descrição                                                       |
| ----------- | --------------------------------------------------------------- |
| vehicleid   | ID do veículo que acabara de entrar na área visível do jogador. |
| forplayerid | ID do jogador cujo o carro entrou na área visível do jogador.   |

## Retornos

Esta callback não lida com retornos.

Sempre é chamada primeiro em filterscripts.

## Exemplos

```pawn
public OnVehicleStreamIn(vehicleid, forplayerid)
{
    new string[32];
    format(string, sizeof(string), " Você agora pode ver o veículo de ID %d.", vehicleid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bom saber

<NoteNPCCallbacks />

## Funções Relacionadas
