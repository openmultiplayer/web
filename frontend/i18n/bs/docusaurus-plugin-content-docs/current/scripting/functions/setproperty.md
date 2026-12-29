---
title: setproperty
sidebar_label: setproperty
description: Dodaj novu imovinu ili promijeni već postojeću.
tags: ["core", "property"]
---

## Deskripcija

Dodaj novu imovinu ili promijeni već postojeću.

| Ime            | Deskripcija                                                                                                                                         |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| id             | [Virtualna mašina](https://en.wikipedia.org/wiki/Virtual_machine) za upotrebu, trebali biste zadržati ovu nulu.                                     |
| const name[]   | Koristi se u kombinaciji s _vrijednošću_ prilikom pohrane cijelih brojeva; nemojte koristiti ovo ako želite pohraniti niz.                          |
| value          | Cjelobrojna vrijednost za pohraniti **ili** jedinstveni ID imovine ako pohranjujemo string. Upotrijebite hash-funkciju za izračunavanje iz stringa. |
| const string[] | Vrijednost svojstva, kao string. Ne koristite ovo ako želite pohraniti cijeli broj.                                                                 |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
setproperty(.name = "MyInteger", .value = 42);

new value = getproperty(.name = "MyInteger");
printf("Vrijednost koja je sacuvana: %d", value);
```

```pawn
setproperty(0, "", 123984334, ":)");

new value[4];
getproperty(0, "", 123984334, value);
strunpack(value, value, sizeof(value)); // Prvo moramo da otpakujemo string
print(value);

// Ispisati će :)
```

```pawn
setproperty(.value = 123984334, .string = ":)");

// Ostalo je isto kao i gore.
```

## Dobro je znati

:::tip

Preporučljivo je da koristite PVars/SVars ili [GVar plugin](https://github.com/samp-incognito/samp-gvar-plugin) umjesto ovih native-a zbog njihove brzine (spori su).

:::

## Srodne Funkcije

- [getproperty](getproperty): Dobij vrijednost imovine.
- [deleteproperty](deleteproperty): Obriši imovinu.
- [existproperty](existproperty): Provjeri da li imovina postoji.
