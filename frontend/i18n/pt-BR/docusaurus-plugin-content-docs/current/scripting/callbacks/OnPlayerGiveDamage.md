---
title: OnPlayerGiveDamage
sidebar_label: OnPlayerGiveDamage
description: Esta callback é chamada quando um jogador causa danos a algum jogador.
tags: ["player"]
---

## Descrição

Esta callback é chamada quando um jogador causa danos a algum jogador.

| Nome                               | Descrição                                             |
| ---------------------------------- | ----------------------------------------------------- |
| playerid                           | O ID do jogador que causou o dano.                    |
| damagedid                          | O ID do jogador que recebeu o dano.                   |
| Float:amount                       | A quantidade de dano causado.                         |
| WEAPON:weaponid                    | O [motivo](../resources/weaponids) que causou o dano. |
| [bodypart](../resources/bodyparts) | A parte do corpo que foi atingida.                    |

## Retorno

**1** - Irá previnir que outro filterscript receba esta callback.

**0** - Indica que esta callback será passada para o próximo filterscript.

Sempre é chamada primeiro em filterscripts.

## Exemplos

```pawn
public OnPlayerGiveDamage(playerid, damagedid, Float:amount, WEAPON:weaponid, bodypart)
{
    new string[128], victim[MAX_PLAYER_NAME], attacker[MAX_PLAYER_NAME];
    new weaponname[24];
    GetPlayerName(playerid, attacker, sizeof (attacker));
    GetPlayerName(damagedid, victim, sizeof (victim));

    GetWeaponName(weaponid, weaponname, sizeof (weaponname));
    format(string, sizeof(string), "%s causou %.0f de dano em %s, arma: %s, corpo: %d", attacker, amount, victim, weaponname, bodypart);
    SendClientMessageToAll(0xFFFFFFFF, string);
    return 1;
}
```

## Bom saber

:::note

- Mantenha em mente que esta função pode ser imprecisa em alguns casos.
- O `weaponid` irá retornar 37 (flame thrower) para qualquer fonte que utilize fogo (EX: Molotov).
- Irá retornar 51 para qualquer fonte que utilize explosões (EX: RPG, granada).
- A arma sempre irá causar o máximo dano que ele suporta, por exemplo uma Desert Eagle que causa 46.2 de dano, em um pessoa com 100 de vida bastaria 3 tiros para mata-la, porém apesar de após de 2 tiros faltarem apenas 7.6 para mata-lo, a arma ainda causará 46.2 de dano.

:::

:::tip

Se deseja impedir que um determinado player cause dano a outro use [SetPlayerTeam](../functions/SetPlayerTeam).

:::

## Callbacks Relacionadas

Os seguintes callbacks podem ser úteis, pois estão relacionados a este callback de alguma forma.

- [OnPlayerTakeDamage](OnPlayerTakeDamage): Esta callback é chama quando algum jogador recebe dano.
- [OnPlayerWeaponShot](OnPlayerWeaponShot): Essa callback é executada todas as vezes que o player realiza um disparo com uma arma.

## Recursos relacionados

- [Partes do Corpo](../resources/bodyparts)
