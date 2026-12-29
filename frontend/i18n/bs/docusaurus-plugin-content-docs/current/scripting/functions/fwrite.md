---
title: fwrite
sidebar_label: fwrite
description: Napišite tekst u datoteku.
tags: ["file management"]
---

## Deskripcija

Napišite tekst u datoteku.

| Ime            | Deskripcija                                                  |
| -------------- | ------------------------------------------------------------ |
| File:handle    | Upravitelj datoteke za upotrebu, otvorila je [fopen](fopen). |
| const string[] | String za upisati u fajl.                                    |

## Returns

Duljina zapisanog niza kao cijeli broj.

## Primjeri

```pawn
// Otvorite "file.txt" u "write only" načinu (samo pisanje)
new File:handle = fopen("file.txt", io_write);

// Provjeri da li je fajl/datoteka otvoren/a
if (handle)
{
    // Uspješno

    // Upiši "I just wrote here!" u ovaj fajl
    fwrite(handle, "I just wrote here!");

    // Zatvori fajl/datoteku
    fclose(handle);
}
else
{
    // Error
    print("Nesupješno otvaranje file \"file.txt\".");
}
```

```pawn
// Otvorite "file.txt" u "read and write" načinu (čitanje i pisanje)
new File:handle = fopen("file.txt"),

    // Inicijalizirajte "buf"
    buf[128];

// Provjeri da li je fajl/datoteka otvoren/a
if (handle)
{
    // Uspješno

    // Čitajte cijelu datoteku
    while (fread(handle, buf)) print(buf);

    // Postavite pokazivač datoteke na prvi bajt
    fseek(handle, _, seek_begin);

    // Upiši "I just wrote here!" u ovaj fajl
    fwrite(handle, "I just wrote here!");

    // Zatvori fajl/datoteku
    fclose(handle);
}
else
{
    // Error
    print("The file \"file.txt\" does not exists, or can't be opened.");
}
```

```pawn
// Otvorite "file.txt" u "append only" načinu (samo dodavanje)
new File:handle = fopen("file.txt", io_append);

// Provjeri da li je fajl/datoteka otvoren/a
if (handle)
{
    // Uspješno

    // Dodati "This is a text.\r\n"
    fwrite(handle, "This is a test.\r\n");

    // Zatvori fajl/datoteku
    fclose(handle);
}
else
{
    // Error
    print("Nesupješno otvaranje file \"file.txt\".");
}
```

## Dobro je znati

:::note

Ova funkcija zapisuje u datoteku u [UTF-8](https://en.wikipedia.org/wiki/UTF-8), koja ne podržava neke simbole lokaliziranog jezika.

:::

:::warning

Korištenje **nevaljanog upravitelja** srušit će vaš server! Nabavite **važeći upravitelj** pomoću [fopen](fopen) ili [ftemp](ftemp).

:::

## Srodne Funkcije

- [fopen](fopen): Otvori fajl/datoteku.
- [fclose](fclose): Zatvori fajl/datoteku.
- [ftemp](ftemp): Stvorite privremeni tok fajlova/datoteka.
- [fremove](fremove): Uklonite fajl/datoteku.
- [fwrite](fwrite): Piši u fajl/datoteku.
- [fread](fread): Čitaj fajl/datoteku.
- [fputchar](fputchar): Stavite znak u fajl/datoteku.
- [fgetchar](fgetchar): Dobijte znak iz fajla/datoteke.
- [fblockwrite](fblockwrite): Zapišite blokove podataka u fajl/datoteku.
- [fblockread](fblockread): Očitavanje blokova podataka iz fajla/datoteke.
- [fseek](fseek): Skoči na određeni znak u fajlu/datoteci.
- [flength](flength): Nabavite dužinu fajla/datoteke.
- [fexist](fexist): Provjeri da li datoteka postoji.
- [fmatch](fmatch): Provjeri podudaraju li se uzorci s nazivom datoteke.
