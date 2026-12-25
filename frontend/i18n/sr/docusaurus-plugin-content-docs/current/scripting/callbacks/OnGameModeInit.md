---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Ова повратна функција се активира када се гамемоде покрене.
tags: ["gamemode"]
---

## Опис

Ова повратна функција се активира када се гамемоде покрене.

## Враћа

Ова повратна функција не враћа ништа.

Увек се позива прва у гамемод-у.

## Примери

```pawn
public OnGameModeInit()
{
    print("Gamemode pokrenut!");
    return 1;
}
```

## Добро је знати

:::tip

Ова функција се такође може користити у филтер скрипти да детектује ако се гамемод промени помоћу RCON команди као што су changemodе или gmx, јер промена гамемода-а не учитава филтер скрипте поново.

:::

## Повезане повртане функције

Следеће повратне функције могу бити корисне, јер су на неки начин повезане са овом повратном функцијом.

- [OnGameModeExit](OnGameModeExit): This callback is called when a gamemode ends.
- [OnFilterScriptInit](OnFilterScriptInit): This callback is called when a filterscript is loaded.
- [OnFilterScriptExit](OnFilterScriptExit): This callback is called when a filterscript is unloaded.
