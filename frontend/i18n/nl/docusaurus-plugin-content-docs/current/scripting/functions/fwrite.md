---
title: fwrite
sidebar_label: fwrite
description: Schrijf tekst naar een bestand.
tags: ["file management"]
---

## Beschrijving

Schrijf tekst naar een bestand.

| Naam           | Beschrijving                                 |
| -------------- | -------------------------------------------- |
| File:handle    | Handle van het bestand (van [fopen](fopen)). |
| const string[] | De te schrijven tekst.                       |

## Retourneert

De lengte van de geschreven string (integer).

## Voorbeeld

```pawn
new File:handle = fopen("file.txt", io_append);
if (handle)
{
    fwrite(handle, "This is a text.\r\n");
    fclose(handle);
}
```

## Gerelateerde Functies

- [fopen](fopen): Een bestand openen (lezen/schrijven).
- [fread](fread): Lees één regel uit een bestand.
