---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: Ta "callback" imenuje se, ko je "filterscript" začne.
tags: ["filterscript"]
---

## Opis

Ta "callback" imenuje se, ko je "filterscript" začne.. Kliče se samo znotraj "filterscript" v katerem se začne.

## Returns

Ta "callback" se ne obdeluje (return).

## Primeri

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print(" Moj filterscript se začne");
    print("--------------------------------------\n");
    return 1;
}
```

## Povezane Funkcijo
