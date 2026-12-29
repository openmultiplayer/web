---
title: GetPlayerHydraReactorAngle
sidebar_label: GetPlayerHydraReactorAngle
description: Obtém o ângulo do reator do hydra do veículo do jogador.
tags: ["player", "vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Obtém o ângulo do reator do hydra do veículo do jogador.

## Parâmetros

| Name     | Description      |
| -------- | ---------------- |
| playerid | O ID do jogador. |

## Retornos

O ângulo do reator do Hydra do jogador. Retorna `0` se o jogador não existir ou não estiver em um veículo.

## Exemplos

```pawn
new reactorAngle = GetPlayerHydraReactorAngle(playerid);
```

## Funções Relacionadas

- [GetVehicleHydraReactorAngle](GetVehicleHydraReactorAngle): Obtém o ângulo do reator do hydra do veículo.
