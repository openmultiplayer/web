---
title: OnPlayerObjectMoved
sidebar_label: OnPlayerObjectMoved
description: Fonksiyon, bir oyuncu objesi MovePlayerObject'den sonra hareket ettirildiğinde (hareket etmeyi durdurduğunda) çağrılır.
tags: ["player", "object", "playerobject"]
---

## Açıklama

Fonksiyon, bir oyuncu objesi MovePlayerObject'den sonra hareket ettirildiğinde (hareket etmeyi durdurduğunda) çağrılır.

| Parametre | Açıklama                                  |
| --------- | ----------------------------------------- |
| playerid  | Objenin atandığı oyuncunun ID'si.         |
| objectid  | Hareket ettirilen oyuncu objesinin ID'si. |

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

Filterscript komutlarında her zaman ilk olarak çağrılır.

## Örnek

```pawn
public OnPlayerObjectMoved(playerid, objectid)
{
    printf("Oyuncu objesi haraket ettirildi: object id: %d oyuncu id: %d", objectid, playerid);
    return 1;
}
```

## Bilmekte fayda var

:::note

Bu fonksiyon, NPC için de çağrılabilir.

:::

## Bağlantılı Fonksiyonlar

- [MovePlayerObject](../functions/MovePlayerObject): Oyuncu objesi hareket ettirme.
- [IsPlayerObjectMoving](../functions/IsPlayerObjectMoving): Oyuncu objesinin hareket edip etmediğini kontrol etme.
- [StopPlayerObject](../functions/StopPlayerObject): Hareket eden oyuncu objesini durdurma.
- [CreatePlayerObject](../functions/CreatePlayerObject): Oyuncu objesi oluşturma.
- [DestroyPlayerObject](../functions/DestroyPlayerObject): Oyuncu objesi silme.
