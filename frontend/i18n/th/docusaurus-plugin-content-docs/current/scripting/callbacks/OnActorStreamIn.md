---
title: OnActorStreamIn
sidebar_label: OnActorStreamIn
description: Callback นี้ถูกเรียกเมื่อแอคเตอร์ถูกสตรีมเข้าโดยไคลเอนต์ของผู้เล่น
tags: ["actor"]
---

:::warning

Callback นี้ถูกเพิ่มใน SA-MP 0.3.7 และจะไม่ทำงานในเวอร์ชั่นก่อนหน้านี้!

:::

## คำอธิบาย

Callback นี้ถูกเรียกเมื่อแอคเตอร์ถูกสตรีมเข้าโดยไคลเอนต์ของผู้เล่น

| ชื่อ        | คำอธิบาย                             |
| ----------- | ------------------------------------ |
| actorid     | ไอดีของแอคเตอร์ที่สตรีมเข้าหาผู้เล่น |
| forplayerid | ไอดีของผู้เล่นที่แอคเตอร์สตรีมเข้าหา |

## ส่งคืน

Callback นี้ไม่มีการส่งค่ากลับ

จะถูกเรียกใน Filterscripts ก่อนเป็นอันดับแรกเสมอ

## ตัวอย่าง

```pawn
public OnActorStreamIn(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "ตอนนี้แอคเตอร์ %d ได้สตรีมเข้าหาคุณ", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## ควรรู้

:::note

NPC สามารถเรียก Callback นี้ได้

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน
