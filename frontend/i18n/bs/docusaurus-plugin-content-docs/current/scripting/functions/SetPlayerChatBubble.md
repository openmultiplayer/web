---
title: SetPlayerChatBubble
sidebar_label: SetPlayerChatBubble
description: Kreira chat balončić iznad igračevog nametag-a.
tags: ["player"]
---

## Deskripcija

Kreira chat balončić iznad igračevog nametag-a.

| Ime                | Deskripcija                                                |
| ------------------ | ---------------------------------------------------------- |
| playerid           | Igrač koji će imati chat balončić.                         |
| text[]             | Tekst za prikazati.                                        |
| color              | Boja teksta.                                               |
| Float:drawdistance | Distanca sa koje će igrači moći vidjeti chat balončić.     |
| expiretime         | Vrijeme u milisekundama za koje će balončić biti prikazan. |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
public OnPlayerText(playerid, text[])
{
    SetPlayerChatBubble(playerid, text, 0xFF0000FF, 100.0, 10000);
    return 1;
}
```

## Dobro je znati

:::note

Ne možete vidjeti svoje lične chat balončiće. Isto se dešava i sa prikavčenim [3D text labelom](Attach3DTextLabelToPlayer).

:::

:::tip

- Ugradnju boja možete koristiti za više boja u poruci.
- Korištenje '-1' kao boje učinit će tekst bijelim (iz jednostavnog razloga što je -1, kada je predstavljen u heksadecimalnom zapisu, 0xFFFFFFFF).

:::

## Srodne Funkcije
