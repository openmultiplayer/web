---
title: OnNPCTakeDamage
sidebar_label: OnNPCTakeDamage
description: "Este callback é chamado quando um NPC sofre dano."
tags: ["npc", "damage"]
---


<VersionWarn version='omp v1.5.8.3079' />

## Descrição

Este callback é chamado quando um NPC sofre dano de um jogador ou de outro NPC.

| Nome | Descrição |
| --------------- | ---------------------------------------------------- |
| npcid | O ID do NPC que sofreu danos |
| issuerid | O ID do jogador/NPC que causou o dano |
| Float:amount | A quantidade de dano sofrido |
| WEAPON:weaponid | O ID da arma usada para causar o dano |
| bodypart | A [parte do corpo](../resources/bodyparts) que foi atingida |

## Retornos

**1** - Permite que o dano seja aplicado ao NPC.

**0** - Impede que o dano seja aplicado ao NPC.

Ele é sempre chamado primeiro no modo de jogo. Todos os filterscripts recebem este callback. Apenas o retorno do último script é usado.

## Exemplos

```pawn
public OnNPCTakeDamage(npcid, issuerid, Float:amount, WEAPON:weaponid, bodypart)
{
    // Notifique apenas os jogadores que estão rastreando este NPC
    for (new playerid = 0; playerid < MAX_PLAYERS; playerid++)
    {
        if (!IsPlayerConnected(playerid))
            continue;

        if (PlayerNPC[playerid] == npcid)
        {
            SendClientMessage(playerid, 0xFF8800FF, "NPC %d took %.1f damage from player %d (weapon: %d, bodypart: %d)",
                npcid, amount, issuerid, _:weaponid, bodypart);
        }
    }
    return 1;
}
```
## Bom saber

- Este callback é chamado antes que o dano seja realmente aplicado ao NPC
- As partes do corpo usam as mesmas constantes que `OnPlayerTakeDamage`

## Funções Relacionadas

As funções a seguir podem ser úteis, pois estão relacionadas a esse callback de uma forma ou de outra.

- [NPC_GetHealth](../functions/NPC_GetHealth): Obtenha a saúde atual de NPC
- [NPC_SetHealth](../functions/NPC_SetHealth): Define a saúde de NPC
- [NPC_GetArmour](../functions/NPC_GetArmour): Obtenha a armadura de NPC
- [NPC_SetArmour](../functions/NPC_SetArmour): Definir armadura de NPC

## Callbacks Relacionadas

- [OnNPCGiveDamage](OnNPCGiveDamage): Chamado quando um NPC causa dano a um jogador
- [OnNPCDeath](OnNPCDeath): Chamado quando um NPC morre
- [OnPlayerTakeDamage](OnPlayerTakeDamage): Chamado quando um jogador sofre dano
