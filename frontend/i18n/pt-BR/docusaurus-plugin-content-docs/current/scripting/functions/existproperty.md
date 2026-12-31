---
title: existproperty
sidebar_label: existproperty
description: "Verifique se existe uma propriedade."
tags: ["core", "property"]
---


## Descrição

Verifique se existe uma propriedade.

| Nome         | Descrição                                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| id           | A [máquina virtual](https://en.wikipedia.org/wiki/Virtual_machine) a ser usada, você deve manter este zero. _(opcional=0)_ |
| const name[] | O nome da propriedade, você deve manter este "".                                                                           |
| value        | O ID exclusivo da propriedade. Use a função hash para calculá-lo a partir de uma string. _(opcional=cellmin)_              |

## Retornos

**true** se a propriedade existir e **false** caso contrário.

## Exemplos

```pawn
if (existproperty(0, "", 123984334))
{
    // A propriedade existe; faça algo
}
```
## Bom saber

:::tip

Recomenda-se utilizar PVars/SVars ou o [plugin GVar](https://github.com/samp-incognito/samp-gvar-plugin) no lugar desses nativos por serem muito lentos.

:::

## Funções Relacionadas

- [setproperty](setproperty): Defina uma propriedade.
- [getproperty](getproperty): obtém o valor de uma propriedade.
- [deleteproperty](deleteproperty): Exclui uma propriedade.
