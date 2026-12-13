---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Ovaj callback je pozvan kada snimljeni fajl koji je reproduciran sa "StartRecordingPlayback" došao do kraja.
tags: ["npc", "recording", "playback"]
---

## Deskripcija

Ovaj callback je pozvan kada snimljeni fajl koji je reproduciran sa "StartRecordingPlayback" došao do kraja.

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

## Primjeri

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); //Ovo će pokrenuti snimljeni fajl ponovo nakon što se prestane reproducirati.
}
```

## Related Functions

- [StartRecordingPlayback](../functions/StartRecordingPlayback): Počinje da reproducita već snimljeni .rec fajl.
- [StopRecordingPlayback](../functions/StopRecordingPlayback): Prestaje da reproducira .rec fajl.
