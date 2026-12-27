---
title: OnClientCheckResponse
sidebar_label: OnClientCheckResponse
description: Essa callback é executada quando a requisição enviada pela função SendClientCheck é completa.
tags: ["player", "anti-cheat"]
---

## Descrição

Essa callback é executada quando a requisição enviada pela função [SendClientCheck](../functions/SendClientCheck) é completa.

| Nome     | Descrição               |
| -------- | ----------------------- |
| playerid | ID do jogador checado.  |
| actionid | Tipo da checagem feita. |
| memaddr  | Endereço requisitado.   |
| retndata | Resultado da checagem.  |

## Retorno

Esta callback não lida com retornos.

Sempre a primeira a ser declarada em filterscripts.

## Exemplos

```pawn
public OnPlayerConnect(playerid)
{
    SendClientCheck(playerid, 0x48, 0, 0, 2);
    return 1;
}

public OnClientCheckResponse(playerid, actionid, memaddr, retndata)
{
    if (actionid == 0x48) // ou 72
    {
        print("AVISO: O jogador não parece estar usando um computador!");
        Kick(playerid);
    }
    return 1;
}
```

## Bom saber

:::warning

Esse callback é usado somente em filterscripts.

:::

## Funções Relacionadas

- [SendClientCheck](../functions/SendClientCheck): Realiza uma checagem de memória no cliente.

## Recursos relacionados

- [opcodes](../resources/opcodes)
