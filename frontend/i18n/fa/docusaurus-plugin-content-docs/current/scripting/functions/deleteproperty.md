---
title: deleteproperty
sidebar_label: deleteproperty
description: حذف یک خاصیت از پیش تنظیم شده (setproperty).
tags: ["core", "property"]
---

## توضیحات

حذف یک خاصیت از پیش تنظیم شده ([setproperty](setproperty)).

| نام          | توضیحات                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| id           | [ماشین مجازی](https://en.wikipedia.org/wiki/Virtual_machine) برای استفاده. باید این را صفر نگه دارید. _(اختیاری=0)_ |
| const name[] | نام خاصیت، باید این را خالی نگه دارید ("").                                                                         |
| value        | شناسه یکتای خاصیت. از تابع hash برای محاسبه آن از رشته استفاده کنید. _(اختیاری=cellmin)_                            |

## مقادیر بازگشتی

مقدار خاصیت. اگر خاصیت وجود نداشته باشد، تابع 0 برمی‌گرداند.

## مثال‌ها

```pawn
deleteproperty(0, "", 123984334);
```

## خوب است بدانید

:::tip

توصیه می‌شود به جای این native ها از PVars/SVars یا [پلاگین GVar](https://github.com/samp-incognito/samp-gvar-plugin) استفاده کنید زیرا بسیار کند هستند.

:::

## توابع مرتبط

- [setproperty](setproperty): تنظیم یک خاصیت.
- [getproperty](getproperty): دریافت مقدار یک خاصیت.
- [existproperty](existproperty): بررسی وجود یک خاصیت.
