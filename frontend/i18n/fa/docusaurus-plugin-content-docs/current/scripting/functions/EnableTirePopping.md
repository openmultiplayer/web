---
title: EnableTirePopping
sidebar_label: EnableTirePopping
description: با این تابع می‌توانید ترکیدن لاستیک را فعال یا غیرفعال کنید.
tags: ["vehicle"]
---

## توضیحات

با این تابع می‌توانید ترکیدن لاستیک را فعال یا غیرفعال کنید.

| نام         | توضیحات                                                         |
| ----------- | --------------------------------------------------------------- |
| bool:enable | 'true' برای فعال کردن، 'false' برای غیرفعال کردن ترکیدن لاستیک. |

## مقادیر بازگشتی

این تابع مقدار مشخصی برنمی‌گرداند.

## مثال‌ها

```pawn
public OnGameModeInit()
{
    // این کار ترکیدن لاستیک را در gamemode شما غیرفعال خواهد کرد.
    EnableTirePopping(false);
    return 1;
}
```

## خوب است بدانید

:::warning

این تابع در SA-MP 0.3 حذف شده است.

:::

:::note

ترکیدن لاستیک به طور پیش‌فرض فعال است. اگر می‌خواهید ترکیدن لاستیک را غیرفعال کنید، باید آن را به صورت دستی با استفاده از [OnVehicleDamageStatusUpdate](../callbacks/OnVehicleDamageStatusUpdate) اسکریپت کنید.

:::

## توابع مرتبط

- [SetPlayerTeam](SetPlayerTeam): تنظیم تیم بازیکن.
