---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Esta callback é acionada quando uma gamemode inicia.
tags: ["gamemode"]
---

## Descrição

Esta callback é acionada quando uma gamemode inicia.

## Retornos

Esta callback não lida com retornos.

Sempre é chamada primeiro na gamemode.

## Exemplos

```pawn
public OnGameModeInit()
{
    print("A Gamemode Iniciou!");
    return 1;
}
```

## Bom saber

:::tip

Esta função também pode ser usada em um filterscript para detectar se a gamemode mudou através de [comandos do RCON](../../server/ControllingServer#comandos-do-rcon) como o "changemode" ou "gmx", pois mudar o gamemode não recarrega um filterscript.

:::

## Funções Relacionadas

As seguintes Callbacks também podem ser úteis, pois estão relacionadas a esta Callback.

- [OnGameModeExit](OnGameModeExit): Chamado quando um gamemode é encerrado.
- [OnFilterScriptInit](OnFilterScriptInit): Chamado quando um filterscript é carregado.
- [OnFilterScriptExit](OnFilterScriptExit): Chamado quando um filterscript é descarregado.
