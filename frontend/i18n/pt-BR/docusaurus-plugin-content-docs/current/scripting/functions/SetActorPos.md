---
title: SetActorPos
sidebar_label: SetActorPos
description: Define a posição de um ator.
tags: ["actor"]
---

<VersionWarn version='SA-MP 0.3.7' />

## Descrição

Define a posição de um ator.

| Nome    | Descrição                                                                    |
| ------- | ---------------------------------------------------------------------------- |
| actorid | O ID do ator a definir a posição. Retornado pelo [CreateActor](CreateActor). |
| X       | A coordenada X na qual posicionar o ator.                                    |
| Y       | A coordenada Y na qual posicionar o ator.                                    |
| Z       | A coordenada Z na qual posicionar o ator.                                    |

## Retorno

**1**: A função foi executada com sucesso.

**0**: A função falhou ao ser executada. O ator especificado não existe.

## Exemplos

```pawn
new gMyActor;

public OnGameModeInit()
{
    gMyActor = CreateActor(...);
    return 1;
}

// Outro local
SetActorPos(gMyActor, 1.0, 2.0, 3.0);
```

## Bom saber

:::note

Ao criar um ator com [CreateActor](CreateActor), você específica a sua posição. Você não precisa usar esta função, a menos que queira alterar a posição depois.

:::

## Funções Relacionadas

- [GetActorPos](GetActorPos): Obtém a posição de um ator.
- [CreateActor](CreateActor): Cria um ator (NPC fixo).
