---
title: StartRecordingPlayback
sidebar_label: StartRecordingPlayback
description: Ito ay mag ru-run ng .rec file na kailangang i-save sa npcmodes/recordings folder.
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

Ito ay mag ru-run ng .rec file na kailangang i-save sa `npcmodes/recordings` folder. Ang mga file na ito ay nagpapahintulot sa NPC na sundin ang ilang mga aksyon. Ang kanilang mga aksyon ay maaaring maitala nang manu-mano. Para sa karagdagang impormasyon, tingnan ang mga kaugnay na function.

| Name         | Description                                                    |
| ------------ | -------------------------------------------------------------- |
| playbacktype | Ang [type](../resources/recordtypes) ng recording na i-loload. |
| recordname[] | Ang filename na i-loload, nang walang .rec extension.          |

## Examples

```pawn
public OnNPCEnterVehicle(vehicleid, seatid)
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "at400_lv_to_sf_x1");
}
```

## Related Functions

- [StopRecordingPlayerData](StopRecordingPlayerData): Humihinto sa pagre-record ng data ng player.
