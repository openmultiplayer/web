---
title: GetGravity
sidebar_label: GetGravity
description: Obtém a gravidade atualmente definida.
tags: ["world", "gravity"]
---

## Descrição

Obtém a [gravidade](SetGravity) atualmente definida.

## Exemplos

```pawn
#if !defined GetGravity
    native Float:GetGravity();
#endif

printf("Gravidade atual: %f", GetGravity());
```

## Bom saber

:::warning

Esta função não está definida por padrão. Adicione 'native Float:GetGravity();' na inclusão a_samp.inc para usá-la.

:::

## Funções Relacionadas

- [SetGravity](SetGravity): Define a gravidade global.
