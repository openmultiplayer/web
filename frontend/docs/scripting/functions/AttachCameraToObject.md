---
title: AttachCameraToObject
sidebar_label: AttachCameraToObject
description: You can use this function to attach the player camera to objects.
tags: ["player", "object"]
---

## Description

You can use this function to attach the player camera to objects.

| Name     | Description                                                          |
| -------- | -------------------------------------------------------------------- |
| playerid | The ID of the player which will have your camera attached on object. |
| objectid | The object id which you want to attach the player camera.            |

## Returns

This function does not return any specific values.

## Examples

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/attach", false))
    {
        new objectId = CreateObject(1245, 0.0, 0.0, 3.0, 0.0, 0.0, 0.0);
        AttachCameraToObject(playerid, objectId);
        SendClientMessage(playerid, 0xFFFFFFAA, "Your camera is attached on object now.");
        return 1;
    }
    return 0;
}
```

## Good to know

:::note

You need to [create](CreateObject) the object first, before attempting to attach a player camera for that.

:::

## Related Functions

- [AttachCameraToPlayerObject](AttachCameraToPlayerObject): Attaches the player's camera to a player object.
