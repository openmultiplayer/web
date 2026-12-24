---
title: AllowInteriorWeapons
sidebar_label: AllowInteriorWeapons
description: Define se o uso de armas no interior é permitido ou não.
tags: ["weapon", "interior"]
---

## Descrição

Define se o uso de armas no interior é permitido ou não.

| Name  | Descrição                                                                                                     |
| ----- | ------------------------------------------------------------------------------------------------------------- |
| allow | **1** para habilitar armas em interiores (habilitado por padrão), **0** para desabilitar armas em interiores. |

## Retorno

Esta função não retorna nenhum valor específico.

## Exemplos

```pawn
public OnGameModeInit()
{
    // Isto permitirá armas dentro de interiores.
    AllowInteriorWeapons(1);
    return 1;
}
```

## Bom saber

:::warning

Esta função não funciona na atual versão do SA:MP!

:::

## Funções Relacionadas

- [SetPlayerInterior](SetPlayerInterior): Define o interior de um jogador.
- [GetPlayerInterior](GetPlayerInterior): Obtém o atual interior de um jogador.

## Callbacks Relacionadas

- [OnPlayerInteriorChange](../callbacks/OnPlayerInteriorChange): É chamado quando um jogador muda de interior.
