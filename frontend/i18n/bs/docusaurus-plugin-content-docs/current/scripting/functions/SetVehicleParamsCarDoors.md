---
title: SetVehicleParamsCarDoors
sidebar_label: SetVehicleParamsCarDoors
description: Dozvoljava ti da otvoriš i zatvoriš vrata vozila.
tags: ["vehicle"]
---

:::warning

Ova funkcija je dodana u SA-MP 0.3.7 i ne radi u nižim verzijama!

:::

## Deskripcija

Dozvoljava ti da otvoriš i zatvoriš vrata vozila.

| Ime       | Deskripcija                                                                           |
| --------- | ------------------------------------------------------------------------------------- |
| vehicleid | ID vozila za postaviti stanje vrata.                                                  |
| driver    | Stanje vozačevih vrata. **1** za otvoriti, **0** za zatvoriti.                        |
| passenger | Stanje suvozačevih vrata. **1** za otvoriti, **0** za zatvoriti.                      |
| backleft  | Stanje lijevih pozadi vrata (ako je dostupno). **1** za otvoriti, **0** za zatvoriti. |
| backright | Stanje desnih pozadi vrata (ako je dostupno). **1** za otvoriti, **0** za zatvoriti.  |

## Returns

**true** - Funkcija je uspješno izvršena.

**false** - Funkcija nije izvršena jer vozilo ne postoji.

## Srodne Funkcije

- [GetVehicleParamsCarDoors](GetVehicleParamsCarDoors): Doznaj trenutno stanje vrata od vozila
- [SetVehicleParamsCarWindows](SetVehicleParamsCarWindows): Otvori i zatvori prozore vozila.
- [GetVehicleParamsCarWindows](GetVehicleParamsCarWindows): Doznaj trenutno stanje prozora vozila.
