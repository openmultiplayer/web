---
title: floatsin
sidebar_label: floatsin
description: Uzmi sinus iz zadanog ugla.
tags: ["math", "floating-point"]
---

## Deskripcija

Uzmi [sinus](https://en.wikipedia.org/wiki/Sine_and_cosine) iz zadanog ugla. Ulazni ugao može biti u radijanima, stupnjevima ili stupnjevima.

| Ime            | Deskripcija                                                                           |
| -------------- | ------------------------------------------------------------------------------------- |
| Float:value    | Ugao iz kojeg se dobija sinus.                                                        |
| anglemode:mode | [Način kuta](../resources/anglemodes) koji se koristi, ovisno o unesenoj vrijednosti. |

## Returns

Sinus unesene vrijednosti.

## Primjeri

```pawn
GetPosInFrontOfPlayer(playerid, Float:distance, &Float:x, &Float:y, &Float:z)
{
    if (GetPlayerPos(playerid, x, y, z)) // ova funkcija vraća 0 ako Igrač nije konektiran.
    {
        new Float:z_angle;
        GetPlayerFacingAngle(playerid, z_angle);

        x += distance * floatsin(-z_angle, degrees); // uglovi u GTA idu suprotno od kazaljke na satu, tako da moramo preokrenuti dohvaćeni ugao
        y += distance * floatcos(-z_angle, degrees);

        return 1; // vratite 1 na uspjeh, stvarne koordinate vraćaju se referencom
    }
    return 0; // vratite 0 ako igrač nije povezan
}
```

## Dobro je znati

:::warning

- GTA / SA-MP u većini slučajeva koristi **stupnjeve** za uglove, na primjer GetPlayerFacingAngle. Stoga ćete najvjerojatnije htjeti koristiti način rada pod uglom '**degrees**', a _ne_ radijane.
- Takođe imajte na umu da su uglovi u GTA suprotno kazaljkama na satu; 270° je istočno, a 90° zapadno. Jug je i dalje 180°, a sjever još uvijek 0° / 360°.

:::

## Srodne Funkcije

- [floattan](floattan): Dobijte tangentu iz određenog ugla.
- [floatcos](floatcos): Dobijte kosinus iz određenog ugla.

## Srodne Resources

- [Ugaoni Modovi](../resources/anglemodes): SI jedinične konstante za mjerenje uglova.
