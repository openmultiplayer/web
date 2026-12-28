---
title: max
sidebar_label: max
description: Funkcija korištena za usporedbu vrijednosti.
tags: ["core"]
---

## Deskripcija

Funkcija korištena za usporedbu vrijednosti.

| Ime | Deskripcija                |
| --- | -------------------------- |
| a   | Vrijednost a za uporediti. |
| b   | Vrijednost b za uporediti. |

## Returns

Vraća veću od vrijednosti `a` i `b`. Ako su jednake, vraća se `a`.

## Primjeri

```pawn
//S obzirom da je b veće rezultat će biti 10.

public OnGameModeInit()
{
    new
        a, b, rezultat;
    a = 5;
    b = 10;
    rezultat = max(a, b);
    printf("max(%d, %d) = %d", a, b, rezultat);
    return 0;
}
```

## Srodne Funkcije

- [min](min): Uporedite i dobiti minimalnu vrijednost.
- [max](max): Uporedite i dobiti maksimalnu vrijednost.
