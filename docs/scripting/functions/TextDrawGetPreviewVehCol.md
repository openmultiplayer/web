---
title: "TextDrawGetPreviewVehCol | open.mp"
description: "Gets the preview vehicle colors of a 3D preview textdraw."
canonical: https://open.mp/docs/scripting/functions/TextDrawGetPreviewVehCol
language: en
---

# TextDrawGetPreviewVehCol

**warning**

This function was added in omp v1.1.0.2612 and will not work in earlier versions!

## Description

Gets the preview vehicle colors of a 3D preview textdraw.

| Name | Description |
| --- | --- |
| Text:textid | The ID of the textdraw to get the vehicle colors of. |
| &colour1 | A variable into which to store the colour1, passed by reference. |
| &colour2 | A variable into which to store the colour2, passed by reference. |

## Returns

Returns `true` if the operation was successful, `false` otherwise.

## Examples

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(320.0, 240.0, "_");
    TextDrawFont(gMyTextdraw, TEXT_DRAW_FONT_MODEL_PREVIEW);
    TextDrawUseBox(gMyTextdraw, true);
    TextDrawBoxColor(gMyTextdraw, 0x000000FF);
    TextDrawTextSize(gMyTextdraw, 40.0, 40.0);
    TextDrawSetPreviewModel(gMyTextdraw, 411);
    TextDrawSetPreviewVehCol(gMyTextdraw, 6, 8);

    new colour1, colour2;
    TextDrawGetPreviewVehCol(gMyTextdraw, colour1, colour2);
    // colour1 = 6
    // colour2 = 8
    return 1;
}
```

## Related Functions

-   [TextDrawSetPreviewModel](https://open.mp/docs/scripting/functions/TextDrawSetPreviewModel): Set the 3D preview model of a textdraw.
-   [TextDrawSetPreviewRot](https://open.mp/docs/scripting/functions/TextDrawSetPreviewRot): Set rotation of a 3D textdraw preview.
-   [TextDrawFont](https://open.mp/docs/scripting/functions/TextDrawFont): Set the font of a textdraw.

## Related Callbacks

-   [OnPlayerClickTextDraw](https://open.mp/docs/scripting/callbacks/OnPlayerClickTextDraw): Called when a player clicks on a textdraw.
