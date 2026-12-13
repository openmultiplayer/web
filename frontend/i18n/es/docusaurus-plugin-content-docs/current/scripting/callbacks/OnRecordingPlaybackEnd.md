---
title: OnRecordingPlaybackEnd
description: Este callback se llama cuando un archivo grabado siendo reproduciendo con StartRecordingPlayback llega a su fin.
tags: ["npc", "recording", "playback"]
---

## Description

Este callback se llama cuando un archivo grabado siendo reproduciendo con StartRecordingPlayback llega a su fin.

## Devoluciones

Este callback no controla devoluciones.

## Ejemplos

```pawn
public OnRecordingPlaybackEnd()
{
    StartRecordingPlayback(PLAYER_RECORDING_TYPE_DRIVER, "all_around_lv_bus"); //Esto iniciaría el archivo grabado nuevamente una vez que termine de reproducirse.
}
```

## Funciones Relacionadas

Las siguientes funciones pueden ser útiles, ya que están relacionadas de alguna forma u otra con OnRecordingPlaybackEnd:

- StartRecordingPlayback: Inicia la reproducción de un archivo.
- StopRecordingPlayback: Detiene de reproducir un archivo.
