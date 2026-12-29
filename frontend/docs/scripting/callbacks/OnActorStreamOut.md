---
title: OnActorStreamOut
sidebar_label: OnActorStreamOut
description: This callback is called when an actor streams out by a player's client.
tags: ["actor"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## Description

This callback is called when an actor streams out by a player's client.

| Name        | Description                                                    |
| ----------- | -------------------------------------------------------------- |
| actorid     | The ID of the actor that has been streamed out for the player. |
| forplayerid | The ID of the player that streamed the actor out.              |

## Returns

This callback does not handle returns.

It is always called first in filterscripts.

## Examples

```pawn
public OnActorStreamOut(actorid, forplayerid)
{
    new string[48];
    format(string, sizeof(string), "Actor %d is now streamed out for you.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Good to know

<NoteNPCCallbacks />

## Related Callbacks

The following callbacks might be useful, as they're related to this callback in one way or another.

- [OnActorStreamIn](OnActorStreamIn): This callback is called when an actor streams in by a player's client.
- [OnPlayerStreamOut](OnPlayerStreamOut): This callback is called when a player streams out for another player.
