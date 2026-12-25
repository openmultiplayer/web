---
title: AttachObjectToVehicle
sidebar_label: AttachObjectToVehicle
description: Attach an object to a vehicle.
tags: ["object", "vehicle"]
---

## Description

Attach an [object](CreateObject) to a [vehicle](CreateVehicle).

| Name            | Description                                                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| objectid        | The ID of the object to attach to the vehicle. Note that this is an object ID, not a model ID. The object must be [CreateObject](CreateObject) created first. |
| parentid        | The ID of the vehicle to attach the object to.                                                                                                                |
| Float:offsetX   | The X axis offset from the vehicle to attach the object to.                                                                                                   |
| Float:offsetY   | The Y axis offset from the vehicle to attach the object to.                                                                                                   |
| Float:offsetZ   | The Z axis offset from the vehicle to attach the object to.                                                                                                   |
| Float:rotationX | The X rotation offset for the object.                                                                                                                         |
| Float:rotationY | The Y rotation offset for the object.                                                                                                                         |
| Float:rotationZ | The Z rotation offset for the object.                                                                                                                         |

## Returns

This function does not return any specific values.

## Examples

```pawn
new objectid = CreateObject(...);
new vehicleid = GetPlayerVehicleID(playerid);
AttachObjectToVehicle(objectid, vehicleid, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0);
```

## Good to know

:::note

The object must be [created](CreateObject) first.

:::

:::warning

When the vehicle is [destroyed](DestroyVehicle) or respawned, the attached objects won't be destroyed with it; they will remain stationary at the position the vehicle disappeared and be reattached to the next vehicle to claim the vehicle ID that the objects were attached to.

:::

## Related Functions

- [AttachObjectToPlayer](AttachObjectToPlayer): Attach an object to a player.
- [AttachObjectToObject](AttachObjectToObject): Attach an object to an object.
- [AttachPlayerObjectToPlayer](AttachPlayerObjectToPlayer): Attach a player object to a player.
- [CreateObject](CreateObject): Create an object.
- [DestroyObject](DestroyObject): Destroy an object.
- [IsValidObject](IsValidObject): Checks if a certain object is vaild.
- [MoveObject](MoveObject): Move an object.
- [StopObject](StopObject): Stop an object from moving.
- [SetObjectPos](SetObjectPos): Set the position of an object.
- [SetObjectRot](SetObjectRot): Set the rotation of an object.
- [GetObjectPos](GetObjectPos): Locate an object.
- [GetObjectRot](GetObjectRot): Check the rotation of an object.
- [CreatePlayerObject](CreatePlayerObject): Create an object for only one player.
- [DestroyPlayerObject](DestroyPlayerObject): Destroy a player object.
- [IsValidPlayerObject](IsValidPlayerObject): Checks if a certain player object is vaild.
- [MovePlayerObject](MovePlayerObject): Move a player object.
- [StopPlayerObject](StopPlayerObject): Stop a player object from moving.
- [SetPlayerObjectPos](SetPlayerObjectPos): Set the position of a player object.
- [SetPlayerObjectRot](SetPlayerObjectRot): Set the rotation of a player object.
- [GetPlayerObjectPos](GetPlayerObjectPos): Locate a player object.
- [GetPlayerObjectRot](GetPlayerObjectRot): Check the rotation of a player object.
