---
title: SetSVarFloat
sidebar_label: SetSVarFloat
description: "Defina uma variável float do servidor."
tags: ["server variable", "svar"]
---


<VersionWarn version='SA-MP 0.3.7 R2' />

## Descrição

Defina uma variável float do servidor.

| Nome         | Descrição                       |
| ------------ | ------------------------------- |
| const svar[] | O nome da variável do servidor. |
| Float:value  | O float a ser definido.         |

## Retornos

**true** – A função foi executada com sucesso.

**false** - Falha na execução da função. O nome da variável é nulo ou tem mais de 40 caracteres.

## Exemplos

```pawn
// definir "Version"
SetSVarFloat("Version", 0.37);

// imprimirá a versão que o servidor possui
printf("Version: %.2f", GetSVarFloat("Version"));
```
## Funções Relacionadas

- [SetSVarInt](SetSVarInt): Defina um número inteiro para uma variável do servidor.
- [GetSVarInt](GetSVarInt): Obtenha o número inteiro definido anteriormente de uma variável do servidor.
- [SetSVarString](SetSVarString): Defina uma string para uma variável de servidor.
- [GetSVarString](GetSVarString): Obtenha a string definida anteriormente de uma variável de servidor.
- [GetSVarFloat](GetSVarFloat): Obtenha o float definido anteriormente de uma variável do servidor.
- [DeleteSVar](DeleteSVar): Exclua uma variável de servidor.
