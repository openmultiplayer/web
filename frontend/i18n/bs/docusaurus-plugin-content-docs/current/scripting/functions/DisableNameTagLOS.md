---
title: DisableNameTagLOS
sidebar_label: DisableNameTagLOS
description: Onemogućava provjeru linije naziva vidljivosti kako bi igrači mogli vidjeti oznake imena kroz objekte.
tags: ["player", "nametag"]
---

## Deskripcija

DOnemogućava provjeru linije naziva vidljivosti kako bi igrači mogli vidjeti oznake imena kroz objekte.

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
public OnGameModeInit()
{
    DisableNameTagLOS();
    return 1;
}
```

## Dobro je znati

:::warning

Ovo se ne može poništiti sve dok se server ne restartuje.

:::

## Srodne Funkcije

- [ShowNameTags](ShowNameTags): Postavi nametagove uključeno ili isključeno.
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): Prikaži ili sakrij nametag za određenog igrača.
