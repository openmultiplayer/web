---
title: SetMyFacingAngle
sidebar_label: SetMyFacingAngle
description: زاویه رو به رو بودن NPC رو تنظیم می‌کنه.
tags: ["npc", "angle"]
---

<DeprecatedNPC replacement='NPC_SetFacingAngle'>

```pawn
// SA-MP (a_npc.inc)
SetMyFacingAngle(angle);

// open.mp
NPC_SetFacingAngle(npcid, angle);
```

</DeprecatedNPC>

## توضیحات

زاویه رو به رو بودن NPC رو تنظیم می‌کنه.

| نام       | توضیح                         |
| --------- | ----------------------------- |
| Float:ang | زاویه جدید رو به رو بودن NPC. |

## مثال‌ها

```pawn
SetMyFacingAngle(0); //NPC roo be shamal mikone
```

```pawn
       shamal (0)
          |
(90) gharb- -shargh (270)
          |
       jonoob (180)
```

## توابع مرتبط

- [GetMyFacingAngle](GetMyFacingAngle): زاویه رو به رو بودن NPC رو دریافت می‌کنه.
