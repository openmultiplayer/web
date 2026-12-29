---
title: GetMyFacingAngle
sidebar_label: GetMyFacingAngle
description: "Obtenha o ângulo atual do NPC."
tags: ["npc", "angle"]
---


<DeprecatedNPC replacement='NPC_GetFacingAngle'>

```pawn
// SA-MP (a_npc.inc)
GetMyFacingAngle(angle);

// open.mp
NPC_GetFacingAngle(npcid, angle);
```

</DeprecatedNPC>

## Descrição

Obtenha o ângulo atual do NPC.

| Nome | Descrição |
| ------------ | -------------------------------------------------- |
| &Float:Angle | Um float para salvar o ângulo, passado por referência. |

## Retornos

O ângulo de face é armazenado na variável especificada.

## Exemplos

```pawn
new Float:Angle;
GetMyFacingAngle(Angle);
printf("I am currently facing %f!", Angle);
```
## Funções Relacionadas

- [SetMyFacingAngle](SetMyFacingAngle): Defina o ângulo de orientação do NPC.
