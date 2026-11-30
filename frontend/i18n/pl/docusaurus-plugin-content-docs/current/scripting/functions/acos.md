---
title: acos
sidebar_label: acos
description: Podaje odwróconą wartość arcus cosinusa w radianach.
tags: ["math"]
---

## Opis

Podaje odwróconą wartość arcus cosinusa w radianach.

| Nazwa       | Opis          |
| ----------- | ------------- |
| Float:value | Arcus cosinus |

## Zwracane wartości

Główny arcus cosinus z x w przedziale [0, π] radianów. Jeden radian jest równy 180/π stopni.

## Przykłady

```pawn
//Arcus cosinus dla 0.500000 wynosi 60.000000 stopni.

public OnGameModeInit()
{
    new Float:param, Float:result;
    param = 0.5;
    result = acos(param);
    printf("Arcus cosinus dla %f wynosi %f stopni.", param, result);
    return 1;
}
```

## Powiązane funkcje

- [floatsin](floatsin): Podaje sinus dla określonego kąta.
- [floatcos](floatcos): Podaje cosinus dla określonego kąta.
- [floattan](floattan): Podaje tangens dla określonego kąta.
