---
title: SetModeRestartTime
sidebar_label: SetModeRestartTime
description: تاخیر بین بارگیری اسکریپت‌های اصلی را بر حسب ثانیه تنظیم کنید.
tags: ["gamemode", "server"]
---

<VersionWarn version='omp v1.1.0.2612' />

## توضیحات

تاخیر بین بارگیری اسکریپت‌های اصلی را بر حسب ثانیه تنظیم کنید.

## پارامترها

| نام           | توضیحات                     |
| ------------- | --------------------------- |
| Float:seconds | ثانیه برای راه‌اندازی مجدد. |

## مقادیر بازگشتی

**1** - تابع با موفقیت اجرا شد.

**0** - تابع در اجرا ناکام بود. این به معنی آن است که ثانیه‌های مشخص شده نباید کمتر از 0.001 باشد.

## مثال‌ها

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/restart", true))
    {
        if (!IsPlayerAdmin(playerid))
        {
            return 1;
        }

        SetModeRestartTime(5.0);
        SendClientMessage(playerid, -1, "[SERVER]: The server restart delay is 5 seconds.");
        return 1;
    }
    return 0;
}
```

## خوب است بدانید

:::note

پارامتر `seconds` یک float است.

:::

## توابع مرتبط

- [GetModeRestartTime](GetModeRestartTime): تاخیر بین بارگیری اسکریپت‌های اصلی را بر حسب ثانیه دریافت کنید.
- [GameModeExit](GameModeExit): gamemode فعلی را پایان دهید.
