---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Bu geri çağırma, StartRecordingPlayback ile oynatılan bir kaydın sonuna gelindiğinde çağrılır.
tags: ["npc", "recording", "playback"]
---

## Açıklama

Bu geri çağırma, StartRecordingPlayback ile oynatılan bir kaydın sonuna gelindiğinde çağrılır.

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

## Örnek

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); // Bu, kaydın bitiminde tekrar oynatılmasını sağlar.
}
```

## Bağlantılı Fonksiyonlar

Aşağıdaki fonksiyonlar bu geri çağırma ile bir şekilde ilişkilidir ve faydalı olabilirler.

- [StartRecordingPlayback](../functions/StartRecordingPlayback): Kayıtlı bir .rec dosyasını oynatmaya başlar.
- [StopRecordingPlayback](../functions/StopRecordingPlayback): Bir .rec dosyasının oynatılmasını durdurur.
