---
title: OnObjectMoved
sidebar_label: OnObjectMoved
description: Ta "callback" se pokliče, ko se objekt premakne po MoveObject (ko se neha premikati).
tags: ["object"]
---

## Opis

Ta "callback" se pokliče, ko se objekt premakne po MoveObject (ko se neha premikati).

| Ime      | Opis                             |
| -------- | -------------------------------- |
| objectid | ID predmet, ki je bil premaknjen |

## Returns

Ta "callback" se ne obdeluje (return).

V filtrih je vedno poklican prvi.

## Primeri

```pawn
public OnObjectMoved(objectid)
{
    printf("Predmet  %d je zaključil svoje gibanje.", objectid);
    return 1;
}
```

## Dobro je vedeti

:::note

SetObjectPos ne deluje, ko ga uporabljate v tem "callback". Če želite to popraviti, znova ustvarite predmet.

:::

## Povezane Funkcijo

- [MoveObject](../functions/MoveObject): Premakni predmet.
- [MovePlayerObject](../functions/MovePlayerObject): Premaknite predmet predvajalnika.
- [IsObjectMoving](../functions/IsObjectMoving): Prepričajte se, da se predmet premika.
- [StopObject](../functions/StopObject): Zaustavite premikanje predmeta.
- [OnPlayerObjectMoved](OnPlayerObjectMoved): Pokliče se, ko se predvajalnik neha premikati.
