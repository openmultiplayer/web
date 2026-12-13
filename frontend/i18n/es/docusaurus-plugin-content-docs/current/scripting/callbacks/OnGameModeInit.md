---
title: OnGameModeInit
description: Este callback es desencadenado cuando el gamemode inicia.
tags: ["gamemode"]
---

## Descripción

Este callback es desencadenado cuando el gamemode inicia.

## Devoluciones

Este callback no maneja returns.

Siempre se llama primero en el gamemode.

## Ejemplos

```pawn
public OnGameModeInit()
{
    print("Gamemode iniciado!");
    return 1;
}
```

## Conviene saber

:::tip

Esta función también puede ser usada en un filterscript para detectar si el gamemode cambia mediante comandos RCON como changemode o gmx, porque cambiando el gamemode no se recarga el filterscript.

:::

## Callbacks relacionados

Los siguientes callbacks pueden ser útiles, ya que están relacionados de alguna forma u otra con OnGameModeInit:

- [OnGameModeExit](OnGameModeExit): Este callback es llamado cuando un modo de juego finaliza.
- [OnFilterScriptInit](OnFilterScriptInit): Este callback es llamado cuando un filterscript es cargado.
- [OnFilterScriptExit](OnFilterScriptExit): Este callback es llamado cuando un filterscript finaliza.
