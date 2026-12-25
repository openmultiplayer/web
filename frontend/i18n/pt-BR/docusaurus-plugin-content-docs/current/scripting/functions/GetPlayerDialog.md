---
title: GetPlayerDialog
sidebar_label: GetPlayerDialog
description: "Obtenha o ID da caixa de diálogo atualmente exibida ao jogador."
tags: ["player", "dialog"]
---


:::warning

Esta função está obsoleta. Utilize [GetPlayerDialogID](GetPlayerDialogID).

:::

## Descrição

Obtenha o ID da caixa de diálogo atualmente exibida ao jogador.

| Nome     | Descrição        |
| -------- | ---------------- |
| playerid | O ID do jogador. |

## Valores de retorno

Retorna o ID da caixa de diálogo.

Ou **INVALID_DIALOG_ID** se o jogador não estiver conectado ou não tiver nenhuma caixa de diálogo aberta.

## Exemplos

```pawn
new dialogID = GetPlayerDialog(playerid);
if (dialogID != INVALID_DIALOG_ID)
{
    // O jogador tem uma caixa de diálogo aberta
}
```
## Funções Relacionadas

- [GetPlayerDialogData](GetPlayerDialogData): Obtenha os dados da caixa de diálogo atualmente exibida ao jogador.
- [ShowPlayerDialog](ShowPlayerDialog): Mostra ao jogador uma caixa de diálogo síncrona (apenas uma por vez).

## Callbacks Relacionadas

- [OnDialogResponse](../callbacks/OnDialogResponse): Chamado quando um jogador responde a um diálogo.
