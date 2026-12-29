---
title: OnPlayerStreamOut
sidebar_label: OnPlayerStreamOut
description: Ова повратна функција се позива када се играч уклони из клијента неког другог играча.
tags: ["player"]
---

## Опис

Ова повратна функција се позива када се играч уклони из клијента неког другог играча.

| Име         | Опис                                               |
| ----------- | -------------------------------------------------- |
| playerid    | Играч који је уклоњен из стримовања.               |
| forplayerid | Играч који је уклонио другог играча из стримовања. |

## Враћа

Ова повратна функција не враћа било шта.

Увек се позива прва у филтер скрипти.

## Примери

```pawn
public OnPlayerStreamOut(playerid, forplayerid)
{
    new string[80];
    format(string, sizeof(string), "Your computer has just unloaded player ID %d", playerid);
    SendClientMessage(forplayerid, 0xFF0000FF, string);
    return 1;
}
```

## Добро је знати

<NoteNPCCallbacksSR />

:::warning

OnPlayerStreamOut се не позива за оба играча када се играч одвеже са сервера.

:::

## Повезане повратне функције

Следеће повратне функције могу бити корисне, јер су на неки начин повезане са овом повратном функцијом.

- [OnPlayerStreamIn](OnPlayerStreamIn): Ова повратна функција се позива када се играч стримује за другог играча.
- [OnActorStreamIn](OnActorStreamIn): Ова повратна функција се позива када играч стримује актора.
- [OnVehicleStreamIn](OnVehicleStreamIn): Ова повратна функција се позива када возило стримује за играча.
