---
title: GetVehicleCab
sidebar_label: GetVehicleCab
description: Obtém o ID do cavalo mecânico anexado a um veículo.
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Obtém o ID do cavalo mecânico anexado a um veículo.

| Nome      | Descrição                                        |
| --------- | ------------------------------------------------ |
| vehicleid | O ID do veículo do qual obter o cavalo mecânico. |

## Retorno

O ID do cavalo mecânico ou `INVALID_VEHICLE_ID` se o veículo for inválido ou não houver um cavalo mecânico anexado.

## Exemplos

```pawn
new cabId = GetVehicleCab(vehicleid);
```

## Funções Relacionadas

- [GetVehicleTrailer](GetVehicleTrailer): Obtém o ID do trailer anexado a um veículo.
