---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Acest callback este apelat atunci când un fișier înregistrat care este reprodus cu StartRecordingPlayback a ajuns la final.
tags: ["npc", "recording", "playback"]
---

## Descriere

Acest callback este apelat atunci când un fișier înregistrat care este reprodus cu StartRecordingPlayback a ajuns la final.

## Returnări

Acest callback nu se ocupă de returnări.

## Exemple

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); //Acest lucru ar porni din nou fișierul înregistrat odată ce se termină reproducerea.
}
```
