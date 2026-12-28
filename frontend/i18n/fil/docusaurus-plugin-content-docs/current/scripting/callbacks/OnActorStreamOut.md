---
title: OnActorStreamOut
sidebar_label: OnActorStreamOut
description: This callback is called when an actor streams out by a player's client.
tags: ["actor"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## Deskripsyon

Ang callback na ito ay natatawag kapag ang actor ay na streamed-out na sa player.

| Pangalan    | Deskripsyon                                      |
| ----------- | ------------------------------------------------ |
| actorid     | Ang ID ng actor na na-streamed out sa player.    |
| forplayerid | Ang ID ng player na pinag stream-outan ng actor. |

## Returns

Hindi nag rereturn ang callback na ito.

Lagi itong na tatawag una sa mga filterscript.

## Mga Halimbawa

```pawn
public OnActorStreamOut(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Ang actor %d ay hindi na naka stream para sa iyo.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Mabuting malaman

<NoteNPCCallbacks />

## Mga Related na Callbacks
