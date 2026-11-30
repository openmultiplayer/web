---
title: OnPlayerClickMap
sidebar_label: OnPlayerClickMap
description: OnPlayerClickMap se pokliče, ko si igralec postavi tarčo(target/waypoint) na zemljevidu menija za premor (desni klik).
tags: ["player"]
---

## Opis

OnPlayerClickMap se pokliče, ko si igralec postavi tarčo(target/waypoint) na zemljevidu menija za premor (desni klik).

| Ime      | Opis                                                                                        |
| -------- | ------------------------------------------------------------------------------------------- |
| playerid | ID igralec, ki je postavil tarčo(waypoint) na zemljevidu                                    |
| Float:fX | X plavajoče koordinate, kjer je igralec kliknil                                             |
| Float:fY | Y plavajoče koordinate, kjer je igralec kliknil                                             |
| Float:fZ | Z plavajoče koordinate, kjer je igralec kliknil (nepravilno / netočno - glej opombe spodaj) |

## Returns

**1** - Preprečil bo druge "filterskript" prejeli to "callback".

**0** - Pomeni, da bo ta "callback" se posreduje na naslednjo "filterskripte".

Vedno je bila povabljena prva v "filterscript".

## Primeri

```pawn
public OnPlayerClickMap(playerid, Float:fX, Float:fY, Float:fZ)
{
    SetPlayerPosFindZ(playerid, fX, fY, fZ);
    return 1;
}
```

## Dobro je vedeti

:::note

- Kakšno ime "callback" piše, da se pokliče le, če igralec klikne, da označi tarčo(waypoint) in ne, ko pritisne gumb.
- Return vrednost "Z" če bi bilo 0 (nepravilno) če je kraj, kjer je igralec kliknil, daleč stran od igralca; Uporaba [MapAndreas](https://github.com/philip1337/samp-plugin-mapandreas) ali [ColAndreas](https://github.com/Pottus/ColAndreas) "plugin" da bi bili bolj natančni "Z" koordinate.

:::

## Srodne Funkcije
