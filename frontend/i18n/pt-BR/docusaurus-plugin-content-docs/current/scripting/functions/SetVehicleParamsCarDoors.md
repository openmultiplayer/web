---
title: SetVehicleParamsCarDoors
sidebar_label: SetVehicleParamsCarDoors
description: Permite abrir e fechar as portas de um veículo.
tags: ["vehicle"]
---

<VersionWarn version='SA-MP 0.3.7' />

## Descrição

Permite abrir e fechar as portas de um veículo.

| Nome      | Descrição                                                                                 |
| --------- | ----------------------------------------------------------------------------------------- |
| vehicleid | O ID do veículo a definir o estado da porta.                                              |
| driver    | O estado da porta do motorista. **1** para abrir, **0** para fechar.                      |
| passenger | O estado da porta do passageiro. **1** para abrir, **0** para fechar.                     |
| backleft  | O estado da porta traseira esquerda (se disponível). **1** para abrir, **0** para fechar. |
| backright | O estado da porta traseira direita (se disponível). **1** para abrir, **0** para fechar.  |

## Retorno

**true** - A função foi executada com sucesso.

**false** - A função falhou porque o veículo não existe.

## Funções Relacionadas

- [GetVehicleParamsCarDoors](GetVehicleParamsCarDoors): Retorna o estado atual das portas de um veículo.
- [SetVehicleParamsCarWindows](SetVehicleParamsCarWindows): Permite abrir e fechar as janelas de um veículo.
- [GetVehicleParamsCarWindows](GetVehicleParamsCarWindows): Retorna o estado atual das janelas de um veículo.
