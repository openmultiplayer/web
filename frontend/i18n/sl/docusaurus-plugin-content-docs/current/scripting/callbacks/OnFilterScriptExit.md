---
title: OnFilterScriptExit
sidebar_label: OnFilterScriptExit
description: Ta "callback" imenuje se, ko je "filterscript" ustavil.
tags: ["filterscript"]
---

## Opis

Ta "callback" imenuje se, ko je "filterscript" ustavil. Kliče se samo znotraj "filterscript" v katerem se ustavil.

## Returns

Ta "callback" se ne obdeluje (return).

## Primeri

```pawn
public OnFilterScriptExit()
{
    print("\n--------------------------------------");
    print(" Moj filterscript se ustavil");
    print("--------------------------------------\n");
    return 1;
}
```

## Povezane Funkcijo
