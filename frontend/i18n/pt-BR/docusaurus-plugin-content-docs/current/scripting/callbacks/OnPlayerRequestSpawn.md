---
title: OnPlayerRequestSpawn
sidebar_label: OnPlayerRequestSpawn
description: Chamada quando um jogador tenta spawnar através da seleção de classe pressionando SHIFT ou clicando no botão 'Spawn'.
tags: ["player", "class"]
---

## Descrição

Chamada quando um jogador tenta spawnar através da seleção de classe pressionando SHIFT ou clicando no botão 'Spawn'.

| Nome     | Descrição                              |
| -------- | -------------------------------------- |
| playerid | O ID do jogador que solicitou o spawn. |

## Retorno

Retornando **0** nesta callback irá impedir que o player spawne.

Sempre é chamada primeiro em Filterscripts.

## Exemplos

```pawn
public OnPlayerRequestSpawn(playerid)
{
    if (!IsPlayerAdmin(playerid))
    {
        SendClientMessage(playerid, -1, "Talvez você não spawne.");
        return 0;
    }
    return 1;
}
```

## Bom saber

<NoteNPCCallbacks />

:::tip

Para previnir jogadores de spawnar em determinadas classes, a última classe vista deve ser salva em uma variavel em [OnPlayerRequestClass](OnPlayerRequestClass).

:::

## Funções Relacionadas
