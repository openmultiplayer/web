---
title: SetPlayerSkillLevel
sidebar_label: SetPlayerSkillLevel
description: Postavite nivo vještine određene vrste oružja za igrača.
tags: ["player"]
---

## Deskripcija

Postavite nivo vještine određene vrste oružja za igrača.

| Ime      | Deskripcija                                                                                                     |
| -------- | --------------------------------------------------------------------------------------------------------------- |
| playerid | ID igrača za postaviti nivo vještine oružja.                                                                    |
| skill    | [Oružje](../resources/weaponskills) za postaviti vještine.                                                      |
| level    | Razina vještine koju treba postaviti za to oružje, u rasponu od 0 do 999. Nivo izvan dosega maksimaliziraće ga. |

## Returns

**1**: Funkcija uspješno izvršena.

**0**: Funkcija neuspješno izvršena. Ovo znači da igrač nije konektovan.

## Primjeri

```pawn
public OnPlayerSpawn(playerid)
{
    SetPlayerSkillLevel(playerid, WEAPONSKILL_SAWNOFF_SHOTGUN, 1);
    // To će natjerati igrača da koristi sawn-off sa jednom rukom.
    return 1;
}
```

## Dobro je znati

:::warning

Parametar **vještine** NIJE ID oružja, to je vrsta vještine. Kliknite ovdje za listu vrsta vještina.

:::

## Srodne Funkcije

- [SetPlayerArmedWeapon](SetPlayerArmedWeapon): Postavite igračevo "armed" oružje.
- [GivePlayerWeapon](GivePlayerWeapon): Daj igraču oružje.

## Srodne Informacije

- [Weapon Skills](../resources/weaponskills#skill-levels): Popis oružja koje se koriste za postavljanje nivoa vještine igrača.
