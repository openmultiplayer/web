---
title: SetMyFacingAngle
sidebar_label: SetMyFacingAngle
description: "Defina o ângulo de visão do NPC."
tags: ["npc", "angle"]
---


<DeprecatedNPC replacement='NPC_SetFacingAngle'>

```pawn
// SA-MP (a_npc.inc)
SetMyFacingAngle(angle);

// open.mp
NPC_SetFacingAngle(npcid, angle);
```

</DeprecatedNPC>

## Descrição

Defina o ângulo de visão do NPC.

| Nome | Descrição |
| --------- | --------------------------- |
| Float:ang | O ângulo de visão do novo NPC. |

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
