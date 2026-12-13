---
title: OnNPCSpawn
sidebar_label: OnNPCSpawn
description: Deze callback wordt aangeroepen wanneer een NPC spawnt.
tags: ["npc"]
---

## Beschrijving

Deze callback wordt aangeroepen wanneer een NPC spawnt.

## Returns

Deze callback behandelt geen returns.

## Voorbeelden

```pawn
public OnNPCSpawn()
{
    print("NPC spawned");
    SendChat("Hello World. I'm a bot.");
    return 1;
}
```

## Gerelateerde Callbacks

- [OnPlayerSpawn](OnPlayerSpawn): Deze callback wordt aangeroepen wanneer een speler spawnt.
