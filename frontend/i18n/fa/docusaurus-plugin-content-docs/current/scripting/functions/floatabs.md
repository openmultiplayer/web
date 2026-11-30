---
title: floatabs
sidebar_label: floatabs
description: این تابع مقدار مطلق یک عدد اعشاری رو برمی‌گردونه.
tags: ["math", "floating-point"]
---

<div dir="rtl" style={{ textAlign: "right" }}>

## توضیحات

این تابع [مقدار مطلق](https://en.wikipedia.org/wiki/Absolute_value) یک عدد اعشاری رو برمی‌گردونه.

| اسم         | توضیح                                      |
| ----------- | ------------------------------------------ |
| Float:value | عدد اعشاری که می‌خوای مقدار مطلقش رو بگیری |

## مقادیر برگشتی

مقدار مطلق عدد اعشاری (به شکل عدد اعشاری).

## مثال‌ها

</div>

```pawn
new Float:value;

value = floatabs(47.0); // این مقدار 47.0 برمی‌گردونه

value = floatabs(-47.0); // این هم همون رو برمی‌گردونه.
```
