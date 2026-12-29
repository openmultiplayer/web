---
title: OnActorStreamOut
sidebar_label: OnActorStreamOut
description: Bu geri çağırma, bir aktör oyuncunun akış alanından ayrıldığında tetiklenir.
tags: ["actor"]
---

:::warning

Bu geri çağırma SA-MP 0.3.7 sürümüyle birlikte eklenmiştir. Önceki SA-MP sürümlerinde çalışmaz.

:::

## Açıklama

Bu geri çağırma, bir aktör oyuncunun akış alanından ayrıldığında tetiklenir.

| Parametre   | Açıklama                                       |
| ----------- | ---------------------------------------------- |
| actorid     | Oyuncunun akış alanından ayrılan aktör id'si.  |
| forplayerid | Aktörün akış alanından ayrıldığı oyuncu id'si. |

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

Her zaman filterscript'lerde ilk olarak çağrılır.

## Örnek

```pawn
public OnActorStreamOut(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "%d id'li aktör artık akış alanında değil.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bilmekte fayda var

:::note

Bu geri çağırma NPC'ler için de tetiklenebilir.

:::

## Bağlantılı Fonksiyonlar
