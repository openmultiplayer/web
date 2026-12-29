---
title: SetVehicleParamsSirenState
sidebar_label: SetVehicleParamsSirenState
description: Turn the siren for a vehicle on or off.
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Description

Turn the siren for a vehicle on or off.

## Returns

Returns `true` if the operation was successful, `false` otherwise.

## Parameters

| Name         | Description                   |
| ------------ | ----------------------------- |
| vehicleid    | The ID of the vehicle.        |
| bool:enabled | **true**: On - **false**: Off |

## Examples

```pawn
SetVehicleParamsSirenState(vehicleid, true);
```

## Related Functions

- [GetVehicleParamsSirenState](GetVehicleParamsSirenState): Returns a vehicle's siren state (on/off).
- [GetVehicleSirenState](GetVehicleSirenState): Gets the siren state of the vehicle.
- [GetPlayerSirenState](GetPlayerSirenState): Gets the siren state of the player's vehicle.
