---
title: NPC_GetEnteringVehicleID
sidebar_label: NPC_GetEnteringVehicleID
description: "Obtém o ID do veículo que um NPC está entrando no momento."
tags: ["npc", "vehicle"]
---


<VersionWarn version='omp v1.5.8.3079' />

## Descrição

Obtém o ID do veículo que um NPC está entrando no momento.

| Nome  | Descrição   |
| ----- | ----------- |
| npcid | O ID do NPC |

## Retornos

Devolve o ID do veículo em que NPC está entrando, ou INVALID_VEHICLE_ID caso não esteja entrando em nenhum veículo.

## Exemplos

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/checkenterveh", true))
    {
        new npcid = PlayerNPC[playerid];
        if (npcid == INVALID_NPC_ID)
            return SendClientMessage(playerid, 0xFF0000FF, "You are not debugging a NPC.");

        if (!NPC_IsValid(npcid))
            return SendClientMessage(playerid, 0xFF0000FF, "Invalid NPC.");

        // Comece a monitorar se ainda não estiver em execução
        if (PlayerEnterVehicleMonitor[playerid] == INVALID_TIMER_ID)
        {
            PlayerEnterVehicleMonitor[playerid] = SetTimerEx("CheckNPCEnteringVehicle", 200, true, "i", playerid);
            PlayerWasEnteringVehicle[playerid] = false;
            SendClientMessage(playerid, 0x00FF00FF, "Started monitoring NPC %d vehicle entry.", npcid);
        }
        else
        {
            SendClientMessage(playerid, 0xFFFF00FF, "Already monitoring NPC %d vehicle entry.", npcid);
        }
        return 1;
    }
    return 0;
}

forward CheckNPCEnteringVehicle(playerid);
public CheckNPCEnteringVehicle(playerid)
{
    if (!IsPlayerConnected(playerid))
    {
        StopPlayerEnterVehicleMonitor(playerid);
        return 0;
    }

    new npcid = PlayerNPC[playerid];
    if (npcid == INVALID_NPC_ID || !NPC_IsValid(npcid))
    {
        StopPlayerEnterVehicleMonitor(playerid);
        return 0;
    }

    new bool:isEntering = NPC_IsEnteringVehicle(npcid);

    if (isEntering)
    {
        new vehicleid = NPC_GetEnteringVehicleID(npcid);
        new seatid = NPC_GetEnteringVehicleSeat(npcid);

        if (vehicleid != INVALID_VEHICLE_ID && vehicleid != 0)
        {
            SendClientMessage(playerid, 0xFFFF00FF, "NPC %d entering vehicle %d (seat %d)", npcid, vehicleid, seatid);
        }
    }

    return 1;
}
```
## Bom saber

- Esta função é semelhante a [NPC_GetEnteringVehicle](NPC_GetEnteringVehicle)
- Retorna INVALID_VEHICLE_ID se NPC não estiver em processo de entrada em um veículo
- Após a entrada do NPC no veículo, esta função retorna `INVALID_VEHICLE_ID`. Use [NPC_GetVehicle](NPC_GetVehicle) para obter o veículo atual.

## Funções Relacionadas

- [NPC_GetEnteringVehicle](NPC_GetEnteringVehicle): Obtém o veículo em que o NPC está entrando
- [NPC_GetEnteringVehicleSeat](NPC_GetEnteringVehicleSeat): Entrar no assento do veículo
- [NPC_EnterVehicle](NPC_EnterVehicle): Faça NPC entrar no veículo
- [NPC_IsEnteringVehicle](NPC_IsEnteringVehicle): Verifique se está entrando no veículo

## Callbacks Relacionadas

_Nenhum callback específico é acionado por esta função._
