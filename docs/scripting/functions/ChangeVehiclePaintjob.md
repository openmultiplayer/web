---
title: "ChangeVehiclePaintjob | open.mp"
description: "Change a vehicle's paintjob."
canonical: https://open.mp/docs/scripting/functions/ChangeVehiclePaintjob
language: en
---

# ChangeVehiclePaintjob

## Description

Change a vehicle's paintjob (for plain colors see [ChangeVehicleColor](https://open.mp/docs/scripting/functions/ChangeVehicleColor)).

| Name | Description |
| --- | --- |
| vehicleid | The ID of the vehicle to change the paintjob of. |
| paintjob | The ID of the [paintjob](https://open.mp/docs/scripting/resources/paintjobs) to apply. Use 3 to remove a paintjob. |

## Returns

This function always returns **true** (success), even if the vehicle passed is not created.

## Examples

```pawn
new rand = random(3); // Will either be 0 1 or 2 (all valid)
new vehicleid = GetPlayerVehicleID(playerid);

ChangeVehicleColor(vehicleid, 1, 1); // making sure it is white for better result
ChangeVehiclePaintjob(vehicleid, rand); // changes the paintjob of the player's current vehicle to a random one
```

## Good to know

**warning**

If vehicle's color is black, paintjob may not be visible. Better to make vehicle white before applying paintjob by using:

```pawn
ChangeVehicleColor(vehicleid, 1, 1);
```

## Related Functions

-   [GetVehiclePaintjob](https://open.mp/docs/scripting/functions/GetVehiclePaintjob): Gets the vehicle's paintjob id.
-   [ChangeVehicleColor](https://open.mp/docs/scripting/functions/ChangeVehicleColor): Set the color of a vehicle.

## Related Callbacks

-   [OnVehiclePaintjob](https://open.mp/docs/scripting/callbacks/OnVehiclePaintjob): Called when a vehicle's paintjob is changed.

## Related Resources

-   [Vehicle Paintjob IDs](https://open.mp/docs/scripting/resources/paintjobs)
