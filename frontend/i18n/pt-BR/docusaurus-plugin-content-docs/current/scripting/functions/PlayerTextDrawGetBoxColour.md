---
title: PlayerTextDrawGetBoxColour
sidebar_label: PlayerTextDrawGetBoxColour
description: "Obtém a cor da caixa de um player-textdraw"
tags: ["player", "textdraw", "playertextdraw"]
---


<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Obtém a cor da caixa de um player-textdraw

| Nome              | Descrição                                             |
| ----------------- | ----------------------------------------------------- |
| playerid          | O ID do jogador                                       |
| PlayerText:textid | O ID do textdraw do jogador para obter a cor da caixa |

## Retornos

Retorna a cor da caixa do player-textdraw.

## Exemplos

```pawn
new PlayerText:pTextdraw[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    pTextdraw[playerid] = CreatePlayerTextDraw(playerid, 320.0, 240.0, "Welcome to my OPEN.MP server");
    PlayerTextDrawUseBox(playerid, pTextdraw[playerid], true);
    PlayerTextDrawBoxColour(playerid, pTextdraw[playerid], 0xFFFF80FF);
    PlayerTextDrawShow(playerid, pTextdraw[playerid]);

    new boxColour = PlayerTextDrawGetBoxColour(playerid, pTextdraw[playerid]);
    // cor da caixa = 0xFFFF80FF
    return 1;
}
```
## Funções Relacionadas

- [CreatePlayerTextDraw](CreatePlayerTextDraw): Crie um player-textdraw.
- [PlayerTextDrawDestroy](PlayerTextDrawDestroy): Destrua um player-textdraw.
- [PlayerTextDrawBoxColour](PlayerTextDrawBoxColour): Defina a cor da caixa do player-textdraw.
- [PlayerTextDrawColour](PlayerTextDrawColour): Defina a cor do texto em um player-textdraw.
- [PlayerTextDrawBackgroundColour](PlayerTextDrawBackgroundColour): Defina a cor de fundo de um player-textdraw.
- [PlayerTextDrawAlignment](PlayerTextDrawAlignment): Define o alinhamento de um player-textdraw.
- [PlayerTextDrawFont](PlayerTextDrawFont): Defina a fonte de um player-textdraw.
- [PlayerTextDrawLetterSize](PlayerTextDrawLetterSize): Defina o tamanho da letra do texto em um player-textdraw.
- [PlayerTextDrawTextSize](PlayerTextDrawTextSize): Defina o tamanho de uma caixa de player-textdraw (ou área clicável para PlayerTextDrawSetSelectable).
- [PlayerTextDrawSetOutline](PlayerTextDrawSetOutline): Alterna o contorno em um player-textdraw.
- [PlayerTextDrawSetShadow](PlayerTextDrawSetShadow): Defina a sombra em um player-textdraw.
- [PlayerTextDrawSetProportional](PlayerTextDrawSetProportional): Define se o espaçamento do texto de um player-textdraw é proporcional.
- [PlayerTextDrawUseBox](PlayerTextDrawUseBox): Ative a caixa em um player-textdraw.
- [PlayerTextDrawSetString](PlayerTextDrawSetString): Define o texto de um player-textdraw.
- [PlayerTextDrawShow](PlayerTextDrawShow): Mostra um player-textdraw.
- [PlayerTextDrawHide](PlayerTextDrawHide): Ocultar um player-textdraw.
