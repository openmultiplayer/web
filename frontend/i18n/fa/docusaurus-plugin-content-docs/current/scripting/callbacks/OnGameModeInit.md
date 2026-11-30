---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: این کالبک با استارت شدن gamemode فعال می شود.
tags: ["gamemode"]
---

<div dir="rtl" style={{ textAlign: "right" }}>

## توضیحات

این کالبک با استارت شدن gamemode فعال می شود.

## مقادیر برگشتی

این کالبک مقادیر برگشتی را پردازش نمی‌کند.

همیشه اول در gamemode فراخوانده می‌شود.

## مثال ها

</div>

```pawn
public OnGameModeInit()
{
    print("Gamemode start shod!");
    return 1;
}
```

<div dir="rtl" style={{ textAlign: "right" }}>

## خوب است بدانید

:::tip

این تابع همچنین میتواند در یک فیلتر اسکریپت مورد استفاده قرار گیرد تا تشخیص دهد که حالت gamemode با [دستورات](../../server/ControllingServer#دستورات-rcon)
مانند changemode یا gmx تغییر می کند، زیرا تغییر gamemode باعث بارگیری مجدد فیلتر اسکریپت نمی شود.

:::

## تابع های مرتبط

</div>
