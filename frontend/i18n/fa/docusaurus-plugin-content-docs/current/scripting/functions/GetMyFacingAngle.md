---
title: GetMyFacingAngle
sidebar_label: GetMyFacingAngle
description: زاویه فعلی NPC رو برمیگردونه.
tags: ["npc", "angle"]
---

<div dir="rtl" style={{ textAlign: "right" }}>

<DeprecatedNPC replacement='NPC_GetFacingAngle'>

```pawn
// SA-MP (a_npc.inc)
GetMyFacingAngle(angle);

// open.mp
NPC_GetFacingAngle(npcid, angle);
```

</DeprecatedNPC>

## توضیحات

زاویه فعلی NPC رو برمیگردونه.

| اسم          | توضیح                                                          |
| ------------ | -------------------------------------------------------------- |
| &Float:Angle | متغیر float برای ذخیره زاویه، به صورت reference پاس داده میشه. |

## مقادیر برگشتی

زاویه تو متغیر مشخص شده ذخیره میشه.

## مثال‌ها

</div>

```pawn
new Float:Angle;
GetMyFacingAngle(Angle);
printf("الان در زاویه %f رو به رو هستم!", Angle);
```

<div dir="rtl" style={{ textAlign: "right" }}>

## تابع‌های مرتبط

- [SetMyFacingAngle](SetMyFacingAngle): زاویه NPC رو تنظیم می‌کنه.

</div>
