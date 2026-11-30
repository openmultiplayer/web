---
title: GetGravity
sidebar_label: GetGravity
description: Dobij trenutno postavljenu gravitaciju servera.
tags: ["world", "gravity"]
---

## Deskripcija

Dobij trenutno postavljenu [gravitaciju](SetGravity) servera.

## Primjeri

```pawn
#if !defined GetGravity
    native Float:GetGravity();
#endif

printf("Treutna gravitacija servera: %f", GetGravity());
```

## Dobro je znati

:::warning

Ova funkcija nije definisana po zadanim postavkama. Dodajte 'native Float:GetGravity();' ispod includea a_samp.inc kako bi je mogli koristiti.

:::

## Srodne Funkcije

- [SetGravity](SetGravity): Postavite globalnu gravitaciju servera.
