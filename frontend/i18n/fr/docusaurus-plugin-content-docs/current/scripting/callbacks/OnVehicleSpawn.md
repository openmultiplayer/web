---
title: OnVehicleSpawn
sidebar_label: OnVehicleSpawn
description: Cette callback est appelée lorsqu'un véhicule respawn (réapparaît).
tags: ["vehicle"]
---

:::warning

Cette callback est appelée **seulement** quand un véhicule **re**spawn ! [CreateVehicle](../functions/CreateVehicle) et AddStaticVehicle(Ex) n'appelleront PAS cette callback.

:::

## Paramètres

description: Cette callback est appelée lorsqu'un véhicule **re**spawn _(réapparaît)_.

| Nom             | Description                    |
| --------------- | ------------------------------ |
| `int` vehicleid | L'ID du véhicule qui a spawné. |

## Valeur de retour

Cette fonction ne retourne pas de valeur spécifique.

## Exemple

```pawn
public OnVehicleSpawn(vehicleid)
{
    printf("Vehicle %i spawn!", vehicleid);
    return 1;
}
```

## Callbacks connexes

Les Callbacks ci-dessous sont indirectement ou directement liées à cette Callback.

- [OnVehicleDeath](OnVehicleDeath): Appelée lorsqu'un véhicule est détruit.
- [OnPlayerSpawn](OnPlayerSpawn): Appelée lorsqu'un joueur spawn (apparaît).

## Fonctions connexes

Les fonctions suivantes peuvent être utiles, car elles sont liées à ce rappel d'une manière ou d'une autre.

- [SetVehicleToRespawn](../functions/SetVehicleToRespawn): Respawn un véhicule.
- [CreateVehicle](../functions/CreateVehicle): Créer un vehicle.
