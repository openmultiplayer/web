---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Acest callback este apelat atunci când un fișier înregistrat care este reprodus cu StartRecordingPlayback a ajuns la final.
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

## Descriere

Acest callback este apelat atunci când un fișier înregistrat care este reprodus cu StartRecordingPlayback a ajuns la final.

## Exemple

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); //Acest lucru ar porni din nou fișierul înregistrat odată ce se termină reproducerea.
}
```
