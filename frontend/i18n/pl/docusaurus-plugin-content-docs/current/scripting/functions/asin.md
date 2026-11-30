---
title: asin
sidebar_label: asin
description: Podaje odwróconą wartość arcus sinusa w radianach.
tags: ["math"]
---

## Opis

Podaje odwróconą wartość arcus sinusa w radianach.

| Nazwa       | Opis        |
| ----------- | ----------- |
| Float:value | Arcus sinus |

## Zwracane wartości

Wartość, której arcus sinus został obliczony, w przedziale [-1,+1]. Jeżeli argument jest spoza tego przedziału, występuje błąd.

## Przykłady

```pawn
//Arcus sinus dla 0.500000 wynosi 30.000000 stopni.

public OnGameModeInit()
{
    new Float:param, Float:result;
    param = 0.5;
    result = asin(param);
    printf("Arcus sinus dla %f wynosi %f stopni.", param, result);
    return 1;
}
```

## Related Functions

- [floatsin](floatsin): Podaje sinus dla określonego kąta.
- [floatcos](floatcos): Podaje cosinus dla określonego kąta.
- [floattan](floattan): Podaje tangens dla określonego kąta.
