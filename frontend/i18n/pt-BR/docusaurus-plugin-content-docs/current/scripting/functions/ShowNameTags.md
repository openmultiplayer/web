---
title: ShowNameTags
sidebar_label: ShowNameTags
description: "Alterne o desenho de name tags, barras de saúde e barras de armadura acima dos jogadores."
tags: ["player", "nametag"]
---


## Descrição

Alterne o desenho de name tags, barras de saúde e barras de armadura acima dos jogadores.

| Nome | Descrição |
| --------- | ---------------------------------------------------------- |
| bool:show | 'false' para desabilitar, 'true' para habilitar (habilitado por padrão). |

## Retornos

Esta função não retorna nenhum valor específico.

## Exemplos

```pawn
public OnGameModeInit()
{
    // Isso desativará totalmente todos os crachás dos jogadores
    // (incluindo barras de saúde e armadura)
    ShowNameTags(false);
}
```
## Bom saber

:::warning

Esta função só pode ser usada em [OnGameModeInit](../callbacks/OnGameModeInit). Para outras ocasiões, consulte [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer).

:::

:::tip

Você também pode alternar os nametags dos jogadores via [config.json](../../server/config.json)

```json
"use_nametags": false,
```

:::

## Funções Relacionadas

- [DisableNameTagLOS](DisableNameTagLOS): Desativa a verificação de linha de visão do name tag.
- [ShowPlayerNameTagForPlayer](ShowPlayerNameTagForPlayer): Mostra ou oculta o name tag de um determinado jogador.
- [ShowPlayerMarkers](ShowPlayerMarkers): Decida se o servidor deve mostrar marcadores no radar.
