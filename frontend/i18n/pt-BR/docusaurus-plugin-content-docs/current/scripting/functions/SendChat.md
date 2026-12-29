---
title: SendChat
sidebar_label: SendChat
description: "Isso enviará um texto ao jogador pelo bot, assim como usar SendPlayerMessageToAll, mas esta função deve ser usada dentro dos scripts NPC."
tags: ["npc", "chat"]
---


<DeprecatedNPC replacement='SendPlayerMessageToAll'>

```pawn
// SA-MP (a_npc.inc)
SendChat("Hello!");

// open.mp
SendPlayerMessageToAll(npcid, "Hello!");
```

</DeprecatedNPC>

## Descrição

Isso enviará um texto ao jogador pelo bot, assim como usar [SendPlayerMessageToAll](SendPlayerMessageToAll), mas esta função deve ser usada dentro dos scripts NPC.

| Nome | Descrição |
| ----- | ------------------------------- |
| msg[] | O texto a ser enviado pelo NPC. |

## Exemplos

```pawn
public OnPlayerDeath(playerid)
{
    new string[80], name[MAX_PLAYER_NAME];
    GetPlayerName(playerid, name, sizeof(name));
    format(string, sizeof(string), "Oh no %s! I didn't want you to die that way!", name);
    SendChat(string);
    return 1;
}
```
## Funções Relacionadas

- [SendCommand](SendCommand): Envia um comando como NPC.
