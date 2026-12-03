---
title: "GetVehicleRotation | open.mp"
description: "Returns a vehicle's rotation as euler."
canonical: https://open.mp/docs/scripting/functions/GetVehicleRotation
language: en
---

# GetVehicleRotation

**warning**

This function was added in omp v1.5.8.3079 and will not work in earlier versions!

## Description

Returns a vehicle's rotation as euler.

| Name | Description |
| --- | --- |
| vehicleid | The ID of the vehicle to get the rotation of. |
| &Float:x | A float variable in which to store the X axis angle, passed by reference. |
| &Float:y | A float variable in which to store the Y axis angle, passed by reference. |
| &Float:z | A float variable in which to store the Z asix angle, passed by reference. |

## Returns

**true** - The function was executed successfully.

**false** - The function failed to execute. This means the vehicle specified does not exist.

The vehicle's rotation is stored in the specified variables.

## Examples

```pawn
new
    Float:x,
    Float:y,
    Float:z;

GetVehicleRotation(vehicleid, x, y, z);
```

## Good to know

**note**

There is no 'set' variation of this function; you can not SET a vehicle's rotation (apart from the [Z angle](https://open.mp/docs/scripting/functions/SetVehicleZAngle))

**warning**

This function may return incorrect values for unoccupied vehicles. The reason is that the third row of the vehicle's internal rotation matrix gets corrupted if it gets updated while unoccupied.

## Related Functions

-   [GetVehicleZAngle](https://open.mp/docs/scripting/functions/GetVehicleZAngle): Check the current angle of a vehicle.
-   [GetVehicleRotationQuat](https://open.mp/docs/scripting/functions/GetVehicleRotationQuat): Get the rotation of a vehicle on all axes as a quaternion.
-   [GetVehicleMatrix](https://open.mp/docs/scripting/functions/GetVehicleMatrix): Gets the actual rotation matrix of the vehicle.
