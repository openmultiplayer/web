---
title: floattan
sidebar_label: floattan
description: Uzmi tangentu iz zadanog ugla.
tags: ["math", "floating-point"]
---

## Deskripcija

Uzmi [tangentu](https://en.wikipedia.org/wiki/Trigonometric_functions) iz zadanog ugla. Ulazni ugao može biti u radijanima, stupnjevima ili stupnjevima.

| Ime            | Deskripcija                                                                           |
| -------------- | ------------------------------------------------------------------------------------- |
| Float:value    | Kut iz kojeg se dobija tangenta.                                                      |
| anglemode:mode | [Način kuta](../resources/anglemodes) koji se koristi, ovisno o unesenoj vrijednosti. |

## Returns

Tangenta iz unesene vrijednosti.

## Primjeri

```pawn
public OnGameModeInit()
{
    printf("Tangent iz 30° je %f", floattan(30.0, degrees));
    // Output: 1
    return 1;
}
```

## Dobro je znati

:::warning

- GTA / SA-MP u većini slučajeva koristi **stupnjeve** za uglove, na primjer GetPlayerFacingAngle. Stoga ćete najvjerojatnije htjeti koristiti način rada pod uglom '**degrees**', a _ne_ radijane.
- Takođe imajte na umu da su uglovi u GTA suprotno kazaljkama na satu; 270° je istočno, a 90° zapadno. Jug je i dalje 180°, a sjever još uvijek 0° / 360°.

:::

## Srodne Funkcije

- [floatsin](floatsin): Uzmite sinus iz određenog ugla.
- [floatcos](floatcos): Dobijte kosinus iz određenog ugla.

## Srodne Resources

- [Ugaoni Modovi](../resources/anglemodes): SI jedinične konstante za mjerenje uglova.
