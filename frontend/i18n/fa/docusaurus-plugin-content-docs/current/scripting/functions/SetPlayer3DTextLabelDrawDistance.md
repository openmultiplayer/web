---
title: SetPlayer3DTextLabelDrawDistance
sidebar_label: SetPlayer3DTextLabelDrawDistance
description: فاصله نمایش یک 3D text label بازیکن رو تنظیم می‌کنه.
tags: ["player", "3dtextlabel"]
---

<VersionWarn version='omp v1.1.0.2612' />

<div dir="rtl" style={{ textAlign: "right" }}>

## توضیحات

فاصله نمایش یک 3D text label بازیکن رو تنظیم می‌کنه.

| اسم                 | توضیح                                                            |
| ------------------- | ---------------------------------------------------------------- |
| playerid            | شناسه بازیکن.                                                    |
| PlayerText3D:textid | شناسه 3D text label بازیکن که می‌خوای فاصله نمایشش رو تنظیم کنی. |
| Float:drawDistance  | فاصله‌ای که از اون می‌تونی 3D text label رو ببینی.               |

## مقادیر برگشتی

**true** - تابع با موفقیت اجرا شد.

**false** - تابع نتونست اجرا بشه. بازیکن یا 3D text label وجود نداره.

## مثال‌ها

</div>

```pawn
new PlayerText3D:playerTextId;
new Float:x, Float:y, Float:z;

GetPlayerPos(playerid, x, y, z);
playerTextId = CreatePlayer3DTextLabel(playerid, "Hello\nI'm at your position", 0x008080FF, x, y, z, 40.0);

SetPlayer3DTextLabelDrawDistance(playerid, playerTextId, 20.0);
// The draw distance changed from 40.0 to 20.0
```

<div dir="rtl" style={{ textAlign: "right" }}>

## تابع‌های مرتبط

- [GetPlayer3DTextLabelDrawDistance](GetPlayer3DTextLabelDrawDistance): گرفتن فاصله نمایش 3D text label بازیکن.
- [Set3DTextLabelDrawDistance](Set3DTextLabelDrawDistance): تنظیم فاصله نمایش 3D text label.

</div>
