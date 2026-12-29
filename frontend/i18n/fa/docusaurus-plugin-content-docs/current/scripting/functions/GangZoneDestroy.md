---
title: GangZoneDestroy
sidebar_label: GangZoneDestroy
description: نابود کردن گنگ زون.
tags: ["gangzone"]
---

## توضیحات

نابود کردن گنگ زون.

| نام    | توضیحات                      |
| ------ | ---------------------------- |
| zoneid | شناسه ناحیه برای نابود کردن. |

## مقادیر بازگشتی

**1**: تابع با موفقیت اجرا شد.

**0**: تابع با شکست مواجه شد. گنگ زون با شناسه مشخص‌شده وجود ندارد.

## Examples

```pawn
new gangZone;

public OnGameModeInit()
{
    gangZone = GangZoneCreate(1248.011, 2072.804, 1439.348, 2204.319);
    return 1;
}

public OnGameModeExit()
{
    GangZoneDestroy(gangZone);
    return 1;
}
```

## Related Functions

- [GangZoneCreate](GangZoneCreate): ایجاد یک گنگ زون (ناحیه رنگی رادار).
- [GangZoneShowForPlayer](GangZoneShowForPlayer): نمایش گنگ زون برای بازیکن.
- [GangZoneShowForAll](GangZoneShowForAll): نمایش گنگ زون برای تمام بازیکنان.
- [GangZoneHideForPlayer](GangZoneHideForPlayer): پنهان کردن گنگ زون برای بازیکن.
- [GangZoneHideForAll](GangZoneHideForAll): پنهان کردن گنگ زون برای تمام بازیکنان.
- [GangZoneFlashForPlayer](GangZoneFlashForPlayer): چشمک زدن گنگ زون برای بازیکن.
- [GangZoneFlashForAll](GangZoneFlashForAll): چشمک زدن گنگ زون برای تمام بازیکنان.
- [GangZoneStopFlashForPlayer](GangZoneStopFlashForPlayer): متوقف کردن چشمک زدن گنگ زون برای بازیکن.
- [GangZoneStopFlashForAll](GangZoneStopFlashForAll): متوقف کردن چشمک زدن گنگ زون برای تمام بازیکنان.
