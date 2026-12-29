---
title: AddMenuItem
sidebar_label: AddMenuItem
description: Belirli bir menüye öğe ekler.
tags: ["menu"]
---

## Açıklama

Belirli bir menüye öğe ekler.

| İsim          | Açıklama                       |
| ------------- | ------------------------------ |
| Menu:menuid   | Öğe eklemek için menü kimliği. |
| column        | Öğenin ekleneceği sütun.       |
| const title[] | Yeni menü öğesinin başlığı.    |

## Çalışınca Vereceği Sonuçlar

Bu öğenin eklendiği satırın dizini.

## Örnekler

```pawn
new Menu:examplemenu;

public OnGameModeInit()
{
    examplemenu = CreateMenu("Your Menu", 2, 200.0, 100.0, 150.0, 150.0);
    AddMenuItem(examplemenu, 0, "item 1");
    AddMenuItem(examplemenu, 0, "item 2");
    return 1;
}
```

## Bilmekte fayda var

:::warning

Geçersiz bir menü kimliği geçtiğinde çöker.

:::

:::note

- Menü başına yalnızca 12 öğe olabilir (13. Sütun adı üstbilgisinin sağ tarafına gider (renkli), 14. Ve üstü hiç görüntülenmez).
- Yalnızca 2 sütun (0 ve 1) kullanabilirsiniz.
- Bir öğe başına yalnızca 8 renk kodu ekleyebilirsiniz (`~r~`, `~g~` vb.).
- Menü öğesinin maksimum uzunluğu 31 simgedir.

:::

## Bağlantılı Fonksiyonlar

- [CreateMenu](CreateMenu): Menü oluşturmak.
- [SetMenuColumnHeader](SetMenuColumnHeader): Menüdeki sütunlardan birinin başlığını ayarlayın.
- [DestroyMenu](DestroyMenu): Menüyü yok et.

## Bağlantılı Geri Çağırmalar

- [OnPlayerSelectedMenuRow](../callbacks/OnPlayerSelectedMenuRow): Oynatıcı menüde bir satır seçtiğinde çağrılır.
- [OnPlayerExitedMenu](../callbacks/OnPlayerExitedMenu): Oynatıcı menüden çıktığında çağırılır.
