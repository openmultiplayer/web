---
title: OnActorStreamIn
sidebar_label: OnActorStreamIn
description: This callback is called when an actor streams in by a player's client.
tags: ["actor"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## Description

This callback is called when an actor streams in by a player's client.

| Name        | Description                                                   |
| ----------- | ------------------------------------------------------------- |
| actorid     | The ID of the actor that has been streamed in for the player. |
| forplayerid | The ID of the player that streamed the actor in.              |

## Returns

This callback does not handle returns.

It is always called first in filterscripts.

## Examples

```pawn
public OnActorStreamIn(actorid, forplayerid)
{
    new string[48];
    format(string, sizeof(string), "Actor %d is now streamed in for you.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Good to know

<NoteNPCCallbacks />

## Related Callbacks

The following callbacks might be useful, as they're related to this callback in one way or another.

- [OnActorStreamOut](OnActorStreamOut): This callback is called when an actor streams out by a player's client.
- [OnPlayerStreamIn](OnPlayerStreamIn): This callback is called when a player streams in for another player.
