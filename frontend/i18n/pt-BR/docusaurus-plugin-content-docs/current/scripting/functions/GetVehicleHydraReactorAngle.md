---
title: GetVehicleHydraReactorAngle
sidebar_label: GetVehicleHydraReactorAngle
description: Obtém o ângulo do reator do hydra do veículo.
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Obtém o ângulo do reator do hydra do veículo.

## Parâmetros

| Name      | Description      |
| --------- | ---------------- |
| vehicleid | O ID do veículo. |

## Retornos

O ângulo do reator do Hydra. Retorna `0` se o veículo não existir.

## Exemplos

```pawn
new reactorAngle = GetVehicleHydraReactorAngle(vehicleid);
```

## Funções Relacionadas

- [GetPlayerHydraReactorAngle](GetPlayerHydraReactorAngle): Obtém o ângulo do reator do hydra do jogador.
