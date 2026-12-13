---
title: OnNPCSpawn
sidebar_label: OnNPCSpawn
description: Bu geri çağırma, bir NPC doğduğunda çağrılır.
tags: ["npc"]
---

## Açıklama

Bu geri çağırma, bir NPC doğduğunda çağrılır.

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

## Örnek

```pawn
public OnNPCSpawn()
{
    print("NPC doğdu");
    SendChat("Merhaba Dünya. Ben bir botum.");
    return 1;
}
```
