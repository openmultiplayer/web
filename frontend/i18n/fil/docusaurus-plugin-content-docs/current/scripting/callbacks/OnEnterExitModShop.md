---
title: OnEnterExitModShop
sidebar_label: OnEnterExitModShop
description: This callback is called when a player enters or exits a mod shop.
tags: ["player"]
---

## Deskripsyon

Ang callback na ito ay na cacall kapag ang player ay pumasok o umalis mula sa mod shop.

| Pangalan   | Deskripsyong                                                                         |
| ---------- | ------------------------------------------------------------------------------------ |
| playerid   | Ang ID ng player na pumasok o umalis ng mod shop                                     |
| enterexit  | **1** kapag ang player ay pumasok o **0** kapag ang player ay umalis mula sa modshop |
| interiorid | Ang Interior ID ng modshop na pinasukan ng player (0 kapag umaalis)                  |

## Returns

**0** - Pipigilan ang ibang mga filterscript na matanggap ang callback na ito.

**1** - Isinasaad na ang callback na ito ay ipapasa sa susunod na filterscript.

Lagi itong na cacall una sa mga filterscript.

## Mga Halimbawa

```pawn
public OnEnterExitModShop(playerid, enterexit, interiorid)
{
    if (enterexit == 0) // if enterexit == 0 kapag umaalis mula sa mod shop.
    {
        SendClientMessage(playerid, COLOR_WHITE, "Nice car! You have been taxed $100.");
        GivePlayerMoney(playerid, -100);
    }
    return 1;
}
```

## Mabuting malaman

:::warning

**Mga Kadalasang Bugs:** Nag bubungguan ang mga players kapag parehas na pumasok sa mod shop.

:::

## Mga Kaugnay na Functions

- [AddVehicleComponent](../functions/AddVehicleComponent): Maglagay ng component sa sasakyan.
