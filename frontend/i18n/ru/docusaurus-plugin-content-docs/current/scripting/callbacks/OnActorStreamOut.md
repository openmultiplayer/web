---
title: OnActorStreamOut
sidebar_label: OnActorStreamOut
description: Этот коллбэк вызывается, когда актёр пропадает из зоны стрима клиента.
tags: ["actor"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## Описание

Этот коллбэк вызывается, когда актёр пропадает из зоны стрима клиента.

| Аргумент    | Описание                                          |
| ----------- | ------------------------------------------------- |
| actorid     | ID актёра, который пропал из зоны стрима клиента. |
| forplayerid | ID игрока, чью зону стрима покинул актёр.         |

## Результат

Сервер игнорирует возвращаемое значение. Сначала коллбэк вызывается в фильтрскриптах.

## Пример

```pawn
public OnActorStreamOut(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Актёр %d пропал из вашей зоны стрима.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Полезно знать

<NoteNPCCallbacks />

## Связанные коллбэки

- [OnActorStreamIn](OnActorStreamIn): Вызывается, когда актёр попадает в зону стрима клиента.
- [OnPlayerStreamOut](OnPlayerStreamOut): Вызывается, когда игрок пропадает из зоны стрима другого игрока.
