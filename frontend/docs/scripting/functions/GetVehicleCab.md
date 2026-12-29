---
title: GetVehicleCab
sidebar_label: GetVehicleCab
description: Get the ID of the cab attached to a vehicle.
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Description

Get the ID of the cab attached to a vehicle.

| Name      | Description                              |
| --------- | ---------------------------------------- |
| vehicleid | The ID of the vehicle to get the cab of. |

## Returns

The cab's vehicle ID, or `INVALID_VEHICLE_ID` if the vehicle is invalid or no cab is attached.

## Examples

```pawn
new cabId = GetVehicleCab(vehicleid);
```

## Related Functions

- [GetVehicleTrailer](GetVehicleTrailer): Get the ID of the trailer attached to a vehicle.
