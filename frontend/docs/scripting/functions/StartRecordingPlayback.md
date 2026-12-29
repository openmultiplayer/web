---
title: StartRecordingPlayback
sidebar_label: StartRecordingPlayback
description: This will run a .rec file which has to be saved in the npcmodes/recordings folder.
tags: ["npc", "recording", "playback"]
---

<DeprecatedNPC replacement='NPC_StartPlayback'>

```pawn
// SA-MP (a_npc.inc)
StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "bus_route");

// open.mp
NPC_StartPlayback(npcid, "bus_route", true, x, y, z, 0.0, 0.0, 0.0);
```

</DeprecatedNPC>

## Description

This will run a .rec file which has to be saved in the `npcmodes/recordings` folder. These files allow the NPC to follow certain actions. Their actions can be recorded manually. For more information, check the related functions.

| Name         | Description                                                     |
| ------------ | --------------------------------------------------------------- |
| playbacktype | The [type](../resources/recordtypes) of recording to be loaded. |
| recordname[] | The filename to be loaded, without the .rec extension.          |

## Examples

```pawn
public OnNPCEnterVehicle(vehicleid, seatid)
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "at400_lv_to_sf_x1");
}
```

## Related Functions

- [StopRecordingPlayback](StopRecordingPlayback): Stops reproducing a .rec file.
