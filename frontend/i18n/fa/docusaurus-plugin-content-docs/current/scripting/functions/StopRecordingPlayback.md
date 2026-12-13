---
title: StopRecordingPlayback
sidebar_label: StopRecordingPlayback
description: این تابع فایل .rec فعلی که توسط NPC در حال اجرا است را متوقف می‌کند و باعث می‌شود که تا زمان دریافت دستور دیگری بیکار بماند.
tags: ["npc", "recording", "playback"]
---

## توضیحات

این تابع فایل .rec فعلی که توسط NPC در حال اجرا است را متوقف می‌کند و باعث می‌شود که تا زمان دریافت دستور دیگری بیکار بماند.

## مقدار برگشتی

این تابع هیچ مقدار خاصی برنمی‌گردونه.

## مثال‌ها

```pawn
public OnNPCExitVehicle(vehicleid, seatid)
{
    StopRecordingPlayback();
}
```

## توابع مرتبط

- [StartRecordingPlayback](StartRecordingPlayback): پخش فایل .rec را متوقف می‌کند.
