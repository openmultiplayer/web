---
title: "SetPlayer3DTextLabelDrawDistance | open.mp"
description: "Sets the player's 3D text label draw distance."
canonical: https://open.mp/docs/scripting/functions/SetPlayer3DTextLabelDrawDistance
language: en
---

# SetPlayer3DTextLabelDrawDistance

**warning**

This function was added in omp v1.1.0.2612 and will not work in earlier versions!

## Description

Sets the player's 3D text label draw distance.

| Name | Description |
| --- | --- |
| playerid | The ID of the player. |
| PlayerText3D:textid | The ID of the player's 3D text label to set the draw distance of. |
| Float:drawDistance | The distance from where you are able to see the 3D text label. |

## Returns

**true** - The function was executed successfully.

**false** - The function failed to execute. The player or the 3D text label does not exist.

## Examples

```pawn
new PlayerText3D:playerTextId;
new Float:x, Float:y, Float:z;

GetPlayerPos(playerid, x, y, z);
playerTextId = CreatePlayer3DTextLabel(playerid, "Hello\nI'm at your position", 0x008080FF, x, y, z, 40.0);

SetPlayer3DTextLabelDrawDistance(playerid, playerTextId, 20.0);
// The draw distance changed from 40.0 to 20.0
```

## Related Functions

-   [GetPlayer3DTextLabelDrawDistance](https://open.mp/docs/scripting/functions/GetPlayer3DTextLabelDrawDistance): Gets the player's 3D text label draw distance.
-   [Set3DTextLabelDrawDistance](https://open.mp/docs/scripting/functions/Set3DTextLabelDrawDistance): Sets the 3D text label draw distance.
