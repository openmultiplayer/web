---
title: OnVehicleSpawn
sidebar_label: OnVehicleSpawn
description: Ovaj callback je pozvan kada se vozilo respawnuje/ponovo stvori.
tags: ["vehicle"]
---

:::warning

Ovaj callback je pozvan **samo** kada se vozilo **re**spawnuje! [CreateVehicle](../functions/CreateVehicle) i [AddStaticVehicle](../functions/AddStaticVehicle)([Ex](../functions/AddStaticVehicleEx)) **NEĆE** pokretati ovaj callback.

:::

## Deskripcija

Ovaj callback je pozvan kada se vozilo **re**spawnuje/ponovo stvori.

| Ime       | Deskripcija                            |
| --------- | -------------------------------------- |
| vehicleid | ID vozila koje se spawnovalo/stvorilo. |

## Returns

**0** - Spriječiti će da ostale filterskripte primaju ovaj callback.

**1** - Ukazuje da će ovaj callback biti proslijeđen do naredne filterskripte.

Uvijek je pozvan prvo u filterskriptama.

## Primjeri

```pawn
public OnVehicleSpawn(vehicleid)
{
    printf("Vozilo %i se spawnovalo!", vehicleid);
    return 1;
}
```

## Srodne Funkcije

- [SetVehicleToRespawn](../functions/SetVehicleToRespawn): Respawnuj vozilo.
- [CreateVehicle](../functions/CreateVehicle): Kreiraj vozilo.
