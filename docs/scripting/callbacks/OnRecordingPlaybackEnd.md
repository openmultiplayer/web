---
title: "OnRecordingPlaybackEnd | open.mp"
description: "This callback is called when a recorded file being reproduced with StartRecordingPlayback has reached to its end."
canonical: https://open.mp/docs/scripting/callbacks/OnRecordingPlaybackEnd
language: en
---

# OnRecordingPlaybackEnd

**Deprecated**

This callback is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`OnNPCPlaybackEnd`](https://open.mp/docs/scripting/callbacks/OnNPCPlaybackEnd) instead.

```pawn
// SA-MP (a_npc.inc)
public OnRecordingPlaybackEnd()

// open.mp
public OnNPCPlaybackEnd(npcid, recordid)
```

## Description

This callback is called when a .rec file, being played with [StartRecordingPlayback](https://open.mp/docs/scripting/functions/StartRecordingPlayback), has reached its end.

## Examples

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); // This will play the recording again once it has reached its end.
}
```

## Related Functions

The following functions might be useful, as they're related to this callback in one way or another.

-   [StartRecordingPlayback](https://open.mp/docs/scripting/functions/StartRecordingPlayback): Starts reproducing an already recorded .rec file.
-   [StopRecordingPlayback](https://open.mp/docs/scripting/functions/StopRecordingPlayback): Stops reproducing a .rec file.
