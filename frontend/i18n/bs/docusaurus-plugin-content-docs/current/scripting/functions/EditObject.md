---
title: EditObject
sidebar_label: EditObject
description: Omogućuje igraču da uređuje objekt (položaj i rotaciju) pomoću miša na GUI (grafičko korisničko sučelje / Graphical User Interface).
tags: ["player", "object"]
---

## Deskripcija

Omogućuje igraču da uređuje objekt (položaj i rotaciju) pomoću miša na GUI (grafičko korisničko sučelje / Graphical User Interface).

| Ime      | Deskripcija                                      |
| -------- | ------------------------------------------------ |
| playerid | ID igrača koji bi trebao uređivati objekt.       |
| objectid | ID objekta koji će biti uređen od strane igrača. |

## Returns

**1**: Funkcija uspješno izvršena. Uspjeh se izvještava i kada se navede nepostojeći objekt, ali ništa se neće dogoditi.

**0**: Funkcija neuspješno izvršena. Igrač nije konektovan.

## Primjeri

```pawn
new object;
public OnGameModeInit()
{
    object = CreateObject(1337, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
    return 1;
}

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/oedit", true))
    {
        EditObject(playerid, object);
        SendClientMessage(playerid, 0xFFFFFFFF, "SERVER: Sada možete uređivati objekte!");
        return 1;
    }
    return 0;
}
```

## Dobro je znati

:::tip

Kameru možete pomicati tijekom uređivanja pritiskom i držanjem **razmaknice** (ili **W** u vozilu) i pomicanjem miša.

:::

## Srodne Funkcije

- [CreateObject](CreateObject): Kreiraj objekat.
- [DestroyObject](DestroyObject): Uništi objekat.
- [MoveObject](MoveObject): Pomjeri objekat.
- [EditPlayerObject](EditPlayerObject): Uredi player objekat.
- [EditAttachedObject](EditAttachedObject): Uredi prikvačeni objekat.
- [SelectObject](SelectObject): odaberi objekat.
- [CancelEdit](CancelEdit): Prekini uređivanje objekta.
