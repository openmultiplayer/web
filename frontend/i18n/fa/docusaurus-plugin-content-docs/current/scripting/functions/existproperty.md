---
title: existproperty
sidebar_label: existproperty
description: بررسی وجود یک خاصیت.
tags: ["core", "property"]
---

## توضیحات

بررسی وجود یک خاصیت.

| نام          | توضیحات                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| id           | [ماشین مجازی](https://en.wikipedia.org/wiki/Virtual_machine) برای استفاده، باید این را صفر نگه دارید. _(اختیاری=0)_ |
| const name[] | نام خاصیت، باید این را "" نگه دارید.                                                                                |
| value        | شناسه یکتای خاصیت. از تابع hash برای محاسبه آن از رشته استفاده کنید. _(اختیاری=cellmin)_                            |

## مقادیر بازگشتی

**true** اگر خاصیت وجود داشته باشد و در غیر این صورت **false**.

## مثال‌ها

```pawn
if (existproperty(0, "", 123984334))
{
    //خاصیت وجود دارد، کاری انجام دهید
}
```

## خوب است بدانید

:::tip

توصیه می‌شود به جای این native ها از PVars/SVars یا [پلاگین GVar](https://github.com/samp-incognito/samp-gvar-plugin) استفاده کنید زیرا بسیار کند هستند.

:::

## توابع مرتبط

- [setproperty](setproperty): تنظیم یک خاصیت.
- [getproperty](getproperty): دریافت مقدار یک خاصیت.
- [deleteproperty](deleteproperty): حذف یک خاصیت.
