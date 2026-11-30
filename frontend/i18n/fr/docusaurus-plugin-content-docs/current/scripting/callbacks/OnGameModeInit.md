---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Cette callback est appelée quand le gamemode démarre.
tags: [gamemode, démarré, loaded, started, chargé]
---

## Paramètres

Cette callback est appelée quand le gamemode démarre.

## Valeur de retour

Cette callback ne retourne rien, mais doit retourner quelque chose. Autrement dit, `return callback();` ne fonctionnera pas car la callback ne retourne rien, mais un return _(`return 1;` ou `return 0;`)_ doit être effectué dans la callback.

## Exemple

```pawn
public OnGameModeInit()
{
    print("Gamemode démarré !");
    return 1;
}
```

## Bon à savoir

:::tip

Cette fonction peut aussi être utilisée dans un filterscript pour détecter si le gamemode a changé avec des [commandes RCON](../../server/ControllingServer#commandes-rcon) comme changemode ou gmx, puisque changer de gamemode ne recharge pas les filterscripts.

:::

## Callback connexe

Les Callbacks ci-dessous sont indirectement ou directement liées à cette Callback.

- [OnGameModeExit](OnGameModeExit) : callback appelée quand le gamemode s'éteint
- [OnFilterScriptInit](OnFilterScriptInit) : Appelée lorsqu'un filterscript est chargé.
- [OnFilterScriptExit](OnFilterScriptExit) : Appelée lorsqu'un filterscript se ferme.
