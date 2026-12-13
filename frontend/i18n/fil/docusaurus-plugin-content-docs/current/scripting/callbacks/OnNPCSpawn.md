---
title: OnNPCSpawn
sidebar_label: OnNPCSpawn
description: Tinatawag ang callback na ito kapag nagkaroon ng NPC.
tags: ["npc"]
---

## Description

Tinatawag ang callback na ito kapag nagkaroon ng NPC.

## Returns

Hindi nag rereturn ang callback na ito.

## Examples

```pawn
public OnNPCSpawn()
{
    print("NPC spawned");
    SendChat("Hello World. I'm a bot.");
    return 1;
}
```

## Related Callbacks

- [OnPlayerSpawn](OnPlayerSpawn): Tinatawag kapag nag-spawn ang isang manlalaro.
