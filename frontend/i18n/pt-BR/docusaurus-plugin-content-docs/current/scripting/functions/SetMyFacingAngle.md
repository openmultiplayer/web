---
title: SetMyFacingAngle
sidebar_label: SetMyFacingAngle
description: "Defina o ângulo de visão do NPC."
tags: ["npc", "angle"]
---


:::warning

Esta função está obsoleta. Consulte [NPC_SetFacingAngle](NPC_SetFacingAngle).

:::

## Descrição

Defina o ângulo de visão do NPC.

| Nome | Descrição |
| --------- | --------------------------- |
| Float:ang | O ângulo de visão do novo NPC. |

## Retornos

Esta função não retorna nenhum valor específico.

## Exemplos

```pawn
SetMyFacingAngle(0); //NPC voltado para o norte
```
```pawn
       north (0)
          |
(90) west- -east (270)
          |
       south (180)
```
## Funções Relacionadas

- [GetMyFacingAngle](GetMyFacingAngle): Obtenha o ângulo de visão do NPC.
