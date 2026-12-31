---
title: GetVehicleTower
sidebar_label: GetVehicleTower
description: "Obtenha o ID da cabine acoplada a um veículo."
tags: ["vehicle"]
---


:::warning

Esta função está obsoleta. Consulte [GetVehicleCab](GetVehicleCab).

:::

## Descrição

Obtenha o ID da cabine acoplada a um veículo.

| Nome | Descrição |
| --------- | ---------------------------------------- |
| vehicleid | O ID do veículo para o qual obter a cabine. |

## Retornos

O ID do cavalo mecânico ou `INVALID_VEHICLE_ID` se o veículo for inválido ou não houver um cavalo mecânico anexado.

## Exemplos

```pawn
new cabId = GetVehicleTower(vehicleid);
```
## Funções Relacionadas

- [GetVehicleTrailer](GetVehicleTrailer): Obtenha o ID do trailer acoplado a um veículo.
