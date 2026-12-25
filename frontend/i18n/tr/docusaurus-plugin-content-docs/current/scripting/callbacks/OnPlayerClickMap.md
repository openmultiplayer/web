---
title: OnPlayerClickMap
sidebar_label: OnPlayerClickMap
description: Bu geri çağırma oyuncu haritada bir yer işaretlediğinde çağrılır.
tags: ["player"]
---

## Açıklama

Bu geri çağırma oyuncu haritada bir yer işaretlediğinde çağrılır.

| Parametre | Açıklama                                                        |
| --------- | --------------------------------------------------------------- |
| playerid  | Oyuncunun id'si                                                 |
| Float:fX  | İşaretlediği yerin X koordinatı.                                |
| Float:fY  | İşaretlediği yerin Y koordinatı.                                |
| Float:fZ  | İşaretlediği yerin Z koordinatı. (kullanışsız - notu inceleyin) |

## Çalışınca Vereceği Sonuçlar

**1** - Diğer filterscriptlerin bu geri çağırma çalıştırmasını engeller.

**0** - Diğer filterscriptler içinde aranması için pas geçilir.

Her zaman öncelikle oyun modunda çağrılır.

## Örnek

```pawn
public OnPlayerClickMap(playerid, Float:fX, Float:fY, Float:fZ)
{
    SetPlayerPosFindZ(playerid, fX, fY, fZ);
    return 1;
}
```

## Bilmekte fayda var

:::note

- Bu geri çağırma sadece haritada bir yer işaretlemek için tıkladığında çağrılır, tuşa basarak işaretlediğinde çağrılmaz.
- Eğer oyuncu işaretlediği yerden uzaksa Z koordinatı 0 (geçersiz) olarak döndürülür, bunu çözmek için [ColAndreas](https://github.com/Pottus/ColAndreas) veya [MapAndreas](https://github.com/philip1337/samp-plugin-mapandreas) pluginini kullanın.

:::

## Bağlı Fonksiyonlar
