---
title: OnPlayerLeaveRaceCheckpoint
sidebar_label: OnPlayerLeaveRaceCheckpoint
description: Bu fonksiyon, bir oyuncu yarış kontrol noktasından çıktığında çağrılır.
tags: ["player", "checkpoint", "racecheckpoint"]
---

## Açıklama

Bu fonksiyon, bir oyuncu yarış kontrol noktasından çıktığında çağrılır.

| Parametre | Açıklama                                         |
| --------- | ------------------------------------------------ |
| playerid  | Kontrol noktasından çıkış yapan oyuncunun ID'si. |

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

Filterscript komutlarında her zaman ilk olarak çağrılır.

## Örnek

```pawn
public OnPlayerLeaveRaceCheckpoint(playerid)
{
    printf("%d ID'li oyuncu yarış kontrol noktasından çıkış yaptı!", playerid);
    return 1;
}
```

## Bilmekte fayda var

<NoteNPCCallbacks />

## Bağlantılı Fonksiyonlar

- [SetPlayerCheckpoint](../functions/SetPlayerCheckpoint): Oyuncu için kontrol noktası oluşturma.
- [DisablePlayerCheckpoint](../functions/DisablePlayerCheckpoint): Oyuncu için kontrol noktasını devre dışı bırakma.
- [IsPlayerInCheckpoint](../functions/IsPlayerInCheckpoint): Oyuncunun kontrol noktasında olup olmadığını kontrol etme.
- [SetPlayerRaceCheckpoint](../functions/SetPlayerRaceCheckpoint): Oyuncu için yarış kontrol noktası oluşturma.
- [DisablePlayerRaceCheckpoint](../functions/DisablePlayerRaceCheckpoint): Oyuncu için yarış kontrol noktasını devre dışı bırakma.
- [IsPlayerInRaceCheckpoint](../functions/IsPlayerInRaceCheckpoint): Oyuncunun yarış kontrol noktasında olup olmadığını kontrol etme.
