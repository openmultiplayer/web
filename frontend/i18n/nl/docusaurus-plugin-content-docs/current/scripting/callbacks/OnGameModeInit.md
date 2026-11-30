---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Deze callback wordt getriggerd wanneer de gamemode start.
tags: ["gamemode"]
---

## Beschrijving

Deze callback wordt getriggerd wanneer de gamemode start.

## Returns

Deze callback behandelt geen returns.

Wordt altijd als eerste aangeroepen in gamemode.

## Voorbeelden

```pawn
public OnGameModeInit()
{
    print("Gamemode started!");
    return 1;
}
```

## Goed om te weten

:::tip

Deze functie kan ook gebruikt worden in een filterscript om te detecteren of de gamemode verandert met [RCON commands](../../server/ControllingServer#rcon-commands) zoals changemode of gmx, omdat het veranderen van de gamemode een filterscript niet herlaadt.

:::

## Gerelateerde Callbacks

De volgende callbacks kunnen nuttig zijn, omdat ze gerelateerd zijn aan deze callback.

- [OnGameModeExit](OnGameModeExit): Deze callback wordt aangeroepen wanneer een gamemode eindigt.
- [OnFilterScriptInit](OnFilterScriptInit): Deze callback wordt aangeroepen wanneer een filterscript wordt geladen.
- [OnFilterScriptExit](OnFilterScriptExit): Deze callback wordt aangeroepen wanneer een filterscript wordt uitgezet.
