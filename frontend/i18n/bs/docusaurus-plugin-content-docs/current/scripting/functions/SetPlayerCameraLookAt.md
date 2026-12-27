---
title: SetPlayerCameraLookAt
sidebar_label: SetPlayerCameraLookAt
description: Postavi smjer u kojem će gledati kamera igrača.
tags: ["player", "camera"]
---

## Deskripcija

Postavi smjer u kojem će gledati kamera igrača. Generalno namijenjeno korištenju u kombinaciji s [SetPlayerCameraPos](SetPlayerCameraPos).

| Ime      | Deskripcija                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| playerid | ID player whose camera to set.                                                                                                                         |
| Float:x  | X kordinata na koju će igračeva kamera gledati.                                                                                                        |
| Float:y  | Y kordinata na koju će igračeva kamera gledati.                                                                                                        |
| Float:z  | Z kordinata na koju će igračeva kamera gledati.                                                                                                        |
| cut      | [Stil](../resources/cameracutstyles) promjene. Može se koristiti za interpolaciju (lagana promjena) Od stare do nove pozicije koristeći `CAMERA_MOVE`. |

## Returns

**1**: Funkcija uspješno izvršena.

**0**: Funkcija neuspješno izvršena. Navedeni igrač ne postoji.

## Primjeri

```pawn
SetPlayerCameraPos(playerid, 320.0, 50.0, 170.0);
SetPlayerCameraLookAt(playerid, 324.34, 54.122, 173.35);
```

## Dobro je znati

:::warning

Korištenje funkcija kamere izravno nakon [omogućavanja režima spectatora](TogglePlayerSpectating) ne radi.

:::

## Srodne Funkcije

- [SetPlayerCameraPos](SetPlayerCameraPos): Postavi poziciju kamere igrača.
- [SetCameraBehindPlayer](SetCameraBehindPlayer): Postavi kameru igrača iza njega.
- [GetPlayerCameraPos](GetPlayerCameraPos): Saznajte gdje je kamera igrača.
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): Dobij prednji vektor kamere igrača.

## Srodne Resources

- [Stilovi Rezanja Kamere](../resources/cameracutstyles)
