---
title: "OnPlayerClickTextDraw | open.mp"
description: "This callback is called when a player clicks on a textdraw or cancels the select mode with the Escape key."
canonical: https://open.mp/docs/scripting/callbacks/OnPlayerClickTextDraw
language: en
---

# OnPlayerClickTextDraw

## Description

This callback is called when a player clicks on a textdraw or cancels the select mode with the Escape key.

| Name | Description |
| --- | --- |
| playerid | The ID of the player that clicked on the textdraw. |
| Text:clickedid | The ID of the clicked textdraw. INVALID\_TEXT\_DRAW if selection was cancelled. |

## Returns

Returning **1** in this callback will prevent it being called in other scripts. This should be used to signal that the textdraw on which they clicked was 'found' and no further processing is needed. You should return **0** if the textdraw on which they clicked wasn't found, just like in [OnPlayerCommandText](https://open.mp/docs/scripting/callbacks/OnPlayerCommandText).

It is always called first in filterscripts so returning 1 there also blocks other scripts from processing it.

## Examples

```pawn
new Text:gTextDraw;

public OnGameModeInit()
{
    gTextDraw = TextDrawCreate(10.000000, 141.000000, "MyTextDraw");
    TextDrawTextSize(gTextDraw, 60.000000, 20.000000);
    TextDrawAlignment(gTextDraw, TEXT_DRAW_ALIGN_LEFT);
    TextDrawBackgroundColor(gTextDraw, 0x000000FF);
    TextDrawFont(gTextDraw, TEXT_DRAW_FONT_1);
    TextDrawLetterSize(gTextDraw, 0.250000, 1.000000);
    TextDrawColor(gTextDraw, -1);
    TextDrawSetProportional(gTextDraw, true);
    TextDrawSetShadow(gTextDraw, 1);
    TextDrawSetSelectable(gTextDraw, true);
    return 1;
}

public OnPlayerKeyStateChange(playerid, KEY:newkeys, KEY:oldkeys)
{
    if (newkeys == KEY_SUBMISSION)
    {
        TextDrawShowForPlayer(playerid, gTextDraw);
        SelectTextDraw(playerid, 0xFF4040AA);
    }
    return 1;
}

public OnPlayerClickTextDraw(playerid, Text:clickedid)
{
    if (clickedid == gTextDraw)
    {
        SendClientMessage(playerid, 0xFFFFFFAA, "You clicked on a textdraw.");
        CancelSelectTextDraw(playerid);
        return 1;
    }
    return 0;
}
```

## Good to know

**warning**

-   The clickable area is defined by [TextDrawTextSize](https://open.mp/docs/scripting/functions/TextDrawTextSize). The `x` and `y` parameters passed to that function must not be zero or negative.
-   Do not use [CancelSelectTextDraw](https://open.mp/docs/scripting/functions/CancelSelectTextDraw) unconditionally within this callback. This results in an **infinite loop**.

## Related Callbacks

The following callbacks might be useful, as they're related to this callback in one way or another.

-   [OnPlayerClickPlayerTextDraw](https://open.mp/docs/scripting/callbacks/OnPlayerClickPlayerTextDraw): This callback is called when a player clicks on a player-textdraw.
-   [OnPlayerClickPlayer](https://open.mp/docs/scripting/callbacks/OnPlayerClickPlayer): This callback is called when a player click on another.

## Related Functions

The following functions might be useful, as they're related to this callback in one way or another.

-   [SelectTextDraw](https://open.mp/docs/scripting/functions/SelectTextDraw): Enables the mouse, so the player can select a textdraw.
-   [CancelSelectTextDraw](https://open.mp/docs/scripting/functions/CancelSelectTextDraw): Cancel textdraw selection with the mouse.
