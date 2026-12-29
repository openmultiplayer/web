---
title: GetObjectModel
sidebar_label: GetObjectModel
description: Dobij ID modela određenog objekta (CreateObject).
tags: ["object"]
---

<VersionWarn version='SA-MP 0.3.7' />

## Deskripcija

Dobij [ID modela](https://models.open.mp/?cat=objects) određenog objekta ([CreateObject](CreateObject)).

| Ime      | Deskripcija                    |
| -------- | ------------------------------ |
| objectid | ID objekta za dobivanje modela |

## Returns

Model ID određenog objekta. **-1** ako objekt ne postoji.

## Primjeri

```pawn
new objectid = CreateObject(1234, 0, 0, 0, 0, 0, 0);
new modelid = GetObjectModel(objectid);
```

## Srodne Funkcije

- [GetPlayerObjectModel](GetPlayerObjectModel): Dobij ID modela odeđenog player-objekta.
