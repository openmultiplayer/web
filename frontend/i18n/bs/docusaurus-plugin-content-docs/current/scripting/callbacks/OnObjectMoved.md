---
title: OnObjectMoved
sidebar_label: OnObjectMoved
description: Ovaj callback se poziva kada je objekt pomjeren nakon MoveObject (kada se prestane kretati).
tags: ["object"]
---

## Deskripcija

Ovaj callback se poziva kada je objekt pomjeren nakon [MoveObject](../functions/MoveObject) (kada se prestane kretati).

| Ime      | Deskripcija                 |
| -------- | --------------------------- |
| objectid | ID objekta koji je pomjeren |

## Returns

Ovaj callback ne obrađuje povratne vrijednosti (returnove).

Callback OnObjectMoved uvijek je prvo pozvan u filterskriptama!

## Primjeri

```pawn
public OnObjectMoved(objectid)
{
    printf("Objekat %d je završio svoje kretanje.", objectid);
    return 1;
}
```

## Dobro je znati

:::note

[SetObjectPos](../functions/SetObjectPos) ne radi kada ga koristite u ovom callback-u. Kako biste popravili to, ponovo kreirajte objekat.

:::

## Srodne Funkcije

- [MoveObject](../functions/MoveObject): Pomjeri objekar.
- [MovePlayerObject](../functions/MovePlayerObject): Pomjeri player objekat.
- [IsObjectMoving](../functions/IsObjectMoving): Provjerite da li se objekat kreće.
- [StopObject](../functions/StopObject): Zaustavite objekat od kretanja.
- [OnPlayerObjectMoved](OnPlayerObjectMoved): Pozvan kada player-objekat prestane da se kreće.
