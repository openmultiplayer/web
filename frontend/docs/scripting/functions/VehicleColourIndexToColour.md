---
title: VehicleColourIndexToColour
sidebar_label: VehicleColourIndexToColour
description: Convert a car colour index to a HEX colour (RGBA).
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Description

Convert a car colour index to a HEX colour (RGBA).

## Returns

The colour (RGBA) for the specified colour index.

## Parameters

| Name         | Description                                    |
| ------------ | ---------------------------------------------- |
| index        | [Vehicle colour](../resources/vehiclecolorid). |
| alpha = 0xFF | Alpha channel.                                 |

## Examples

```pawn
new colour = VehicleColourIndexToColour(3, 0xFF);
```

## Related Functions

- [GetRandomVehicleColourPair](GetRandomVehicleColourPair): Get random colour indexes that are valid for the given vehicle model.
- [GetVehicleColours](GetVehicleColours): Gets the vehicle colours.
