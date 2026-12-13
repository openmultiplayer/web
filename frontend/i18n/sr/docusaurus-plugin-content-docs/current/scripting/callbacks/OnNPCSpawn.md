---
title: OnNPCSpawn
sidebar_label: OnNPCSpawn
description: Ова повратна функција се позива када се NPC појави.
tags: ["npc"]
---

## Опис

Ова повратна функција се позива када се NPC појави.

## Враћа

Ова функција не обрађује повратне вредности.

## Пример

```pawn
public OnNPCSpawn()
{
    print("NPC spawned");
    SendChat("Hello World. I'm a bot.");
    return 1;
}
```

## Повезане повратне функције

- [OnPlayerSpawn](OnPlayerSpawn): Ова повратна функција се позива када играч спавнује.
