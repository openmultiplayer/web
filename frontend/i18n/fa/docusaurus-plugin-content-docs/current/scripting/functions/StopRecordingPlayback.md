---
title: StopRecordingPlayback
sidebar_label: StopRecordingPlayback
description: این تابع فایل .rec فعلی که توسط NPC در حال اجرا است را متوقف می‌کند و باعث می‌شود که تا زمان دریافت دستور دیگری بیکار بماند.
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

## توضیحات

این تابع فایل .rec فعلی که توسط NPC در حال اجرا است را متوقف می‌کند و باعث می‌شود که تا زمان دریافت دستور دیگری بیکار بماند.

## مثال‌ها

```pawn
public OnNPCExitVehicle(vehicleid, seatid)
{
    StopRecordingPlayback();
}
```

## توابع مرتبط

- [StartRecordingPlayback](StartRecordingPlayback): پخش فایل .rec را متوقف می‌کند.
