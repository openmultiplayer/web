---
title: floatsqroot
sidebar_label: floatsqroot
description: جذر مربع مقدار داده شده رو محاسبه میکنه.
tags: ["math", "floating-point"]
---

## توضیحات

[جذر مربع](https://en.wikipedia.org/wiki/Square_root) مقدار داده شده رو محاسبه میکنه.

| نام         | توضیحات                               |
| ----------- | ------------------------------------- |
| Float:value | مقداری که جذر مربعش رو محاسبه میکنیم. |

## برگشتی

جذر مربع مقدار ورودی، به صورت float.

## مثال‌ها

```pawn
new Float:sqroot = floatsqroot(25.0); // برمیگردونه 5.0، چونکه 5x5 = 25
```

## خوب است بدانید

:::note

این تابع یک خطای "domain" میده اگر مقدار ورودی منفی باشه. میتونی از [floatabs](floatabs) استفاده کنی تا مقدار مطلق (مثبت) رو بگیری.

:::

## توابع مرتبط

- [floatpower](floatpower): رساندن یک مقدار به توان exponent.
- [floatlog](floatlog): گرفتن logarithm مقدار float.
