---
title: GetServerTickRate
sidebar_label: GetServerTickRate
description: Dobiva brzinu označavanja (poput FPS-a) servera.
tags: ["server", "network monitoring"]
---

## Deskripcija

Dobiva brzinu označavanja (poput FPS-a) servera.

## Returns

Broj otkucaja servera u sekundi. Vraća **0** odmah nakon pokretanja servera.

## Primjeri

```pawn
printf("trenutna brzina označavanja servera je: %i", GetServerTickRate());
```

## Srodne Funkcije

- [GetNetworkStats](GetNetworkStats): Dobiva mrežne statistike servera i sprema ih u string.
