---
title: GetWeather
sidebar_label: GetWeather
description: Obtém o clima atual do mundo.
tags: ["world", "weather"]
---

<VersionWarn version='omp v1.1.0.2612' />

## Descrição

Obtém o clima atual do mundo.

## Exemplos

```pawn
SetWeather(19);

printf("Clima atual do mundo: %d", GetWeather());
// A saída será 'Clima atual do mundo: 19'
```

## Funções Relacionadas

- [SetWeather](SetWeather): Define o clima do mundo para todos os jogadores.
- [GetPlayerWeather](GetPlayerWeather): Obtém o clima de um jogador.
- [SetPlayerWeather](SetPlayerWeather): Define o clima de um jogador.

## Recursos Relacionados

- [Weather IDs](../resources/weatherid)
