---
title: GetVehicleTrainSpeed
sidebar_label: GetVehicleTrainSpeed
description: سرعت قطار رو دریافت می‌کنه.
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## توضیحات

سرعت قطار رو دریافت می‌کنه.

## پارامترها

| نام       | توضیحات         |
| --------- | --------------- |
| vehicleid | ID وسیله نقلیه. |

## مقادیر برگشتی

سرعت قطار. اگر وسیلهٔ نقلیه وجود نداشته باشه، `0.0` برمی‌گردونه.

## مثال‌ها

```pawn
new vehicleid = GetPlayerVehicleID(playerid);

new Float:speed = GetVehicleTrainSpeed(vehicleid);
```

## توابع مرتبط

- [GetPlayerTrainSpeed](GetPlayerTrainSpeed): سرعت قطار بازیکن رو دریافت می‌کنه.
