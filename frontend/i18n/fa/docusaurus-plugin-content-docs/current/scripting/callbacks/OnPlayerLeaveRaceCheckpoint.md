---
title: OnPlayerLeaveRaceCheckpoint
sidebar_label: OnPlayerLeaveRaceCheckpoint
description: این کالبک زمانی فراخوانده می‌شود که یک بازیکن از race checkpoint خارج شود.
tags: ["player", "checkpoint", "racecheckpoint"]
---

## توضیحات

این کالبک زمانی فراخوانده می‌شود که یک بازیکن از race checkpoint خارج شود.

| نام      | توضیحات                                           |
| -------- | ------------------------------------------------- |
| playerid | شناسه بازیکنی که از race checkpoint خارج شده است. |

## مقادیر برگشتی

این کالبک مقادیر برگشتی را پردازش نمی‌کند.

همیشه اول در filterscript ها فراخوانده می‌شود.

## مثال‌ها

```pawn
public OnPlayerLeaveRaceCheckpoint(playerid)
{
    printf("Player %d left a race checkpoint!", playerid);
    return 1;
}
```

## خوب است بدانید

<NoteNPCCallbacksFA />

## کالبک‌های مرتبط

کالبک‌های زیر ممکن است مفید باشند، زیرا به نوعی با این کالبک مرتبط هستند.

- [OnPlayerEnterCheckpoint](OnPlayerEnterCheckpoint): این کالبک زمانی فراخوانده می‌شود که بازیکن وارد چک‌پوینت شود.
- [OnPlayerLeaveCheckpoint](OnPlayerLeaveCheckpoint): این کالبک زمانی فراخوانده می‌شود که بازیکن از چک‌پوینت خارج شود.
- [OnPlayerEnterRaceCheckpoint](OnPlayerEnterRaceCheckpoint): این کالبک زمانی فراخوانده می‌شود که بازیکن وارد race checkpoint شود.

## توابع مرتبط

توابع زیر ممکن است مفید باشند، زیرا به نوعی با این کالبک مرتبط هستند.

- [SetPlayerCheckpoint](../functions/SetPlayerCheckpoint): ایجاد یک چک‌پوینت برای بازیکن.
- [DisablePlayerCheckpoint](../functions/DisablePlayerCheckpoint): غیرفعال کردن چک‌پوینت فعلی بازیکن.
- [IsPlayerInCheckpoint](../functions/IsPlayerInCheckpoint): بررسی اینکه آیا بازیکن در چک‌پوینت است یا نه.
- [SetPlayerRaceCheckpoint](../functions/SetPlayerRaceCheckpoint): ایجاد یک race checkpoint برای بازیکن.
- [DisablePlayerRaceCheckpoint](../functions/DisablePlayerRaceCheckpoint): غیرفعال کردن race checkpoint فعلی بازیکن.
- [IsPlayerInRaceCheckpoint](../functions/IsPlayerInRaceCheckpoint): بررسی اینکه آیا بازیکن در race checkpoint است یا نه.
