---
title: AllowInteriorWeapons
sidebar_label: AllowInteriorWeapons
description: Interior içinde silah kullanımını kısıtlamanızı sağlar.
tags: ["weapon", "interior"]
---

## Açıklama

Bu fonksiyonla interior içlerinde silah kullanıp kullanılamayacağını belirlersiniz.

| İsim  | Açıklama                                                             |
| ----- | -------------------------------------------------------------------- |
| allow | izni vermek için **1**, kapatmak için **0** (default olarak 1 gelir) |

## Çalışınca Vereceği Sonuçlar

Bu fonksiyon geliştiriciye dönüt vermez.

## Örnekler

```pawn
public OnGameModeInit()
{
    // Bu kod interior içinde silah kullanımına izin verir
    AllowInteriorWeapons(1);
    return 1;
}
```

## Bilmekte fayda var

:::warning

Bu fonksiyon şu anki SA:MP sürümünde çalışmamakta!

:::

## Bağlantılı Fonksiyonlar

- [SetPlayerInterior](SetPlayerInterior): Oyuncunun interiorunu değiştirin.
- [GetPlayerInterior](GetPlayerInterior): Oyuncunun interiorunu öğrenin.

## Bağlantılı Geri Çağırmalar

- [OnPlayerInteriorChange](../callbacks/OnPlayerInteriorChange): Bu callback oyuncunun interioru değiştiğinde çağrılır.
