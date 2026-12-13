---
title: OnPlayerStateChange
sidebar_label: OnPlayerStateChange
description: Acest callback este apelat atunci când un jucător își schimbă starea.
tags: ["player"]
---

## Descriere

Acest callback este apelat atunci când un jucător își schimbă [starea](../resources/playerstates).

| Nume     | Descriere                                    |
| -------- | -------------------------------------------- |
| playerid | ID-ul jucătorului care și-a schimbat starea. |
| newstate | Noua stare a jucătorului.                    |
| oldstate | Starea anterioară a jucătorului.             |

## Returnări

Acest callback nu se ocupă de returnări.

Este întotdeauna numit primul în filterscript-uri.

## Exemple

```pawn
public OnPlayerStateChange(playerid, PLAYER_STATE:newstate, PLAYER_STATE:oldstate)
{
    if (oldstate == PLAYER_STATE_ONFOOT && newstate == PLAYER_STATE_DRIVER) // Jucătorul a intrat într-un vehicul ca șofer
    {
        new vehicleid = GetPlayerVehicleID(playerid);
        AddVehicleComponent(vehicleid, 1010); // Adăugați NOS la vehicul
    }
    return 1;
}
```

## Bine de știut

<NoteNPCCallbacks />

## Callback-uri similare

- [OnPlayerInteriorChange](OnPlayerInteriorChange): Apelat când un jucător schimbă interiorul.

## Funcții similare

- [GetPlayerState](../functions/GetPlayerState): Obțineți starea actuală a unui jucător.
- [GetPlayerSpecialAction](../functions/GetPlayerSpecialAction): Obțineți acțiunea specială curentă a unui jucător.
- [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction): Setează acțiunea specială a unui jucător.
