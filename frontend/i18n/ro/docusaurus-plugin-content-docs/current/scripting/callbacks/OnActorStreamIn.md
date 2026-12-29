---
title: OnActorStreamIn
sidebar_label: OnActorStreamIn
description: Acest callback este apelat atunci când un actor este transmis în flux (streamed in) de către clientul unui jucător.
tags: ["actor"]
---

:::warning

Această funcție a fost adăugată în SA-MP 0.3.7 și nu va funcționa în versiunile anterioare!

:::

## Descriere

Acest callback este apelat atunci când un actor este transmis în flux (streamed in) de către clientul unui jucător.

| Nume        | Descriere                                                    |
| ----------- | ------------------------------------------------------------ |
| actorid     | ID-ul actorului care a fost transmis în flux pentru jucător. |
| forplayerid | ID-ul jucătorului în care s-a transmis actorul.              |

## Returnări

Acest callback nu se ocupă de returnări.

Mereu este apelat primul în filterscript-uri.

## Exemple

```pawn
public OnActorStreamIn(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Actorul %d este acum transmis în flux pentru dvs.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Bine de știut

:::note

Acest apel invers poate fi apelat și de NPC.

:::

## Funcții asociate
