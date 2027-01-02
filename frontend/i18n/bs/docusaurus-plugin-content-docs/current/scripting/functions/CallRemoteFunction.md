---
title: CallRemoteFunction
sidebar_label: CallRemoteFunction
description: Poziva javnu funkciju u bilo kojoj skripti koja se učita.
tags: ["core"]
---

## Deskripcija

Poziva javnu funkciju u bilo kojoj skripti koja se učita.

| Ime                | Deskripcija                                   |
| ------------------ | --------------------------------------------- |
| const function[]   | Ime javne funkcije                            |
| const format[]     | Oznaka / format svake varijable               |
| \ \{Float, \_}:... | 'Neodređeni' broj argumenata bilo koje oznake |

## Returns

Vrijednost koju je vratila **zadnja** javna funkcija.

## Primjeri

```pawn
forward CallMe(number, const string[]);
public CallMe(number, const string[])
{
    printf("CallMe called. Int: %i  String: %s.", number, string);
    return 1;
}

// Negdje... možda u drugom fajlu?
CallRemoteFunction("CallMe", "is", 69, "this is a string");
```

## Dobro je znati

:::warning

CallRemoteFunction ruši server ako prosljeđuje prazan string. (Ispravljeno u open.mp)

:::

## Srodne Funkcije

- [CallLocalFunction](CallLocalFunction): Poziva funkciju u skripti.
