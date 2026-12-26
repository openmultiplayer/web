---
title: OnFilterScriptExit
sidebar_label: OnFilterScriptExit
description: This callback is called when a filterscript is unloaded.
tags: ["filterscript"]
---

## Description

Ang callback na ito ay natatawag kapag ang filterscript ay in-unload sa server.

## Returns

Hindi nag rereturn ang callback na ito.

## Examples

```pawn
public OnFilterScriptExit()
{
    print("\n--------------------------------------");
    print(" My filterscript unloaded");
    print("--------------------------------------\n");
    return 1;
}
```

## Mga Kaugnay na Functions
