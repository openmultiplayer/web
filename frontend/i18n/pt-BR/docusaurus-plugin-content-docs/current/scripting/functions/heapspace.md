---
title: heapspace
sidebar_label: heapspace
description: Retorna a quantidade de memória disponível para heap/stack em bytes.
tags: ["core"]
---

## Descrição

Retorna a quantidade de memória disponível para heap/stack em bytes.

## Exemplos

```pawn
public OnGameModeInit()
{
    printf("Heapspace: %i kilobytes", heapspace() / 1024);
    return 1;
}
```
