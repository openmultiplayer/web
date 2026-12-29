---
title: StopRecordingPlayback
sidebar_label: StopRecordingPlayback
description: Isto interromperá o arquivo .rec atual que está sendo executado pelo NPC, fazendo-o ficar ocioso até que outra ordem seja dada.
tags: ["npc", "recording", "playback"]
---

<DeprecatedNPC replacement='NPC_StopPlayback'>

```pawn
// SA-MP (a_npc.inc)
StopRecordingPlayback();

// open.mp
NPC_StopPlayback(npcid);
```

</DeprecatedNPC>

## Descrição

Isto interromperá o arquivo .rec atual que está sendo executado pelo NPC, fazendo-o ficar ocioso até que outra ordem seja dada.

## Exemplos

```pawn
public OnNPCExitVehicle(vehicleid, seatid)
{
    StopRecordingPlayback();
}
```

## Funções Relacionadas

- [StartRecordingPlayback](StartRecordingPlayback): Para a reprodução de um arquivo .rec.
