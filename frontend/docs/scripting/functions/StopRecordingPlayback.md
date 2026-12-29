---
title: StopRecordingPlayback
sidebar_label: StopRecordingPlayback
description: This will stop the current .rec file which is being ran by the NPC, making it stay idle until some other order is given.
tags: ["npc", "recording", "playback"]
---

<DeprecatedNPC replacement='NPC_StopPlayback'>

```pawn
// SA-MP (a_npc.inc)
StopRecordingPlayback();

// open.mp
NPC_StopPlayback(npcid);
```

</DeprecatedNPC>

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

- [StartRecordingPlayback](StartRecordingPlayback): Stops reproducing a .rec file.
