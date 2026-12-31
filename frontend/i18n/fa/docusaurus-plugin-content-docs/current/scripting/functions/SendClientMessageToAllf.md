---
title: SendClientMessageToAllf
sidebar_label: SendClientMessageToAllf
description: یه پیام فرمت شده در چت به همه بازیکنا نمایش می‌ده.
tags: ["player", "chat"]
---

<VersionWarn version='open.mp beta build 6' />

:::warning

این تابع منسوخ شده.

تابع [SendClientMessageToAll](SendClientMessageToAll) الان بصورت built-in فرمت رو ساپورت می‌کنه!

:::

## توضیحات

یه پیام فرمت شده در چت به همه بازیکنا نمایش می‌ده. این معادل multi-player تابع [SendClientMessage](SendClientMessage) هست.

| نام              | توضیحات                                             |
| ---------------- | --------------------------------------------------- |
| color            | رنگ پیام (فرمت 0xRRGGBBAA Hex).                     |
| const format[]   | پیامی که نمایش داده می‌شه **(حداکثر 144 کاراکتر)**. |
| OPEN_MP_TAGS:... | تعداد نامحدودی آرگومان از هر نوع.                   |

## مقدار برگشتی

این تابع همیشه **true** (**1**) برمی‌گردونه.

## مثال‌ها

```pawn
#define HELLO_WORLD "Hello World"

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/helloworld", true) == 0)
    {
        // Send a message to everyone.
        SendClientMessageToAllf(-1, "%s!", HELLO_WORLD);
        return 1;
    }
    return 0;
}
```

## خوب است بدانید

:::warning

بدون فرمت رشته ای که ارسال می شود ، از استفاده از مشخص کننده های فرمت در پیام های خود خودداری کنید. در غیر این صورت منجر به crash(خرابی) می شود.

:::

## تابع های مرتبط

- [SendClientMessage](SendClientMessage): فرستادن پیام برای یک بازیکن خاص.
- [SendPlayerMessageToAll](SendPlayerMessageToAll)
