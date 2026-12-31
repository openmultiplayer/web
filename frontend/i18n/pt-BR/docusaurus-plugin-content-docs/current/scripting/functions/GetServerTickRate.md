---
title: GetServerTickRate
sidebar_label: GetServerTickRate
description: Obtém a taxa de ticks (como FPS) do servidor.
tags: ["server", "network monitoring"]
---

## Descrição

Obtém a taxa de ticks (como FPS) do servidor.

## Retornos

O número de ticks do servidor por segundo. Retorna **0** logo após a inicialização do servidor.

## Exemplos

```pawn
printf("A taxa de ticks atual do servidor é: %i", GetServerTickRate());
```

## Funções Relacionadas

- [GetNetworkStats](GetNetworkStats): Obtém as estatísticas de rede do servidor e salva em uma string.
