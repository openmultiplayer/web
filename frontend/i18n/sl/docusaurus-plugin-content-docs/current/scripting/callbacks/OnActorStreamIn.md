---
title: OnActorStreamIn
sidebar_label: OnActorStreamIn
description: Ta "callback" se pokliče, ko se "actor" pojavi v igralčevi "client".
tags: ["actor"]
---

:::warning

Ta funkcijo je bila dodana v SA-MP 0.3.7 in ne deluje v nižjih različicah!

:::

## Opis

Ta "callback" se pokliče, ko se "actor" pojavi v igralčevi "client".

| Ime         | Opis                                           |
| ----------- | ---------------------------------------------- |
| actorid     | ID "actor" ki se prikaže v igralčevi "client". |
| forplayerid | ID igralec, v katerem se "actor" pojavi.       |

## Returns

Ta "callback" se ne obdeluje (return).

Vedno je bila povabljena prva v "filterscript".

## Primeri

```pawn
public OnActorStreamIn(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Actor %d pojavil v vaši client.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Dobro je vedeti

:::note

Ta "callback" bo poklical tudi NPC.

:::

## Povezane Funkcijo
