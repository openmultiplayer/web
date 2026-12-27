---
title: CreateVehicle
sidebar_label: CreateVehicle
description: Creates a vehicle in the world.
tags: ["vehicle"]
---

## Deskripcija

Creates a vehicle in the world. Can be used in place of [AddStaticVehicleEx](AddStaticVehicleEx) at any time in the script.

| Ime                                   | Deskripcija                                                                                                                         |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| vehicletype                           | Model vozila.                                                                                                                       |
| Float:X                               | X kordinata vozila.                                                                                                                 |
| Float:Y                               | Y kordinata vozila.                                                                                                                 |
| Float:Z                               | Z kordinata vozila.                                                                                                                 |
| Float:rotation                        | Rotacija/smjer vozila.                                                                                                              |
| [color1](../resources/vehiclecolorid) | ID Primarne boje. -1 za random.                                                                                                     |
| [color2](../resources/vehiclecolorid) | ID Sekundarne boje. -1 za random.                                                                                                   |
| respawn_delay                         | Razmak do ponovnog respawnovanja automobila bez vozača u **sekundi**. Korištenjem **-1** spriječit će ponovno respawnovanje vozila. |
| bool:addsiren                         | Ima zadanu vrijednost 'false'. Omogućuje vozilu da ima sirenu, pod uvjetom da vozilo ima sirenu(trubu H).                           |

## Returns

ID vozila koji je kreiran (1 do `MAX_VEHICLES`).

**INVALID_VEHICLE_ID (65535)** ako vozilo nije kreirano (dostignut je limit vozila ili unesen nevažeći model vozila).

**0** Ako vozilo nije kreirano (Prošla su vozila 538 ili 537, a to su vozovi).

## Primjeri

```pawn
public OnGameModeInit()
{
    // Dodaj Hydra (520) u igru sa respawn vremenom od 60 sekundi
    CreateVehicle(520, 2109.1763, 1503.0453, 32.2887, 82.2873, -1, -1, 60);
    return 1;
}
```

## Dobro je znati

:::warning

Vozovi se mogu dodati samo sa [AddStaticVehicle](AddStaticVehicle) i [AddStaticVehicleEx](AddStaticVehicleEx).

:::

## Srodne Funkcije

- [DestroyVehicle](DestroyVehicle): Uništi vozilo.
- [AddStaticVehicle](AddStaticVehicle): Dodaj statično vozilo.
- [AddStaticVehicleEx](AddStaticVehicleEx): Dodaj statično vozilo sa prilagođenim vremenom respawnovanja.
- [GetVehicleParamsSirenState](GetVehicleParamsSirenState): Provjeri da li je sirena vozila upaljena ili ugašena.

## Srodne Callbacks

- [OnVehicleSpawn](../callbacks/OnVehicleSpawn): Pozvano kada se vozilo respawnuje.
- [OnVehicleSirenStateChange](../callbacks/OnVehicleSirenStateChange): Pozvano kada se sirena vozila upali ili ugasi.
