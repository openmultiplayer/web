---
title: SetPlayerCheckpoint
sidebar_label: SetPlayerCheckpoint
description: "Define um checkpoint (cilindro vermelho) para um jogador."
tags: ["player", "checkpoint"]
---


## Descrição

Define um checkpoint (cilindro vermelho) para um jogador. Também mostra uma mancha vermelha no radar. Quando os jogadores entram em um checkpoint, [OnPlayerEnterCheckpoint](../callbacks/OnPlayerEnterCheckpoint) é chamado e ações podem ser executadas.

| Nome | Descrição |
| ------------- | -------------------------------------------------- |
| playerid | O ID do jogador para quem definir um checkpoint. |
| Float:centreX | A coordenada X para definir o checkpoint.         |
| Float:centreY | A coordenada Y para definir o checkpoint.         |
| Float:centreZ | A coordenada Z para definir o checkpoint.         |
| Float:radius | O tamanho do checkpoint.                        |

## Retornos

**true** – A função foi executada com sucesso.

**false** - Falha na execução da função. Isso significa que o jogador especificado não existe.

## Exemplos

```pawn
// Neste exemplo, o checkpoint do jogador será definido quando ele aparecer.
// Ao entrar no posto de controle eles receberão $1000 e o posto de controle será desabilitado.

new bool:gOnCheck[MAX_PLAYERS];

public OnPlayerSpawn(playerid)
{
    SetPlayerCheckpoint(playerid, 1982.6150, -220.6680, -0.2432, 3.0);
    gOnCheck[playerid] = true;
    return 1;
}

public OnPlayerEnterCheckpoint(playerid)
{
    if (gOnCheck[playerid]) // se é verdade
    {
        GivePlayerMoney(playerid, 1000);
        DisablePlayerCheckpoint(playerid);
        gOnCheck[playerid] = false;
    }
    return 1;
}
```
## Bom saber

:::warning

Os checkpoints são assíncronos, o que significa que apenas um pode ser mostrado por vez. Para 'transmitir' checkpoints (mostrá-los apenas quando os jogadores estiverem próximos o suficiente), use um streamer de checkpoint.

:::

## Funções Relacionadas

- [DisablePlayerCheckpoint](DisablePlayerCheckpoint): Desativa o checkpoint atual do jogador.
- [GetPlayerCheckpoint](GetPlayerCheckpoint): Obtenha a localização do checkpoint atual.
- [IsPlayerInCheckpoint](IsPlayerInCheckpoint): Verifica se um jogador está em um checkpoint.
- [IsPlayerCheckpointActive](IsPlayerCheckpointActive): Verifique se o jogador tem um checkpoint visível no momento.
- [SetPlayerRaceCheckpoint](SetPlayerRaceCheckpoint): Crie um checkpoint de corrida para um jogador.
- [DisablePlayerRaceCheckpoint](DisablePlayerRaceCheckpoint): Desativa o checkpoint de corrida atual do jogador.
- [IsPlayerInRaceCheckpoint](IsPlayerInRaceCheckpoint): Verifica se um jogador está em um checkpoint de corrida.

## Callbacks Relacionadas

- [OnPlayerEnterCheckpoint](../callbacks/OnPlayerEnterCheckpoint): Chamado quando um jogador entra em um checkpoint.
- [OnPlayerLeaveCheckpoint](../callbacks/OnPlayerLeaveCheckpoint): Chamado quando um jogador sai de um checkpoint.
- [OnPlayerEnterRaceCheckpoint](../callbacks/OnPlayerEnterRaceCheckpoint): Chamado quando um jogador entra em um checkpoint de corrida.
- [OnPlayerLeaveRaceCheckpoint](../callbacks/OnPlayerLeaveRaceCheckpoint): Chamado quando um jogador sai de um checkpoint de corrida.
