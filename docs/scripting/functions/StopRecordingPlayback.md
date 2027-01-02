---
title: "StopRecordingPlayback | open.mp"
description: "This will stop the current .rec file which is being ran by the NPC, making it stay idle until some other order is given."
canonical: https://open.mp/docs/scripting/functions/StopRecordingPlayback
language: en
---

# StopRecordingPlayback

**Deprecated**

This function is from `a_npc.inc`, SA-MP's include for NPC scripts. It isn't part of the open.mp stdlib.

Use [`NPC_StopPlayback`](https://open.mp/docs/scripting/functions/NPC_StopPlayback) instead.

```pawn
// SA-MP (a_npc.inc)
StopRecordingPlayback();

// open.mp
NPC_StopPlayback(npcid);
```

## Description

This will stop the current .rec file which is being ran by the NPC, making it stay idle until some other order is given.

## Examples

```pawn
public OnNPCExitVehicle(vehicleid, seatid)
{
    StopRecordingPlayback();
}
```

## Related Functions

-   [StartRecordingPlayback](https://open.mp/docs/scripting/functions/StartRecordingPlayback): Stops reproducing a .rec file.
