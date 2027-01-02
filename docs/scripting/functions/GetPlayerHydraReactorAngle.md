---
title: "GetPlayerHydraReactorAngle | open.mp"
description: "Gets the hydra reactor angle of the player's vehicle."
canonical: https://open.mp/docs/scripting/functions/GetPlayerHydraReactorAngle
language: en
---

# GetPlayerHydraReactorAngle

**warning**

This function was added in omp v1.1.0.2612 and will not work in earlier versions!

## Description

Gets the hydra reactor angle of the player's vehicle.

## Parameters

| Name | Description |
| --- | --- |
| playerid | The ID of the player. |

## Returns

The hydra reactor angle of the player's vehicle. `0` if the player does not exist or is not in a vehicle.

## Examples

```pawn
new reactorAngle = GetPlayerHydraReactorAngle(playerid);
```

## Good to know

**note**

The default value is **5000** if the angle hasn’t changed, and **0** if it is fully up. Otherwise, it seems to be returning random values.

## Related Functions

-   [GetVehicleHydraReactorAngle](https://open.mp/docs/scripting/functions/GetVehicleHydraReactorAngle): Gets the hydra reactor angle of the vehicle.
