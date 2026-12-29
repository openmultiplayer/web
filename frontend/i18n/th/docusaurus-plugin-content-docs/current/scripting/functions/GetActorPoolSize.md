---
title: GetActorPoolSize
sidebar_label: GetActorPoolSize
description: Gets the highest actorid created on the server.
tags: ["actor"]
---

:::warning

ฟังก์ชั่นนี้ถูกเพิ่มใน SA-MP 0.3.7 และจะไม่ทำงานในเวอร์ชั่นก่อนหน้านี้!

:::

## คำอธิบาย

Gets the highest actorid created on the server. Note that in SA:MP this function is broken and will return `0` even when there are no actors. open.mp correct this to return `-1`, but also deprecate the function in favour of `MAX_ACTORS` or `foreach`.

## ตัวอย่าง

```pawn
SetAllActorsHealth(Float:health)
{
    for (new i = 0, j = GetActorPoolSize(); i <= j; i++)
    {
        if (IsValidActor(i))
        {
            SetActorHealth(i, health);
        }
    }
}
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [CreateActor](CreateActor): Create an actor (static NPC).
- [IsValidActor](IsValidActor): Check if actor id is valid.
- [SetActorHealth](SetActorHealth): Set the health of an actor.
