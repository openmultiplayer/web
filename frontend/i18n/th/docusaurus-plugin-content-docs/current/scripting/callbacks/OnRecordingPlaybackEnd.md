---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: This callback is called when a recorded file being reproduced with StartRecordingPlayback has reached to its end.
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

## คำอธิบาย

This callback is called when a recorded file being reproduced with StartRecordingPlayback has reached to its end.

| Name | Description |
| ---- | ----------- |

## ตัวอย่าง

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); //This would start the recorded file again once it finishes reproducing.
}
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- StartRecordingPlayback: Starts reproducing an already recorded .rec file.
- StopRecordingPlayback: Stops reproducing a .rec file.
