---
title: StartRecordingPlayback
sidebar_label: StartRecordingPlayback
description: این تابع یک فایل .rec را اجرا می‌کند که باید در پوشه npcmodes/recordings ذخیره شده باشد.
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

## توضیحات

این تابع یک فایل .rec را اجرا می‌کند که باید در پوشه `npcmodes/recordings` ذخیره شده باشد. این فایل‌ها به NPC اجازه می‌دهند تا اعمال خاصی را دنبال کنند. اعمال آن‌ها می‌تواند به صورت دستی ضبط شود. برای اطلاعات بیشتر، توابع مرتبط را بررسی کنید.

| نام          | توضیحات                                                   |
| ------------ | --------------------------------------------------------- |
| playbacktype | [نوع](../resources/recordtypes) ضبط که باید بارگذاری شود. |
| recordname[] | نام فایلی که باید بارگذاری شود، بدون پسوند .rec.          |

## مثال‌ها

```pawn
public OnNPCEnterVehicle(vehicleid, seatid)
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "at400_lv_to_sf_x1");
}
```

## توابع مرتبط

- [StopRecordingPlayback](StopRecordingPlayback): پخش فایل .rec را متوقف می‌کند.
