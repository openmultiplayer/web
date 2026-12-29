---
title: OnClientCheckResponse
sidebar_label: OnClientCheckResponse
description: Dieses Callback wird ausgeführt wenn ein SendClientCheck Request abgeschlossen ist.
tags: ["player", "anti-cheat"]
---

## Beschreibung

Dieses Callback wird ausgeführt wenn ein SendClientCheck Request abgeschlossen ist.

| Name     | Beschreibung                            |
| -------- | --------------------------------------- |
| playerid | Die ID des Spielers, der geprüft wurde. |
| actionid | Der Check Typ der geprüft wurde.        |
| memaddr  | Die angefragte Adresse.                 |
| retndata | Das Ergebnis des Checks.                |

## Rückgabe (return value)

Dieses Callback hat keinen Rückgabewert.

Wird in Filterscripts immer zuerst aufgerufen.

## Beispiele

```pawn
public OnPlayerConnect(playerid)
{
    SendClientCheck(playerid, 0x48, 0, 0, 2);
    return 1;
}

public OnClientCheckResponse(playerid, actionid, memaddr, retndata)
{
    if (actionid == 0x48) // or 72
    {
        print("WARNUNG: Der Spieler scheint keinen stanrdmäßigen Computer zu nutzen!");
        Kick(playerid);
    }
    return 1;
}
```

## Gut zu wissen

:::warning

Dieses Callback wird nur in Filterscripts aufgerufen.

:::

## Ähnliche Funktionen

- [SendClientCheck](../functions/SendClientCheck): Eine Memory-Überprüfung für einen Spieler durchführen.
