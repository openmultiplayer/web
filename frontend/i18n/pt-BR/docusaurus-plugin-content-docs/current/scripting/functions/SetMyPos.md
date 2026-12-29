---
title: SetMyPos
sidebar_label: SetMyPos
description: "Definir posição do NPC"
tags: ["npc"]
---


<DeprecatedNPC replacement='NPC_SetPos'>

```pawn
// SA-MP (a_npc.inc)
SetMyPos(x, y, z);

// open.mp
NPC_SetPos(npcid, x, y, z);
```

</DeprecatedNPC>

## Descrição

Defina a posição do NPC.

| Nome | Descrição |
| ------- | ----------------------------------- |
| Float:x | A coordenada X na qual colocar NPC. |
| Float:y | A coordenada Y na qual colocar NPC. |
| Float:z | A coordenada Z na qual colocar NPC. |

## Retornos

Esta função não retorna nenhum valor específico.

## Exemplo

```pawn
SetMyPos(0.0, 0.0, 3.0);
```
## Funções Relacionadas

- [GetMyPos](GetMyPos): Obtenha a posição atual do NPC.
