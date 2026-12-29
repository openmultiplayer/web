---
title: SetMyPos
sidebar_label: SetMyPos
description: موقعیت NPC رو تنظیم می‌کنه
tags: ["npc"]
---

<DeprecatedNPC replacement='NPC_SetPos'>

```pawn
// SA-MP (a_npc.inc)
SetMyPos(x, y, z);

// open.mp
NPC_SetPos(npcid, x, y, z);
```

</DeprecatedNPC>

## توضیحات

موقعیت NPC رو تنظیم می‌کنه.

| نام     | توضیح                                  |
| ------- | -------------------------------------- |
| Float:x | مختصات X که می‌خوایم NPC رو قرار بدیم. |
| Float:y | مختصات Y که می‌خوایم NPC رو قرار بدیم. |
| Float:z | مختصات Z که می‌خوایم NPC رو قرار بدیم. |

## مقادیر بازگشتی

این function هیچ مقدار خاصی بر نمی‌گردونه.

## مثال

```pawn
SetMyPos(0.0, 0.0, 3.0);
```

## توابع مرتبط

- [GetMyPos](GetMyPos): موقعیت فعلی NPC رو دریافت می‌کنه.
