---
title: SetVehicleVelocity
sidebar_label: SetVehicleVelocity
description: Sets the X, Y and Z velocity of a vehicle.
tags: ["vehicle", "velocity"]
---

## Description

Sets the X, Y and Z velocity of a vehicle.

| Name      | Description                                   |
| --------- | --------------------------------------------- |
| vehicleid | The ID of the vehicle to set the velocity of. |
| Float:x   | The velocity in the X direction.              |
| Float:y   | The velocity in the Y direction.              |
| Float:z   | The velocity in the Z direction.              |

## Returns

**true** - The function executed successfully.

**false** - The function failed to execute. The vehicle does not exist.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp("/jump", cmdtext))
    {
        if (IsPlayerInAnyVehicle(playerid))
        {
            SetVehicleVelocity(GetPlayerVehicleID(playerid), 0.0, 0.0, 0.2);
        }
        return 1;
    }
}
```

## Good to know

:::warning

This function has no affect on unoccupied vehicles and does not affect trains.

:::

## Related Functions

- [GetVehicleVelocity](GetVehicleVelocity): Get the velocity of a vehicle on the X, Y and Z axes.
- [SetVehicleAngularVelocity](SetVehicleAngularVelocity): Set the angular velocity of a vehicle.
- [SetPlayerVelocity](SetPlayerVelocity): Set a player's velocity.
- [GetPlayerVelocity](GetPlayerVelocity): Get a player's velocity.
