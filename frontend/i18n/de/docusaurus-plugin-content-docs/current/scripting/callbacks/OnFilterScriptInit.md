---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: Wird ausgeführt wenn ein Filterscript gestartet wird (initialize).
tags: ["filterscript"]
---

## Beschreibung

Wird ausgeführt wenn ein Filterscript gestartet wird (**init**ialize). Wird nur im entsprechenden Filterscript ausgeführt.

## Rückgabe(return value)

Dieses Callback hat keinen Rückgabewert.

## Beispiele

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print("The filterscript is loaded.");
    print("--------------------------------------\n");
    return 1;
}
```

## Ähnliche Callbacks

- [OnFilterScriptExit](OnFilterScriptExit): Wird ausgeführt wenn ein Filterscript deaktiviert wird.
- [OnGameModeInit](OnGameModeInit): Wird ausgeführt wenn ein Gamemode gestartet wird.
- [OnGameModeExit](OnGameModeExit): Wird ausgeführt wenn ein Gamemode beendet wird.
