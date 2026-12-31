---
title: OnVehiclePaintjob
sidebar_label: OnVehiclePaintjob
description: Appelée lorsqu'un joueur change la peinture de son véhicule (dans un transfender/dans le wheel arch angel).
tags: ["vehicle"]
---

## Paramètres

Appelée lorsqu'un joueur change la peinture de son véhicule _(dans un transfender/dans le wheel arch angel)_.

| Nom              | Description                                              |
| ---------------- | -------------------------------------------------------- |
| `int` playerid   | L'ID du joueur qui a changé la peinture de son véhicule. |
| `int` vehicleid  | L'ID du véhicule dont la peinture a été changée.         |
| `int` paintjobid | L'ID du nouveau paintjob.                                |

## Valeur de retour

Retournez **0** pour empêcher la modification d'être visible pour les autres joueurs.

## Exemple

```pawn
public OnVehiclePaintjob(playerid, vehicleid, paintjobid)
{
    new string[128];

    format(string, sizeof(string), "Tu as changé la peinture de ton véhicule en : %d!", paintjobid);
    SendClientMessage(playerid, 0x33AA33AA, string);

    return 1;
}

```

## Bon à savoir

:::note

La callback est appelée lorsque le joueur **modifie la peinture DANS** le transfender/wheel arch angel !

:::

## Fonctions connexes

Les fonctions suivantes peuvent être utiles, car elles sont liées à ce rappel d'une manière ou d'une autre.

- [ChangeVehiclePaintjob](../functions/ChangeVehiclePaintjob): Change la peinture d'un véhicule.
- [ChangeVehicleColor](../functions/ChangeVehicleColor): Modifie la couleur d'un véhicule.

## Callbacks connexes

Les Callbacks ci-dessous sont indirectement ou directement liées à cette Callback.

- [OnVehicleRespray](OnVehicleRespray): Appelée lorsqu'un véhicule est repeint.
- [OnVehicleMod](OnVehicleMod): Appelée lorsqu'un véhicule est modifié.
