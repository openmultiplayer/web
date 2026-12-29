---
title: OnPlayerExitedMenu
sidebar_label: OnPlayerExitedMenu
description: Oyuncu bir menüden çıktığında çağrılır.
tags: ["player", "menu"]
---

## Açıklama

Oyuncu bir menüden çıktığında çağrılır.

| Parametre | Açıklama                      |
| --------- | ----------------------------- |
| playerid  | Menüden çıkan oyuncunun ID'si |

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

Her zaman öncelikle oyun modunda çağrılır.

## Örnek

```pawn
public OnPlayerExitedMenu(playerid)
{
    TogglePlayerControllable(playerid, 1); // oyuncuyu menüden çıktığında unfreeze durumuna getirir
    return 1;
}
```

## Bağlantılı Fonksiyonlar

- [CreateMenu](../functions/CreateMenu): Menü oluşturur.
- [DestroyMenu](../functions/DestroyMenu): Menü siler.
