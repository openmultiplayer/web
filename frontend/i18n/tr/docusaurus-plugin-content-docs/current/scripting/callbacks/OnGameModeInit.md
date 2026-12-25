---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Bu geri çağırma oyun modu başladığında tetiklenir.
tags: ["gamemode"]
---

## Açıklama

Bu geri çağırma oyun modu başladığında tetiklenir.

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

Her zaman ilk olarak gamemode'da çağrılır.

## Örnek

```pawn
public OnGameModeInit()
{
    print("Gamemode started!");
    return 1;
}
```

## Bilmekte fayda var

:::tip

Bu geri çağırma ayrıca bir filterscript içinde eğer oyun modu changemode veya gmx gibi [komutlarla](../../server/ControllingServer#rcon-komutları) değiştirilirse oyun modu değişim kontrolünün yapılması için kullanılabilir.(filterscript yeniden yüklenmez)

:::

## Bağlantılı Fonksiyonlar
