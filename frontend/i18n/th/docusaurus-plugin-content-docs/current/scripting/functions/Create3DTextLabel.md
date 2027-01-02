---
title: Create3DTextLabel
sidebar_label: Create3DTextLabel
description: Creates a 3D Text Label at a specific location in the world.
tags: ["3dtextlabel"]
---

## คำอธิบาย

Creates a 3D Text Label at a specific location in the world

| Name               | Description                                                           |
| ------------------ | --------------------------------------------------------------------- |
| text[]             | The initial text string.                                              |
| color              | The text Color, as an integer or hex in **RGBA** color format         |
| Float:x            | X-Coordinate                                                          |
| Float:y            | Y-Coordinate                                                          |
| Float:z            | Z-Coordinate                                                          |
| Float:drawDistance | The distance from where you are able to see the 3D Text Label         |
| virtualWorld       | The virtual world in which you are able to see the 3D Text            |
| bool:testLOS       | 0/1 Test the line-of-sight so this text can't be seen through objects |

## ส่งคืน

The ID of the newly created 3D Text Label, or `INVALID_3DTEXT_ID` if the 3D Text Label limit (`MAX_3DTEXT_GLOBAL`) was reached.

## ตัวอย่าง

```pawn
public OnGameModeInit()
{
    Create3DTextLabel("I'm at the coordinates:\n30.0, 40.0, 50.0", 0x008080FF, 30.0, 40.0, 50.0, 40.0, 0, false);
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

- If `text[]` is empty, the server/clients next to the text might crash! (Fixed in open.mp)
- If the `virtualWorld` is set as -1 the text will not appear.

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [Delete3DTextLabel](Delete3DTextLabel): Delete a 3D text label.
- [Attach3DTextLabelToPlayer](Attach3DTextLabelToPlayer): Attach a 3D text label to a player.
- [Attach3DTextLabelToVehicle](Attach3DTextLabelToVehicle): Attach a 3D text label to a vehicle.
- [Update3DTextLabelText](Update3DTextLabelText): Change the text of a 3D text label.
- [CreatePlayer3DTextLabel](CreatePlayer3DTextLabel): Create A 3D text label for one player.
- [DeletePlayer3DTextLabel](DeletePlayer3DTextLabel): Delete a player's 3D text label.
- [UpdatePlayer3DTextLabelText](UpdatePlayer3DTextLabelText): Change the text of a player's 3D text label.
