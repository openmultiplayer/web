---
title: GetMyPos
sidebar_label: GetMyPos
description: "Obtenha a posição do NPC"
tags: ["npc"]
---


<DeprecatedNPC replacement='NPC_GetPos'>

```pawn
// SA-MP (a_npc.inc)
GetMyPos(x, y, z);

// open.mp
NPC_GetPos(npcid, x, y, z);
```

</DeprecatedNPC>

## Descrição

Obtenha a posição do NPC.

| Nome | Descrição |
| -------- | ------------------------------------------------------ |
| &Float:x | Um float para salvar a coordenada X, passada por referência. |
| &Float:y | Um float para salvar a coordenada Y, passada por referência. |
| &Float:z | Um float para salvar a coordenada Z, passada por referência. |

## Retornos

Esta função não retorna nenhum valor específico.

## Exemplo

```pawn
new Float:x, Float:y, Float:z;
GetMyPos(x, y, z);
printf("I am currently at %f, %f, %f!", x, y, z);
```
## Funções Relacionadas

- [SetMyPos](SetMyPos): Defina a posição atual do NPC.
