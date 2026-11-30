---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: Ова повратна функција се позива када се филтер скрипта иницијализује (учита).
tags: ["filterscript"]
---

## Опис

Ова повратна функција се позива када се филтер скрипта иницијализује (учита). Позива се само унутар филтер скрипте која се покреће.

## Примери

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print("Ova filterskripta je ucitana.");
    print("--------------------------------------\n");
    return 1;
}
```

## Повезане повратне функције

Следеће повратне функције могу бити корисне, јер су на неки начин повезане са овом повратном функцијом.

- [OnFilterScriptExit](OnFilterScriptExit): Ова повратна функција се позива када се филтер скрипта искључи.
- [OnGameModeInit](OnGameModeInit): Ова повратна функција се позива када се gamemode покрене.
- [OnGameModeExit](OnGameModeExit): Ова повратна функција се позива када се gamemode заврши.
