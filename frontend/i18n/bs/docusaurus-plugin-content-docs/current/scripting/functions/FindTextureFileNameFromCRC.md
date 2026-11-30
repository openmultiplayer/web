---
title: FindTextureFileNameFromCRC
sidebar_label: FindTextureFileNameFromCRC
description: Pronađite postojeću prilagođenu datoteku teksture kože ili jednostavnog objekta.
tags: ["custom model", "custom skin", "simple model"]
---

:::warning

Ova funkcija je dodana u SA-MP 0.3.DL R1 i ne radi u nižim verzijama!

:::

## Deskripcija

Pronađite postojeću prilagođenu datoteku teksture kože ili jednostavnog objekta. Datoteke modela se prema zadanim postavkama nalaze u direktoriju `models` na poslužitelju (postavka artpath).

| Ime         | Deskripcija                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| crc         | [CRC](https://en.wikipedia.org/wiki/Cyclic_redundancy_check) kontrolna suma datoteke prilagođenog modela. |
| retstr[]    | Niz u koji treba pohraniti **.txd** ime datoteke, proslijeđeno referencom.                                |
| retstr_size | Dužina niza koji treba pohraniti.                                                                         |

## Returns

**1**: Funkcija uspješno izvršena.

**0**: Funkcija neuspješno izvršena.

## Srodne Funkcije

- [OnPlayerFinishedDownloading](../callbacks/OnPlayerFinishedDownloading): Pozvano kada igrač dovrši preuzimanje prilagođenih modela.
