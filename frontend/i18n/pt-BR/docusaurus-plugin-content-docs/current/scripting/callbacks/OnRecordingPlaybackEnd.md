---
title: OnRecordingPlaybackEnd
sidebar_label: OnRecordingPlaybackEnd
description: Essa callback é executada quando uma gravação de NPC reproduzida com a função StartRecordingPlayback finaliza sua reprodução.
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

## Descrição

Essa callback é executada quando uma gravação de NPC reproduzida com a função StartRecordingPlayback finaliza sua reprodução.

## Exemplos

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); //Isso fará com que o record seja iniciado novamente ao finalizar sua reprodução.
}
```
