---
title: floatadd
sidebar_label: floatadd
description: "Soma dois floats."
tags: ["math", "floating-point"]
---


## Descrição

Soma dois floats. Esta função é redundante porque o operador padrão (+) faz a mesma coisa.

| Nome | Descrição |
| ------------- | ------------- |
| Float:Number1 | Primeiro float.  |
| Float:Number2 | Segundo float. |

## Retornos

A soma dos dois floats fornecidos.

## Exemplos

```pawn
public OnGameModeInit()
{
    new Float:Number1 = 2, Float:Number2 = 3; // Declara dois floats, Number1 (2) e Number2 (3)
    new Float:Sum;
    Sum = floatadd(Number1, Number2); // Salva o Sum(=2+3 = 5) de Número1 e Número2 no float "Sum"
    return 1;
}
```
## Funções Relacionadas

- [floatsub](floatsub): Subtrai dois floats.
- [floatmul](floatmul): Multiplica dois floats.
- [floatdiv](floatdiv): Divide um float por outro.
