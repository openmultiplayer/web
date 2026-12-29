---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Ова повратна функција се позива када снимљена датотека која се репродукује помоћу StartRecordingPlayback достигне крај.
tags: ["npc", "recording", "playback"]
---

<DeprecatedNPC name='callback' replacement='OnNPCPlaybackEnd'>

```pawn
// SA-MP (a_npc.inc)
public OnRecordingPlaybackEnd()

// open.mp
public OnNPCPlaybackEnd(npcid, recordid)
```

</DeprecatedNPC>

## Опис

Ова повратна функција се позива када снимљена датотека која се репродукује помоћу [StartRecordingPlayback](../functions/StartRecordingPlayback) достигне крај.

## Пример

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); //Ово ће поново покренути снимљену датотеку када заврши репродукцију.
}
```

## Повезане функције

Следеће функције могу бити корисне, јер су на неки начин повезане са овом повратном функцијом.

- [StartRecordingPlayback](../functions/StartRecordingPlayback): Почиње репродукцију већ снимљене .rec датотеке.
- [StopRecordingPlayback](../functions/StopRecordingPlayback): Прекид репродукције .rec датотеке.
