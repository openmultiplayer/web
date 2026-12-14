---
title: GetPlayerCheckpoint
sidebar_label: GetPlayerCheckpoint
description: "Obtenha a localização do checkpoint atual."
tags: ["player", "checkpoint"]
---


<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Obtenha a localização do checkpoint atual.

| Nome | Descrição |
| -------------- | ---------------------------------------------------------------------------------- |
| playerid | O ID do jogador do qual obter a posição do checkpoint.                            |
| &Float:centreX | Uma variável float na qual armazenar a coordenada centerX, passada por referência. |
| &Float:centreY | Uma variável float na qual armazenar a coordenada centerY, passada por referência. |
| &Float:centreZ | Uma variável float na qual armazenar a coordenada centerZ, passada por referência. |
| &Float:radius | Uma variável float na qual armazenar o raio, passada por referência.             |

## Retornos

Esta função não retorna nenhum valor específico.

## Exemplos

```pawn
SetPlayerCheckpoint(playerid, 408.9874, 2537.8059, 16.5455, 1.5);

new Float:centreX,
    Float:centreY,
    Float:centreZ,
    Float:radius;

GetPlayerCheckpoint(playerid, centreX, centreY, centreZ, radius);
```
## Funções Relacionadas

- [SetPlayerCheckpoint](SetPlayerCheckpoint): Crie um checkpoint para um jogador.
- [DisablePlayerCheckpoint](DisablePlayerCheckpoint): Desativa o checkpoint atual do jogador.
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
