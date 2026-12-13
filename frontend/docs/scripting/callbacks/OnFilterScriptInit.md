---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: This callback is called when a filterscript is initialized (loaded).
tags: ["filterscript"]
---

## Description

This callback is called when a filterscript is **init**ialized (loaded). It is only called inside the filterscript which is starting.

## Returns

This callback does not handle returns.

## Examples

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print("The filterscript is loaded.");
    print("--------------------------------------\n");
    return 1;
}
```

## Related Callbacks

The following callbacks might be useful, as they're related to this callback in one way or another.

- [OnFilterScriptExit](OnFilterScriptExit): This callback is called when a filterscript is unloaded.
- [OnGameModeInit](OnGameModeInit): This callback is called when a gamemode starts.
- [OnGameModeExit](OnGameModeExit): This callback is called when a gamemode ends.
