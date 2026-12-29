---
title: OnVehicleStreamOut
sidebar_label: OnVehicleStreamOut
description: Essa callback é chamada quando um veículo sai da área visível de um jogador.
tags: ["vehicle"]
---

## Descrição

Essa callback é chamada quando um veículo sai da área visível de um jogador.

| Nome        | Descrição                                                      |
| ----------- | -------------------------------------------------------------- |
| vehicleid   | ID do carro que saiu da área visível do jogador.               |
| forplayerid | ID do jogador cujo o carro saiu da área visível de um jogador. |

## Retornos

Esta callback não lida com retornos.

Sempre é chamada primeiro em filterscripts.

## Exemplos

```pawn
public OnVehicleStreamOut(vehicleid, forplayerid)
{
    new string[48];
    format(string, sizeof(string), "O carro de ID %d não está mais na sua área visível.", vehicleid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bom saber

<NoteNPCCallbacks />

## Funções Relacionadas
