---
title: OnNPCSpawn
sidebar_label: OnNPCSpawn
description: این کالبک زمانی فراخوانده می‌شود که NPC متولد شود.
tags: ["npc"]
---

<div dir="rtl" style={{ textAlign: "right" }}>

## توضیحات

این کالبک زمانی فراخوانده می‌شود که NPC متولد شود.

## مقادیر برگشتی

این کالبک مقادیر برگشتی را پردازش نمی‌کند.

## مثال‌ها

</div>

```pawn
public OnNPCSpawn()
{
    print("NPC spawned");
    SendChat("Hello World. I'm a bot.");
    return 1;
}
```

<div dir="rtl" style={{ textAlign: "right" }}>

## کالبک‌های مرتبط

- [OnPlayerSpawn](OnPlayerSpawn): زمانی که بازیکن spawn می‌شود فراخوانی می‌شود.

</div>
