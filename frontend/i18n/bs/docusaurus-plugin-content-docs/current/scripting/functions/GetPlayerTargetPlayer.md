---
title: GetPlayerTargetPlayer
sidebar_label: GetPlayerTargetPlayer
description: Provjeri na koga igrač cilja.
tags: ["player"]
---

## Deskripcija

Provjeri na koga igrač cilja.

| Ime      | Deskripcija                     |
| -------- | ------------------------------- |
| playerid | ID igrača na kojeg igrač cilja. |

## Returns

ID ciljanog igrača, ili `INVALID_PLAYER_ID` ako ga nema.

## Primjeri

```pawn
public OnPlayerUpdate(playerid)
{
    // Store the ID
    new playerTarDobijID = GetPlayerTargetPlayer(playerid);
    if (playerTarDobijID != INVALID_PLAYER_ID && GetPlayerTeam(playerTarDobijID) == GetPlayerTeam(playerid))
    {
        GameTextForPlayer(playerid, "~R~ne pucaj na saigrače!", 5000, 3);
    }
}
```

## Dobro je znati

:::warning

- Ne radi za joypad/kontrolere i nakon određene udaljenosti.
- Ne radi za snajpersku pušku, jer se ništa ne zaključava i kao takva ne može i neće vratiti igrača.

:::

## Srodne Funkcije

- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): Dobij prednji vektor kamere igrača.
- [OnPlayerGiveDamage](../callbacks/OnPlayerGiveDamage): Ovaj callback je pozvan kada igrač daje ozljede.
- [OnPlayerTakeDamage](../callbacks/OnPlayerTakeDamage): Ovaj callback je pozvan kada igrač prima ozljede.
