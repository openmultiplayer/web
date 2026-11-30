---
title: TextDrawGetBackgroundColour
sidebar_label: TextDrawGetBackgroundColour
description: رنگ پس‌زمینه یک textdraw رو بدست میاره.
tags: ["textdraw"]
---

<VersionWarn version='omp v1.1.0.2612' />

## توضیحات

رنگ پس‌زمینه یک textdraw رو بدست می‌آره.

| نام         | توضیحات                                                 |
| ----------- | ------------------------------------------------------- |
| Text:textid | ID textdraw ای که می‌خوای رنگ پس‌زمینه‌ش رو بدست بیاری. |

## مقدار برگشتی

رنگ پس‌زمینه textdraw رو برمی‌گردونه.

## مثال‌ها

```pawn
new Text:gMyTextdraw;

public OnGameModeInit()
{
    gMyTextdraw = TextDrawCreate(123.0, 123.0, "Example");
    TextDrawSetOutline(gMyTextdraw, 1);
    TextDrawBackgroundColour(gMyTextdraw, 0xFF0000FF);

    new backgroundColour = TextDrawGetBackgroundColour(gMyTextdraw);
    // backgroundColour = 0xFF0000FF
    return 1;
}
```

## توابع مرتبط

- [TextDrawCreate](TextDrawCreate): یک textdraw بساز.
- [TextDrawDestroy](TextDrawDestroy): یک textdraw رو نابود کن.
- [TextDrawBoxColour](TextDrawBoxColour): رنگ باکس توی textdraw رو تنظیم کن.
- [TextDrawBackgroundColour](TextDrawBackgroundColour): رنگ پس‌زمینه textdraw رو تنظیم کن.
- [TextDrawAlignment](TextDrawAlignment): تراز textdraw رو تنظیم کن.
- [TextDrawFont](TextDrawFont): فونت textdraw رو تنظیم کن.
- [TextDrawLetterSize](TextDrawLetterSize): اندازه حروف متن توی textdraw رو تنظیم کن.
- [TextDrawTextSize](TextDrawTextSize): اندازه باکس textdraw رو تنظیم کن.
- [TextDrawSetOutline](TextDrawSetOutline): انتخاب کن که آیا متن outline داره یا نه.
- [TextDrawSetShadow](TextDrawSetShadow): سایه روی textdraw رو فعال/غیرفعال کن.
- [TextDrawSetProportional](TextDrawSetProportional): فاصله متن توی textdraw رو به نسبت متناسب تنظیم کن.
- [TextDrawUseBox](TextDrawUseBox): فعال/غیرفعال کن که آیا textdraw باکس داره یا نه.
- [TextDrawSetString](TextDrawSetString): متن توی textdraw موجود رو تنظیم کن.
- [TextDrawShowForPlayer](TextDrawShowForPlayer): textdraw رو برای یک بازیکن خاص نشون بده.
- [TextDrawHideForPlayer](TextDrawHideForPlayer): textdraw رو برای یک بازیکن خاص مخفی کن.
- [TextDrawShowForAll](TextDrawShowForAll): textdraw رو برای همه بازیکنا نشون بده.
- [TextDrawHideForAll](TextDrawHideForAll): textdraw رو برای همه بازیکنا مخفی کن.
