---
title: OnPlayerStateChange
sidebar_label: OnPlayerStateChange
description: Bu fonksiyon, bir oyuncu durumunu değiştirdiğinde çağrılır.
tags: ["player"]
---

## Açıklama

Bu fonksiyon, bir oyuncu [durumunu](../resources/playerstates) değiştirdiğinde çağrılır. Örneğin, bir oyuncu bir aracın sürücüsündeyken yaya olarak değiştğinde çağrılır.

| Parametre | Açıklama                             |
| --------- | ------------------------------------ |
| playerid  | Durumu değiştirilen oyuncunun ID'si. |
| newstate  | Oyuncunun yeni durumu.               |
| oldstate  | Oyuncunun önceki durumu.             |

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

Filterscript komutlarında her zaman ilk olarak çağrılır.

## Örnek

```pawn
public OnPlayerStateChange(playerid, PLAYER_STATE:newstate, PLAYER_STATE:oldstate)
{
    if (oldstate == PLAYER_STATE_ONFOOT && newstate == PLAYER_STATE_DRIVER) // Oyuncu eğer araca şoför olarak bindiyse...
    {
        new vehicleid = GetPlayerVehicleID(playerid);
        AddVehicleComponent(vehicleid, 1010); // Araca nitro ekle.
    }
    return 1;
}
```

## Bilmekte fayda var

<NoteNPCCallbacks />

## Bağlantılı Fonksiyonlar

- [GetPlayerState](../functions/GetPlayerState): Oyuncunun mevcut durumunu kontrol etme.
- [GetPlayerSpecialAction](../functions/GetPlayerSpecialAction): Oyuncunun mevcut özel eylemini kontrol edin.
- [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction): Oyuncunun özel eylemini ayarlama.
