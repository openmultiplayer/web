---
title: IsObjectMoving
sidebar_label: IsObjectMoving
description: Provjerava da li se zadati objectid kreće.
tags: ["object"]
---

## Deskripcija

Provjerava da li se zadati objectid kreće.

| Ime      | Deskripcija                                      |
| -------- | ------------------------------------------------ |
| objectid | Objectid kojeg želite provjeriti da li se kreće. |

## Returns

**1** ako se objekat kreće, **0** ako ne.

## Primjeri

```pawn
if (IsObjectMoving(objectid))
{
    StopObject(objectid);
}
```

## Srodne Funkcije

- [MoveObject](MoveObject): Pomjeri objekat.
- [StopObject](StopObject): Zaustavi objekat od kretanja.
- [OnObjectMoved](../callbacks/OnObjectMoved): Pozvano kada se objekat prestane kretati.
