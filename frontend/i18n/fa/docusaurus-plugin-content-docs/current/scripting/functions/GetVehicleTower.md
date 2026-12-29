---
title: GetVehicleTower
sidebar_label: GetVehicleTower
description: ID کابینی که به یه وسیله نقلیه وصل شده رو دریافت می‌کنه.
tags: ["vehicle"]
---

:::warning

این تابع deprecated شده، [GetVehicleCab](GetVehicleCab) رو ببین.

:::

## توضیحات

ID کابینی که به یه وسیله نقلیه وصل شده رو دریافت می‌کنه.

| نام       | توضیحات                                        |
| --------- | ---------------------------------------------- |
| vehicleid | ID وسیله نقلیه‌ای که می‌خوای کابین‌ش رو بگیری. |

## مقادیر برگشتی

شناسهٔ وسیلهٔ نقلیهٔ کشنده، یا `INVALID_VEHICLE_ID` اگر وسیلهٔ نقلیه نامعتبر باشد یا کشنده‌ای به آن متصل نباشد.

## مثال‌ها

```pawn
new cabId = GetVehicleTower(vehicleid);
```

## توابع مرتبط

- [GetVehicleTrailer](GetVehicleTrailer): دریافت ID تریلری که به یه وسیله نقلیه وصل شده.
