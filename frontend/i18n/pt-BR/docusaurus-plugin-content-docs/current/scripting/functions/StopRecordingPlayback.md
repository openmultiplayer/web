---
title: StopRecordingPlayback
sidebar_label: StopRecordingPlayback
description: Isto interromperá o arquivo .rec atual que está sendo executado pelo NPC, fazendo-o ficar ocioso até que outra ordem seja dada.
tags: ["npc", "recording", "playback"]
---

:::warning

Esta função está obsoleta. Veja [NPC_StopPlayback](NPC_StopPlayback).

:::

## Descrição

Isto interromperá o arquivo .rec atual que está sendo executado pelo NPC, fazendo-o ficar ocioso até que outra ordem seja dada.

## Retornos

Esta função não retorna nenhum valor específico.

## Exemplos

```pawn
public OnNPCExitVehicle(vehicleid, seatid)
{
    StopRecordingPlayback();
}
```

## Funções Relacionadas

- [StartRecordingPlayback](StartRecordingPlayback): Para a reprodução de um arquivo .rec.
