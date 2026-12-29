---
title: GetMyFacingAngle
sidebar_label: GetMyFacingAngle
description: Dobij trenutni ugao posmatranja NPC-a.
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

## Deskripcija

Dobij trenutni ugao posmatranja NPC-a.

| Ime          | Deskripcija                                      |
| ------------ | ------------------------------------------------ |
| &Float:Angle | Float za spremanje ugla, proslijeđen referencom. |

## Returns

Ugao posmatranja je pohranjen u navedenoj varijabli.

## Primjeri

```pawn
new Float:Angle;
GetMyFacingAngle(Angle);
printf("Trenutno posmatram %f!", Angle);
```

## Srodne Funkcije

- [SetMyFacingAngle](SetMyFacingAngle): Postavi ugao posmatranja NPC-u.
