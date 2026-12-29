---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Ce rappel est appelé lorsque qu'un fichier enregistré reproduit avec StartRecordingPlayback a atteint sa fin.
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

## Description

Ce rappel est appelé lorsque qu'un fichier enregistré reproduit avec [StartRecordingPlayback](../functions/StartRecordingPlayback) a atteint sa fin.

## Exemples

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); // Cela relancera le fichier enregistré une fois qu'il aura fini de se reproduire.
}
```

## Fonctions Relatives

Les fonctions suivantes peuvent être utiles, car elles sont liées à ce rappel d'une manière ou d'une autre.

- [StartRecordingPlayback](../functions/StartRecordingPlayback): Lance la reproduction d'un fichier .rec déjà enregistré.
- [StopRecordingPlayback](../functions/StopRecordingPlayback): Arrête la reproduction d'un fichier .rec.
