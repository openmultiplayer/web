---
title: Get3DTextLabelColour
sidebar_label: Get3DTextLabelColour
description: Gets the 3D text label colour.
tags: ["3dtextlabel"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Description

Gets the 3D text label colour.

| Name          | Description                                       |
| ------------- | ------------------------------------------------- |
| Text3D:textid | The ID of the 3D text label to get the colour of. |

## Returns

Returns the 3D text label colour.

## Examples

```pawn
new Text3D:gMyLabel;

gMyLabel = Create3DTextLabel("Hello World!", 0x008080FF, 30.0, 40.0, 50.0, 40.0, 0, false);

new colour = Get3DTextLabelColour(gMyLabel);
// colour = 0x008080FF
```

## Related Functions

- [GetPlayer3DTextLabelColour](GetPlayer3DTextLabelColour): Gets the player 3D text label colour.
