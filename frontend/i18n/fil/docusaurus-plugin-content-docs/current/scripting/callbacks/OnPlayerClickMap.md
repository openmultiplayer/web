---
title: OnPlayerClickMap
sidebar_label: OnPlayerClickMap
description: OnPlayerClickMap is called when a player places a target/waypoint on the pause menu map (by right-clicking).
tags: ["player"]
---

## Deskripsyon

Ang OnPlayerClickMap ay itinatawag kapag ang player ay naglagay ng isang target o waypoint sa kanyang pause menu map. (Sa pag right-click)

| Pangalan | Deskripsyon                                                                         |
| -------- | ----------------------------------------------------------------------------------- |
| playerid | Ang ID ng player na naglagay ng target o waypoint                                   |
| Float:fX | Ang X float coordinate kung saan pumindot ang player.                               |
| Float:fY | Ang Y float coordinate kung saan pumindot ang player.                               |
| Float:fZ | Ang Z float coordinate kung saan pumindot ang player. (inaccurate - see note below) |

## Returns

**1** - Pinipigilan ang ibang filterscript na tanggapin itong callback.

**0** - Ipinapahiwatig na ang callback na ito ay ipapasa sa ibang filterscript.

Ito ay palaging itinatawag una sa mga gamemode.

## Mga Halimbawa

```pawn
public OnPlayerClickMap(playerid, Float:fX, Float:fY, Float:fZ)
{
    SetPlayerPosFindZ(playerid, fX, fY, fZ);
    return 1;
}
```

## Mabuting malaman

:::note

- Sabi nga sa pangalan ng callback, ito ay itinatawag lang kapag ang player ay nag right click upang mag mark sa kanilang mapa, at hindi sa pagpindot ng key.
- Ang Z value na irereturn ay magiging 0 (invalid) kapag ang area na ipinindot ng player ay malayo sa kanila; gamitin ang [MapAndreas](https://github.com/philip1337/samp-plugin-mapandreas) o [ColAndreas](https://github.com/Pottus/ColAndreas) na plugin upang makakuha ng mas tumpak na Z coordinate.

:::

## Mga Kaugnay na Functions
