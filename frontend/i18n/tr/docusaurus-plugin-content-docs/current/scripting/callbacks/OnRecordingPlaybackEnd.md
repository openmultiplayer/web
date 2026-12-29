---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Bu geri çağırma, StartRecordingPlayback ile oynatılan bir kaydın sonuna gelindiğinde çağrılır.
tags: ["npc", "recording", "playback"]
---

<DeprecatedNPC name='callback' replacement='OnNPCPlaybackEnd'>

```pawn
// SA-MP (a_npc.inc)
public OnRecordingPlaybackEnd()

// open.mp
public OnNPCPlaybackEnd(npcid, recordid)
```

</DeprecatedNPC>

## Açıklama

Bu geri çağırma, StartRecordingPlayback ile oynatılan bir kaydın sonuna gelindiğinde çağrılır.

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
