---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: This callback is called when a filterscript is initialized (loaded).
tags: ["filterscript"]
---

## Deskripsyon

Ang callback na ito ay natatawag kapag ang filterscript ay naload na sa server.

## Returns

Hindi nag rereturn ang callback na ito.

## Mga Halimbawa

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print("The filterscript is loaded.");
    print("--------------------------------------\n");
    return 1;
}
```

## Mga Kaugnay na Functions
