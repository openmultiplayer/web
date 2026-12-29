---
title: GetPlayerHydraReactorAngle
sidebar_label: GetPlayerHydraReactorAngle
description: دریافت زاویه راکتور هیدرای وسیله نقلیه بازیکن.
tags: ["player", "vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## توضیحات

دریافت زاویه راکتور هیدرای وسیله نقلیه بازیکن.

## پارامترها

| نام      | توضیحات    |
| -------- | ---------- |
| playerid | ID بازیکن. |

## مقادیر برگشتی

زاویهٔ راکتور هیدرای وسیلهٔ نقلیهٔ بازیکن. اگر بازیکن وجود نداشته باشه یا در وسیلهٔ نقلیه نباشه، `0` برمی‌گردونه.

## مثال‌ها

```pawn
new reactorAngle = GetPlayerHydraReactorAngle(playerid);
```

## توابع مرتبط

- [GetVehicleHydraReactorAngle](GetVehicleHydraReactorAngle): دریافت زاویه راکتور هیدرای وسیله نقلیه.
