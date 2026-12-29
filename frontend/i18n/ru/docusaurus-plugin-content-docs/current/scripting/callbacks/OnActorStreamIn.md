---
title: OnActorStreamIn
sidebar_label: OnActorStreamIn
description: Этот коллбэк вызывается, когда актёр попадает в зону стрима клиента.
tags: ["actor"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## Описание

Этот коллбэк вызывается, когда актёр попадает в зону стрима клиента.

| Аргумент    | Описание                                        |
| ----------- | ----------------------------------------------- |
| actorid     | ID актёра, который попал в зону стрима клиента. |
| forplayerid | ID игрока, в чью зону стрима вошёл актёр.       |

## Результат

Сервер игнорирует возвращаемое значение. Сначала коллбэк вызывается в фильтрскриптах.

## Пример

```pawn
public OnActorStreamIn(actorid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Актёр %d попал в вашу зону стрима.", actorid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Полезно знать

<NoteNPCCallbacks />

## Связанные коллбэки

- [OnActorStreamOut](OnActorStreamOut): Вызывается, когда актёр пропадает из зоны стрима клиента.
- [OnPlayerStreamIn](OnPlayerStreamIn): Вызывается, когда игрок попадает в зону стрима другого игрока.
