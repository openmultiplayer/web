---
title: GetVehicleHydraReactorAngle
sidebar_label: GetVehicleHydraReactorAngle
description: زاویه reactor hydra وسیله نقلیه رو دریافت می‌کنه.
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## توضیحات

زاویه reactor hydra وسیله نقلیه رو دریافت می‌کنه.

## پارامترها

| نام       | توضیحات         |
| --------- | --------------- |
| vehicleid | ID وسیله نقلیه. |

## مقادیر برگشتی

زاویهٔ راکتور هیدرای وسیلهٔ نقلیه. اگر وسیلهٔ نقلیه وجود نداشته باشه، `0` برمی‌گردونه.

## مثال‌ها

```pawn
new reactorAngle = GetVehicleHydraReactorAngle(vehicleid);
```

## توابع مرتبط

- [GetPlayerHydraReactorAngle](GetPlayerHydraReactorAngle): دریافت زاویه reactor hydra بازیکن.
