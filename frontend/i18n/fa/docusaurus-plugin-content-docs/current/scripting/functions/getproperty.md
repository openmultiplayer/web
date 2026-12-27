---
title: getproperty
sidebar_label: getproperty
description: یه property خاص رو از حافظه دریافت می‌کنه، string به صورت packed برگردونده می‌شه!
tags: ["core", "property"]
---

## توضیحات

یه property خاص رو از حافظه دریافت می‌کنه، string به صورت packed برگردونده می‌شه!

| نام          | توضیحات                                                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| id           | [ماشین مجازی](https://en.wikipedia.org/wiki/Virtual_machine) برای استفاده، بهتره صفر بذاری. _(اختیاری=0)_ |
| const name[] | اسم property، بهتره "" بذاری.                                                                             |
| value        | ID منحصر به فرد property، از hash-function استفاده کن تا از string محاسبه کنی. _(اختیاری=cellmin)_        |
| string[]     | متغیری برای ذخیره نتیجه، به صورت reference پاس داده می‌شه.                                                 |

## مقادیر برگشتی

مقدار یه property وقتی name پاس داده می‌شه؛ آرگومان string رو پر می‌کنه وقتی value پاس داده شه. اگه property وجود نداشته باشه، این تابع صفر برمی‌گردونه.

## مثال‌ها

```pawn
new value[16];

getproperty(0, "", 123984334, value);

strunpack(value, value, sizeof(value));

print(value);
```

## خوب است بدانید

:::tip

پیشنهاد می‌شه از PVars/SVars یا [پلاگین GVar](https://github.com/samp-incognito/samp-gvar-plugin) به جای این native ها استفاده کنی چون خیلی کندن.

:::

## توابع مرتبط

- [setproperty](setproperty): تنظیم یه property.
- [deleteproperty](deleteproperty): حذف یه property.
- [existproperty](existproperty): بررسی وجود یه property.
