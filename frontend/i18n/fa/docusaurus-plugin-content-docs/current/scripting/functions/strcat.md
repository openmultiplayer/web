---
title: strcat
sidebar_label: strcat
description: این تابع دو رشته را به هم متصل (ترکیب) می‌کند در رشته مقصد.
tags: ["string"]
---

## توضیحات

این تابع دو رشته را به هم [متصل](https://en.wikipedia.org/wiki/Concatenation) (ترکیب) می‌کند در رشته مقصد.

| نام                       | توضیحات                              |
| ------------------------- | ------------------------------------ |
| dest[]                    | رشته‌ای برای ذخیره دو رشته متصل شده. |
| const source[]            | رشته منبع.                           |
| maxlength = sizeof (dest) | حداکثر طول مقصد.                     |

## مقادیر بازگشتی

طول رشته مقصد جدید.

## مثال‌ها

```pawn
new string[40] = "Hello";
strcat(string, " World!");

// رشته حالا 'Hello World!' است
```

## توابع مرتبط

- [strcmp](strcmp): مقایسه دو رشته برای بررسی یکسان بودن.
- [strfind](strfind): جستجوی یک رشته در رشته دیگر.
- [strdel](strdel): حذف بخشی از یک رشته.
- [strins](strins): درج متن در یک رشته.
- [strlen](strlen): دریافت طول یک رشته.
- [strmid](strmid): استخراج بخشی از یک رشته به رشته دیگر.
- [strpack](strpack): بسته‌بندی یک رشته در رشته مقصد.
- [strval](strval): تبدیل یک رشته به عدد صحیح.
