---
title: AddMenuItem
sidebar_label: AddMenuItem
description: Добавляет элемент в меню.
tags: ["menu"]
---

## Описание

Добавляет элемент в меню.

| Параметр      | Описание                                       |
| ------------- | ---------------------------------------------- |
| Menu:menuid   | ID меню, в которое нужно добавить пункт.       |
| column        | Столбец, в который нужно добавить пункт (0-1). |
| const title[] | Название для нового пункта меню.               |

## Возвращаемые данные

Индекс строки, в которую добавлен пункт меню.

## Пример

```pawn
new Menu:gExampleMenu;

public OnGameModeInit()
{
    gExampleMenu = CreateMenu("Your Menu", 2, 200.0, 100.0, 150.0, 150.0);
    AddMenuItem(gExampleMenu, 0, "item 1");
    AddMenuItem(gExampleMenu, 0, "item 2");
    return 1;
}
```

## Полезно знать

:::warning

Вызывает краш при указании неверного menuid. (Исправлено в open.mp)

:::

:::note

- Можно иметь 12 элементов меню (13ый идёт наверх в название правого столбца (название имеет другой цвет), 14ый элемент и выше не будет показан вообще).
- Можно добавить только 2 столбца (0 и 1).
- Можно добавить 8 цветовых кодов для 1 элемента (`~r~`, `~g~` и др.).
- Максимальная длина текста пункта меню — 31 символ.

:::

## Связанные функции

- [CreateMenu](CreateMenu): Создание меню.
- [SetMenuColumnHeader](SetMenuColumnHeader): Устанавливает заголовок столбца.
- [DestroyMenu](DestroyMenu): Удаляет меню.

## Связанные автовызываемые функции

- [OnPlayerSelectedMenuRow](../callbacks/OnPlayerSelectedMenuRow): Вызывается, когда игрок выбрал строку в меню.
- [OnPlayerExitedMenu](../callbacks/OnPlayerExitedMenu): Вызывается, когда игрок закрыл меню.
