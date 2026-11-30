---
title: SetObjectsDefaultCameraCol
sidebar_label: SetObjectsDefaultCameraCol
description: "Permite que as colisões de câmeras com objetos recém-criados sejam desabilitadas por padrão."
tags: ["object", "camera"]
---


<VersionWarn version='SA-MP 0.3.7' />

## Descrição

Permite que as colisões de câmeras com objetos recém-criados sejam desabilitadas por padrão.

| Nome    | Descrição                                                                                                                 |
| ------- | ------------------------------------------------------------------------------------------------------------------------- |
| disable | **1** para desabilitar colisões de câmera para _objetos recém-criados_ e **0** para habilitá-los (habilitado por padrão). |

## Retornos

Nota

Esta função afeta apenas a colisão de câmeras de objetos criados AFTER seu uso - ela não alterna as colisões de câmeras de objetos existentes.

## Exemplos

```pawn
public OnGameModeInit()
{
    // Desativar colisão de câmera
    SetObjectsDefaultCameraCol(1);

    // Crie objetos mapeados
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);

    // Os objetos acima NÃO terão colisões de câmera

    // Reativar colisões de câmera
    SetObjectsDefaultCameraCol(0);

    // Crie objetos mapeados
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);
    CreateObject(...);

    // Os objetos acima TERÃO colisão de câmera

    // MAS o primeiro conjunto ainda NÃO terá colisões de câmera

    return 1;
}
```
## Bom saber

:::note

Esta função afeta apenas a colisão de câmeras de objetos criados AFTER seu uso - ela não alterna as colisões de câmeras de objetos existentes.

:::

:::warning

Esta função ONLY funciona fora dos limites normais do mapa SA (últimas 3.000 unidades).

:::

## Funções Relacionadas

- [SetObjectNoCameraCol](SetObjectNoCameraCol): Desativa colisões entre câmera e objeto.
- [SetPlayerObjectNoCameraCol](SetPlayerObjectNoCameraCol): Desativa colisões entre a câmera e o objeto do jogador.
