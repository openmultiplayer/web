---
title: OnActorStreamIn
sidebar_label: OnActorStreamIn
description: Esta callback é chamada quando um ator é carregado (torna-se visível) para um jogador.
tags: ["actor"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## Descrição

Esta callback é chamada quando um ator é carregado (torna-se visível) para um jogador.

| Nome        | Descrição                                   |
| ----------- | ------------------------------------------- |
| actorid     | O ID do ator que foi carregado pelo jogador |
| forplayerid | O ID do jogador que carregou o ator.        |

## Retorno

Esta callback não lida com retornos.

Sempre é chamada primeiro em filterscripts.

## Exemplos

```pawn
public OnActorStreamIn(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Ator %d carrgou para você.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bom saber

<NoteNPCCallbacks />

## Funções Relacionadas
