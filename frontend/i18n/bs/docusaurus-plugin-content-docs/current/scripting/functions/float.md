---
title: float
sidebar_label: float
description: Konvertuje cijeli broj u float.
tags: ["floating-point"]
---

## Deskripcija

Konvertuje cijeli broj u float.

| Ime   | Deskripcija                                   |
| ----- | --------------------------------------------- |
| value | Cjelobrojna vrijednost za pretvaranje u float |

## Returns

Dati cijeli broj u floatu.

## Primjeri

```pawn
new Float:FloatValue;
new Value = 52;
FloatValue = float(Value);   // Pretvara vrijednost (52) u float i pohranjuje je u 'FloatValue' (52.0)
```

## Srodne Funkcije

- [floatround](floatround): Pretvori float u cijeli broj (zaokruživanje).
- [floatstr](floatstr): Konvertuj string u float.
