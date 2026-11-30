---
title: SetNameTagDrawDistance
sidebar_label: SetNameTagDrawDistance
description: Postavi maksimalnu distancu sa koje se prikazuju imena igrača.
tags: ["player", "nametag"]
---

## Deskripcija

Postavi maksimalnu distancu sa koje se prikazuju imena igrača.

| Ime            | Deskripcija            |
| -------------- | ---------------------- |
| Float:distance | Distanca za postaviti. |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
SetNameTagDrawDistance(20.0);
```

## Dobro je znati

:::note

Zadana distanca je 70 SA jedinica.

:::

## Srodne Funkcije

- [LimitGlobalChatRadius](LimitGlobalChatRadius): Ograničite udaljenost između igrača potrebnih da biste vidjeli njihov chat.
- [ShowNameTags](ShowNameTags): Postavi nametagove uključeno ili isključeno.
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): Prikaži ili sakrij nametag za određenog igrača.
