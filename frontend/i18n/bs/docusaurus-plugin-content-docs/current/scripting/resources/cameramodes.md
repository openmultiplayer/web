---
title: Modovi Kamere
sidebar_label: Modovi Kamere
tags: ["camera"]
---

## Deskripcija

Sljedeći modove kamere koristi [GetPlayerCameraMode](../functions/GetPlayerCameraMode).

:::note

Još uvijek može biti više upotrebljivih ID-ova skrivenih u igri, a neki ID-ovi se koriste za više od jedne situacije.

:::

## Lista dostupnih modova kamere

| ID  | Definicija                 | Ime iz fajlova igre    | Deskripcija                                                                                                                                    |
| --- | -------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 3   | CAM_MODE_BEHINDCAR         | MODE_BEHINDCAR         | Kamera vlak/tramvaj                                                                                                                            |
| 4   | CAM_MODE_FOLLOWPED         | MODE_FOLLOWPED         | Pratiti pješaka (normalno iza kamere igrača), nekoliko promjenjivih udaljenosti                                                                |
| 7   | CAM_MODE_SNIPER            | MODE_SNIPER            | Snajpersko nišanjenje (snajperski nišan)                                                                                                       |
| 8   | CAM_MODE_ROCKETLAUNCHER    | MODE_ROCKETLAUNCHER    | Ciljanje raketnog bacača (nišan raketnog bacača)                                                                                               |
| 15  | CAM_MODE_FIXED             | MODE_FIXED             | Fiksna kamera (nepokretna) - koristi se za garaže, kameru za lov, ulazak u zgrade, kupovinu hrane itd.                                         |
| 16  | CAM_MODE_1STPERSON         | MODE_1STPERSON         | Prednja kamera vozila, bočna kamera za bicikl                                                                                                  |
| 18  | CAM_MODE_CAM_ON_A_STRING   | MODE_CAM_ON_A_STRING   | Normalan auto (+ skimer + helikopter + avion), nekoliko promjenjivih udaljenosti                                                               |
| 22  | CAM_MODE_BEHINDBOAT        | MODE_BEHINDBOAT        | Normalna kamera broda                                                                                                                          |
| 46  | CAM_MODE_CAMERA            | MODE_CAMERA            | Ciljanje oružja (nišan oružja)                                                                                                                 |
| 51  | CAM_MODE_ROCKETLAUNCHER_HS | MODE_ROCKETLAUNCHER_HS | Ciljanje bacača raketa s traženjem topline                                                                                                     |
| 53  | CAM_MODE_AIMWEAPON         | MODE_AIMWEAPON         | Ciljanje bilo kojeg drugog oružja                                                                                                              |
| 55  | CAM_MODE_AIMWEAPON_FROMCAR | MODE_AIMWEAPON_FROMCAR | Kamera za ciljanje putnika u vozilu (provozajte se kao igrač)                                                                                  |
| 56  | CAM_MODE_DW_HELI_CHASE     | MODE_DW_HELI_CHASE     | Chase kamera: pogled iz helikoptera (ptičja perspektiva)                                                                                       |
