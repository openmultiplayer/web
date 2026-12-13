---
title: OnGameModeExit
sidebar_label: OnGameModeExit
description: Esta callback é chamada quando uma gamemode finaliza, também através do 'gmx', do servidor ser desligado ou GameModeExit.
tags: ["gamemode"]
---

## Descrição

Esta callback é chamada quando uma gamemode finaliza, também através do 'gmx', do servidor ser desligado ou [GameModeExit](../functions/GameModeExit).

## Retornos

Esta callback não lida com retornos.

Sempre é chamada primeiro na gamemode.

## Exemplos

```pawn
public OnGameModeExit()
{
    print("Gamemode Finalizada.");
    return 1;
}
```

## Bom saber

:::tip

- Esta função também pode ser usada em um filterscript para detectar se a gamemode mudou através de [comandos do RCON](../../server/ControllingServer#comandos-do-rcon) como o "changemode" ou "gmx", pois mudar o gamemode não recarrega um filterscript.
- Quando usar OnGameModeExit em conjunto com o comando "rcon gmx" do console, mantenha em mente que há um potencial problema que pode acarretar em bugs para os clientes, um exemplo disso é as excessivas chamadas de [RemoveBuildingForPlayer](../functions/RemoveBuildingForPlayer) durante o [OnGameModeInit](OnGameModeInit) que poderia resultar no crash do cliente.
- Esta callback não será chamada se o servidor crashar ou o processor ser finalizado por outros meios, como usando o comandos do Linux.

:::

## Callbacks Relacionadas

As seguintes Callbacks também podem ser úteis, pois estão relacionadas a esta Callback.

- [OnGameModeInit](OnGameModeInit): Chamada na inicialização do gamemode.
- [OnFilterScriptInit](OnFilterScriptInit): Chamado quando um filterscript é carregado.
- [OnFilterScriptExit](OnFilterScriptExit): Chamado quando um filterscript é descarregado.

## Funções Relacionadas

As seguintes funções podem ser úteis, pois estão relacionadas a esta callback.

- [GameModeExit](../functions/GameModeExit): Sair da atual gamemode.
