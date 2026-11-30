---
title: OnGameModeExit
sidebar_label: OnGameModeExit
description: Cette callback est appelée quand le gamemode s'éteint.
tags: [gamemode, éteint, exit, ended]
---

## Description

Cette callback est appelée quand le gamemode s'éteint.

## Valeur de retour

Cette callback ne retourne rien, mais doit retourner quelque chose. Autrement dit, `return callback();` ne fonctionnera pas car la callback ne retourne rien, mais un return _(`return 1;` ou `return 0;`)_ doit être effectué dans la callback.

## Exemple

```pawn
public OnGameModeExit()
{
    print("Gamemode éteint.");
    return 1;
}
```

## Bon à savoir

:::tip

- Cette fonction peut également être utilisée dans un filterscript pour détecter si le gamemode change avec les [commandes RCON](../../server/ControllingServer#commandes-rcon) comme changemode ou gmx, car le changement de gamemode ne recharge pas un filterscript.
- Lorsque vous utilisez OnGameModeExit en conjonction avec la commande de console 'rcon gmx', gardez à l'esprit qu'il y a un risque que des bugs se produisent, par exemple avec les callbacks RemoveBuildingForPlayer excessifs pendant [OnGameModeInit](OnGameModeInit) qui pourraient faire crash le joueur.
- Cette callback ne sera PAS appelée si le serveur crash ou si le processus est fermé par d'autres moyens.

:::

## Callback connexe

Les Callbacks ci-dessous sont indirectement ou directement liées à cette Callback.

- [OnGameModeInit](OnGameModeInit) : callback appelée quand le gamemode démarre
- [OnFilterScriptInit](OnFilterScriptInit) : Appelée lorsqu'un filterscript est chargé.
- [OnFilterScriptExit](OnFilterScriptExit) : Appelée lorsqu'un filterscript se ferme.

## Fonctions connexes

Les fonctions suivantes peuvent être utiles, car elles sont liées à ce rappel d'une manière ou d'une autre.

- GameModeExit : Ferme le gamemode courant.
