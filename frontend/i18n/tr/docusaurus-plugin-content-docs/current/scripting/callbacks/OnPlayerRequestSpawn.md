---
title: OnPlayerRequestSpawn
sidebar_label: OnPlayerRequestSpawn
description: Fonksiyon, Bir oyuncu SHIFT'e basarak veya 'Spawn' düğmesine tıklayarak sınıf seçimi yoluyla doğmaya çalıştığında çağrılır.
tags: ["player", "class"]
---

## Açıklama

Fonksiyon, Bir oyuncu SHIFT'e basarak veya 'Spawn' düğmesine tıklayarak sınıf seçimi yoluyla doğmaya çalıştığında çağrılır.

| Parametre | Açıklama                        |
| --------- | ------------------------------- |
| playerid  | Doğmak isteyen oyuncunun ID'si. |

## Çalışınca Vereceği Sonuçlar

Filterscript komut dosyalarında her zaman ilk olarak çağrılır, bu nedenle **0** döndürmek diğer komut dosyalarının da görmesini engeller.

## Örnek

```pawn
public OnPlayerRequestSpawn(playerid)
{
    if (!IsPlayerAdmin(playerid))
    {
        SendClientMessage(playerid, -1, "Doğamazsınız.");
        return 0;
    }
    return 1;
}
```

## Bilmekte fayda var

<NoteNPCCallbacks />

:::tip

Oyuncuların belirli sınıflarla ortaya çıkmasını önlemek için son görüntülenen sınıf, [OnPlayerRequestClass](OnPlayerRequestClass) içinde bir değişkene kaydedilmelidir.

:::

## Bağlantılı Fonksiyonlar
