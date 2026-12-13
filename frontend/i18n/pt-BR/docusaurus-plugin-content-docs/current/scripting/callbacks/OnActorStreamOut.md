---
title: OnActorStreamOut
sidebar_label: OnActorStreamOut
description: Esta callback é chamada quando um ator é descarregado (torna-se invisível) para um jogador.
tags: ["actor"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## Descrição

Esta callback é chamada quando um ator é descarregado (torna-se invisível) para um jogador.

| Name        | Description                                    |
| ----------- | ---------------------------------------------- |
| actorid     | O ID do ator que foi descarregado pelo jogador |
| forplayerid | O ID do jogador que descarregou o ator.        |

## Retorno

Esta callback não lida com retornos.

Sempre é chamada primeiro em filterscripts.

## Exemplos

```pawn
public OnActorStreamOut(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Ator %d descarregou para você.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bom saber

<NoteNPCCallbacks />

## Funções Relacionadas
