---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: Acest callback este apelat atunci când un filterscript este inițializat (încărcat).
tags: ["filterscript"]
---

## Descriere

Acest callback este apelat atunci când un filterscript este inițializat (încărcat). Este apelat doar în interiorul filterscript-ului care începe.

## Returnări

Acest callback nu se ocupă de returnări.

## Exemple

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print("Filterscript-ul s-a incarcat !.");
    print("--------------------------------------\n");
    return 1;
}
```

## Related Functions
