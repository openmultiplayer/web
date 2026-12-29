---
title: OnFilterScriptExit
sidebar_label: OnFilterScriptExit
description: Wird aufgerufen wenn ein Filterscript deaktiviert wird.
tags: ["filterscript"]
---

## Beschreibung

Wird aufgerufen wenn ein Filterscript deaktiviert wird. Wird nur im entsprechenden Filterscript ausgeführt.

## Rückgabe(return value)

Dieses Callback hat keinen Rückgabewert.

## Beispiele

```pawn
public OnFilterScriptExit()
{
    print("\n--------------------------------------");
    print(" Filterscript herausgeladen");
    print("--------------------------------------\n");
    return 1;
}
```

## Ähnliche Callbacks

- [OnFilterScriptInit](OnFilterScriptInit): Wird aufgerufen wenn ein Filterscript geladen wird.
- [OnGameModeInit](OnGameModeInit): Wird aufgerufen wenn ein Gamemode gestartet wird.
- [OnGameModeExit](OnGameModeExit): Wird aufgerufen wenn ein Gamemode gestoppt wird.
