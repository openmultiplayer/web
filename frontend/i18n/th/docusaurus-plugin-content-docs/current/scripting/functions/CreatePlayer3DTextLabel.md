---
title: CreatePlayer3DTextLabel
sidebar_label: CreatePlayer3DTextLabel
description: Creates a 3D Text Label only for a specific player.
tags: ["player", "3dtextlabel"]
---

## คำอธิบาย

Creates a 3D Text Label only for a specific player

| Name               | Description                                                                       |
| ------------------ | --------------------------------------------------------------------------------- |
| playerid           | The player which should see the newly created 3DText Label.                       |
| text[]             | The text to display.                                                              |
| color              | The text color                                                                    |
| Float:x            | X Coordinate (or offset if attached)                                              |
| Float:y            | Y Coordinate (or offset if attached)                                              |
| Float:z            | Z Coordinate (or offset if attached)                                              |
| Float:drawDistance | The distance where you are able to see the 3D Text Label                          |
| attachedplayer     | The player you want to attach the 3D Text Label to. (None: `INVALID_PLAYER_ID`)   |
| attachedvehicle    | The vehicle you want to attach the 3D Text Label to. (None: `INVALID_VEHICLE_ID`) |
| bool:testLOS       | 0/1 Test the line-of-sight so this text can't be seen through walls               |

## ส่งคืน

The ID of the newly created **Player** 3D Text Label, or `INVALID_PLAYER_3DTEXT_ID` if the **Player** 3D Text Label limit (`MAX_3DTEXT_PLAYER`) was reached.

## ตัวอย่าง

```pawn
if (strcmp(cmd, "/playerlabel", true) == 0)
{
    new PlayerText3D:playertextid;
    new Float:X, Float:Y, Float:Z;
    GetPlayerPos(playerid, X, Y, Z);
    playertextid = CreatePlayer3DTextLabel(playerid, "Hello\nI'm at your position", 0x008080FF, X, Y, Z, 40.0);
    return 1;
}
```

## ควรรู้

:::note

`drawDistance` seems to be a lot smaller when spectating.

:::

:::tip

Use colour embedding for multiple colours in the text.

:::

:::warning

If `text[]` is empty, the server/clients next to the text might crash! (Fixed in open.mp)

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [Create3DTextLabel](Create3DTextLabel): Create a 3D text label.
- [Delete3DTextLabel](Delete3DTextLabel): Delete a 3D text label.
- [Attach3DTextLabelToPlayer](Attach3DTextLabelToPlayer): Attach a 3D text label to a player.
- [Attach3DTextLabelToVehicle](Attach3DTextLabelToVehicle): Attach a 3D text label to a vehicle.
- [Update3DTextLabelText](Update3DTextLabelText): Change the text of a 3D text label.
- [DeletePlayer3DTextLabel](DeletePlayer3DTextLabel): Delete a player's 3D text label.
- [UpdatePlayer3DTextLabelText](UpdatePlayer3DTextLabelText): Change the text of a player's 3D text label.
