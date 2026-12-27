---
title: GetObjectModel
sidebar_label: GetObjectModel
description: Obtém o ID do modelo de um objeto (CreateObject).
tags: ["object"]
---

<VersionWarn version='SA-MP 0.3.7' />

## Descrição

Obtém o [ID do modelo](https://models.open.mp/?cat=objects) de um objeto ([CreateObject](CreateObject)).

| Nome     | Descrição                                     |
| -------- | --------------------------------------------- |
| objectid | O ID do objeto do qual deseja obter o modelo. |

## Retorno

O ID do modelo do objeto. **-1** se o objeto não existir.

## Exemplos

```pawn
new objectid = CreateObject(1234, 0, 0, 0, 0, 0, 0);
new modelid = GetObjectModel(objectid);
```

## Funções Relacionadas

- [GetPlayerObjectModel](GetPlayerObjectModel): Obtém o ID do modelo de um objeto de jogador (player-object).
