---
title: OnVehicleSpawn
sidebar_label: OnVehicleSpawn
description: این کالبک زمانی فراخوانده می‌شود که وسیله نقلیه دوباره اسپان می‌شود.
tags: ["vehicle"]
---

:::warning

این کالبک **فقط** زمانی فراخوانده می‌شود که وسیله نقلیه **دوباره** اسپان شود! [CreateVehicle](../functions/CreateVehicle) و [AddStaticVehicle](../functions/AddStaticVehicle)([Ex](../functions/AddStaticVehicleEx)) این کالبک را فعال **نمی‌کنند**.

:::

## توضیحات

این کالبک زمانی فراخوانده می‌شود که وسیله نقلیه **دوباره** اسپان می‌شود.

| نام       | توضیحات                            |
| --------- | ---------------------------------- |
| vehicleid | شناسه وسیله نقلیه‌ای که اسپان شده. |

## مقادیر برگشتی

**0** - مانع از دریافت این کالبک توسط فیلتراسکریپت‌های دیگر می‌شود.

**1** - نشان می‌دهد که این کالبک به فیلتراسکریپت بعدی منتقل خواهد شد.

همیشه ابتدا در فیلتراسکریپت‌ها فراخوانده می‌شود.

## مثال‌ها

```pawn
public OnVehicleSpawn(vehicleid)
{
    printf("Vehicle %i spawned!", vehicleid);
    return 1;
}
```

## کالبک‌های مرتبط

کالبک‌های زیر ممکن است مفید باشند، زیرا به نوعی با این کالبک در ارتباط هستند.

- [OnVehicleDeath](OnVehicleDeath): این کالبک زمانی فراخوانده می‌شود که وسیله نقلیه نابود می‌شود.
- [OnPlayerSpawn](OnPlayerSpawn): این کالبک زمانی فراخوانده می‌شود که بازیکن اسپان می‌شود.

## توابع مرتبط

توابع زیر ممکن است مفید باشند، زیرا به نوعی با این کالبک در ارتباط هستند.

- [SetVehicleToRespawn](../functions/SetVehicleToRespawn): دوباره اسپان کردن وسیله نقلیه.
- [CreateVehicle](../functions/CreateVehicle): ایجاد وسیله نقلیه.
