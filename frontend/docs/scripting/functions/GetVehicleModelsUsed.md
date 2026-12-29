---
title: GetVehicleModelsUsed
sidebar_label: GetVehicleModelsUsed
description: Get the number of used vehicle models on the server.
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Description

Get the number of used vehicle models on the server.

## Returns

The number of different vehicle models in use on the server.

## Examples

```pawn
public OnGameModeInit()
{
    printf("Used vehicle models: %d", GetVehicleModelsUsed());
}
```

## Related Functions

- [GetVehicleModelCount](GetVehicleModelCount): Gets the model count of a vehicle model.
