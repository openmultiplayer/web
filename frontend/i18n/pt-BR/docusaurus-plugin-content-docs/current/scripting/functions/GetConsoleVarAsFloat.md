---
title: GetConsoleVarAsFloat
sidebar_label: GetConsoleVarAsFloat
description: "Obtenha o valor float de uma variável de console."
tags: ["server", "console variable"]
---


## Descrição

Obtenha o valor float de uma variável de console.

| Nome         | Descrição                                       |
| ------------ | ----------------------------------------------- |
| const cvar[] | O nome da variável float da qual obter o valor. |

## Retornos

O valor da variável de console especificada.

0.0 se a variável de console especificada não for um número de ponto flutuante ou não existir.

## Exemplos

```pawn
new Float:radius = GetConsoleVarAsFloat("game.nametag_draw_radius");
printf("Nametag Draw Radius: %.2f", radius);
```
## Bom saber

:::tip

Digite 'varlist' no console do servidor para exibir uma lista de variáveis de console disponíveis e seus tipos.

:::

## Funções Relacionadas

- [GetConsoleVarAsInt](GetConsoleVarAsInt): recupera uma variável de servidor como um número inteiro.
- [GetConsoleVarAsString](GetConsoleVarAsString): recupera uma variável de servidor como uma string.
- [GetConsoleVarAsBool](GetConsoleVarAsBool): recupera uma variável de servidor como um booleano.
