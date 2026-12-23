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
public OnNPCSpawn(npcid)
{
    print("PNJ apparu");
    return 1;
}
```

## Callbacks connexes

- [OnPlayerSpawn](OnPlayerSpawn): Appelée lorsqu'un joueur spawn (apparaît).
