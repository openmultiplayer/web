---
title: SendClientMessagef
sidebar_label: SendClientMessagef
description: این تابع یه پیام فرمت شده با رنگ انتخابی به بازیکن خاص در چت ارسال می‌کنه.
tags: ["player", "chat"]
---

<VersionWarn version='open.mp beta build 6' />

:::warning

این تابع منسوخ شده.

تابع [SendClientMessage](SendClientMessage) الان بصورت built-in فرمت رو ساپورت می‌کنه!

:::

## توضیحات

این تابع یه پیام فرمت شده با رنگ انتخابی به بازیکن خاص در چت ارسال می‌کنه. کل خط در chatbox به رنگ تنظیم شده خواهد بود، مگر اینکه از color embedding استفاده بشه.

| نام              | توضیحات                                            |
| ---------------- | -------------------------------------------------- |
| playerid         | ID بازیکن که پیام براش نمایش داده بشه.             |
| color            | رنگ پیام (فرمت 0xRRGGBBAA Hex).                    |
| const format[]   | متنی که نمایش داده می‌شه **(حداکثر 144 کاراکتر)**. |
| OPEN_MP_TAGS:... | تعداد نامحدودی آرگومان از هر نوع.                  |

## مقدار برگشتی

**1**: تابع با موفقیت اجرا شد. موفقیت وقتی گزارش می‌شه که string بیشتر از 144 کاراکتر باشه، ولی پیام ارسال نمی‌شه.

**0**: تابع اجرا نشد. بازیکن متصل نیست.

## مشخصه‌های فرمت

| مشخصه | معنی                                                 |
| ----- | ---------------------------------------------------- |
| %i    | Unsigned Integer                                     |
| %d    | Signed Integer                                       |
| %s    | String                                               |
| %f    | عدد اعشاری                                           |
| %c    | کاراکتر ASCII                                        |
| %x    | عدد هگزادسیمال                                       |
| %b    | عدد باینری                                           |
| %%    | علامت '%' به صورت literal                            |
| %q    | Escape کردن متن برای SQLite. (اضافه شده در 0.3.7 R2) |

## مثال‌ها

```pawn
#define COLOR_RED 0xFF0000FF

public OnPlayerConnect(playerid)
{
    new number = 5;
    SendClientMessagef(playerid, -1, "The variable above is %i", number);
    return 1;
}
```

## خوب است بدانید

:::tip

- می توانید از جاسازی رنگ برای چندین رنگ در پیام استفاده کنید.
- با استفاده از "-1" به عنوان رنگ ، متن سفید می شود (به همین دلیل ساده که -1 ، اگر در نماد hexadecimal نشان داده شود ، 0xFFFFFFFF است).

:::

:::warning

- اگر پیامی بیش از 144 کاراکتر داشته باشد، ارسال نمی شود. برای جلوگیری از این امر می توان از کوتاه کردن استفاده کرد. نمایش پیام در چندین خط نیز این مسئله را حل می کند.
- از استفاده از علامت درصد (یا مشخص کننده های فرمت) در متن پیام واقعی بدون فرار صحیح از آن خودداری کنید (مانند %%). در غیر این صورت منجر به crash(خرابی) می شود.

:::

## تابع های مرتبط

- [SendClientMessageToAll](SendClientMessageToAll): فرستادن پیام به همه بازیکن ها.
- [SendPlayerMessageToPlayer](SendPlayerMessageToPlayer)
- [SendPlayerMessageToAll](SendPlayerMessageToAll)
