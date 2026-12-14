---
title: SetPlayer3DTextLabelDrawDistance
sidebar_label: SetPlayer3DTextLabelDrawDistance
description: "Define a distância de desenho do rótulo de texto 3D do jogador."
tags: ["player", "3dtextlabel"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Define a distância de desenho do rótulo de texto 3D do jogador.

| Nome                | Descrição                                                                  |
| ------------------- | -------------------------------------------------------------------------- |
| playerid            | O ID do jogador.                                                           |
| PlayerText3D:textid | O ID do rótulo de texto 3D do jogador para definir a distância de desenho. |
| Float:drawDistance  | A distância de onde você consegue ver o rótulo de texto 3D.                |

## Retornos

**true** - A função foi executada com sucesso.

**false** - Falha na execução da função. O jogador ou o rótulo de texto 3D não existe.

## Exemplos

```pawn
new PlayerText3D:playerTextId;
new Float:x, Float:y, Float:z;

GetPlayerPos(playerid, x, y, z);
playerTextId = CreatePlayer3DTextLabel(playerid, "Hello\nI'm at your position", 0x008080FF, x, y, z, 40.0);

SetPlayer3DTextLabelDrawDistance(playerid, playerTextId, 20.0);
// A distância de desenho mudou de 40.0 para 20.0
```

## Funções Relacionadas

- [GetPlayer3DTextLabelDrawDistance](GetPlayer3DTextLabelDrawDistance): Obtém a distância de desenho do rótulo de texto 3D do jogador.
- [Set3DTextLabelDrawDistance](Set3DTextLabelDrawDistance): Define a distância de desenho do rótulo de texto 3D.
