---
title: EnableStuntBonusForAll
sidebar_label: EnableStuntBonusForAll
description: پاداش شیرین‌کاری را برای همه بازیکنان فعال یا غیرفعال می‌کند.
tags: ["player", "stunt bonus"]
---

## توضیحات

پاداش شیرین‌کاری را برای همه بازیکنان فعال یا غیرفعال می‌کند. در صورت فعال بودن، بازیکنان هنگام انجام شیرین‌کاری با خودرو (مثل چرخیدن روی دو چرخ) پاداش پولی دریافت خواهند کرد.

| نام         | توضیحات                                                            |
| ----------- | ------------------------------------------------------------------ |
| bool:enable | 'true' برای فعال کردن پاداش شیرین‌کاری یا 'false' برای غیرفعالشان. |

## مقادیر بازگشتی

این تابع مقدار مشخصی برنمی‌گرداند.

## مثال‌ها

```pawn
public OnGameModeInit()
{
    EnableStuntBonusForAll(false);
    return 1;
}
```

## خوب است بدانید

:::tip

همچنین می‌توانید پاداش شیرین‌کاری را از طریق [config.json](../../server/config.json) فعال/غیرفعال کنید

```json
"use_stunt_bonuses": false,
```

:::

## توابع مرتبط

- [EnableStuntBonusForPlayer](EnableStuntBonusForPlayer): فعال/غیرفعال کردن پاداش شیرین‌کاری برای بازیکن.
