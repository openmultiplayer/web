---
title: GetVehicleParamsEx
sidebar_label: GetVehicleParamsEx
description: Gets a vehicle's parameters.
tags: ["vehicle"]
---

## Deskripcija

Gets a vehicle's parameters.

| Ime        | Deskripcija                                                                    |
| ---------- | ------------------------------------------------------------------------------ |
| vehicleid  | ID vozila za dobiti parametre.                                                 |
| &engine    | Doznajte status motora. Ako je 1, motor radi.                                  |
| &lights    | Doznajte stanje svjetla u vozilu. Ako je 1 svjetla upaljena.                   |
| &alarm     | Doznajte stanje alarma u vozilu. Ako je 1 alarm se oglašava (ili se oglašava). |
| &doors     | Dobiti status zaključavanja vrata. Ako su 1 vrata su zaključana.               |
| &bonnet    | Dobiti status poklopca motora / poklopca motora. Ako je 1, otvoreno je.        |
| &boot      | Dobiti status pokretanja / prtljažnika. 1 znači da je otvoren.                 |
| &objective | Steknite objektivni status. 1 znači da je cilj uključen.                       |

## Returns

**1** - uspješno

**0** - greška (nevažeći ID vozila).

Parametri vozila pohranjeni su u referentnim varijablama, a ne u povratnoj vrijednosti.

## Primjeri

```pawn
new
    engine, lights, alarm, doors, bonnet, boot, objective;
GetVehicleParamsEx(vehicleid, engine, lights, alarm, doors, bonnet, boot, objective);
//To bi uzrokovalo da sva gore navedena varijabla postane status subjekta.
```

## Dobro je znati

:::note

Ako se parametar ne postavi ([SetVehicleParamsEx](SetVehicleParamsEx) se prethodno nije koristio), vrijednost će biti -1 ('unset').

:::

## Srodne Funkcije

- [SetVehicleParamsEx](SetVehicleParamsEx): Postavlja parametre vozila za sve igrače.
