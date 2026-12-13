---
title: OnNPCSpawn
sidebar_label: OnNPCSpawn
description: Ce rappel est appelé lorsqu'un PNJ apparaît.
tags: ["npc"]
---

## Description

Ce rappel est appelé lorsqu'un PNJ apparaît.

## Valeur de retour

Ce rappel ne gère pas les retours.

## Exemples

```pawn
public OnNPCSpawn()
{
    print("PNJ apparu");
    SendChat("Bonjour tout le monde. Je suis un bot.");
    return 1;
}
```

## Callbacks connexes

- [OnPlayerSpawn](OnPlayerSpawn): Appelée lorsqu'un joueur spawn (apparaît).
