---
title: GetServerTickRate
sidebar_label: GetServerTickRate
description: tick rate (مثل FPS) سرور رو دریافت می‌کنه.
tags: ["server", "network monitoring"]
---

## توضیحات

tick rate (مثل FPS) سرور رو دریافت می‌کنه.

## مقادیر برگشتی

تعداد تیک‌های سرور در هر ثانیه. وقتی سرور تازه راه‌اندازی شده باشه، **0** برمی‌گردونه.

## مثال‌ها

```pawn
printf("The current server tick rate is: %i", GetServerTickRate());
```

## توابع مرتبط

- [GetNetworkStats](GetNetworkStats): networkstats سرور رو دریافت کرده و تو یه string ذخیره می‌کنه.
