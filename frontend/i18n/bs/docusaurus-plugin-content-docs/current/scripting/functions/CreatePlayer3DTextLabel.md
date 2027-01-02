---
title: CreatePlayer3DTextLabel
sidebar_label: CreatePlayer3DTextLabel
description: Kreira 3D Text Label samo za jednog određenog igrača.
tags: ["player", "3dtextlabel"]
---

## Deskripcija

Kreira 3D Text Label samo za jednog određenog igrača.

| Ime                | Deskripcija                                                                     |
| ------------------ | ------------------------------------------------------------------------------- |
| playerid           | Igrač koji bi trebao vidjeti novokreirani 3D Text Label.                        |
| text[]             | Tekst za prikazati.                                                             |
| color              | Boja teksta.                                                                    |
| Float:x            | X kordinata (ili pomak ako je priložen)                                         |
| Float:y            | Y kordinata (ili pomak ako je priložen)                                         |
| Float:z            | Z kordinata (ili pomak ako je priložen)                                         |
| Float:DrawDistance | Udaljenost od mjesta na kojem možete vidjeti 3D text label                      |
| attachedplayer     | Igrač za kojeg žeite prikvačiti 3D text label. (Ako nema: `INVALID_PLAYER_ID`)  |
| attachedvehicle    | Vozilo za koje žeite prikvačiti 3D text label. (Ako nema: `INVALID_VEHICLE_ID`) |
| bool:testLOS       | 0/1 Testirajte vidokrug tako da se ovaj tekst ne može vidjeti kroz objekte      |

## Returns

ID novokreiranog 3D Text Labela, ili `INVALID_PLAYER_3DTEXT_ID` ako je dostignut **Player** 3D Text Label limit (`MAX_3DTEXT_PLAYER`).

## Primjeri

```pawn
if (strcmp(cmd, "/playerlabel", true) == 0)
{
    new
        PlayerText3D: playerTextId,
        Float: X, Float: Y, Float: Z;

    GetPlayerPos(playerid, X, Y, Z);
    playerTextId = CreatePlayer3DTextLabel(playerid, "Cao\nja sam na tvojoj poziciji", 0x008080FF, X, Y, Z, 40.0);
    return 1;
}
```

## Dobro je znati

:::note

`DrawDistance` se čini da je mnogo manja prilikom spectateanja

:::

:::tip

Upotrijebite ugrađivanje boja za više boja u tekstu.

:::

:::warning

Ako je `text[]` prazan, server/clients pored teksta če možda crashati! (Ispravljeno u open.mp)

:::

## Srodne Funkcije

- [Create3DTextLabel](Create3DTextLabel): Kreiraj 3D text label.
- [Delete3DTextLabel](Delete3DTextLabel): Obriši 3D text label.
- [Attach3DTextLabelToPlayer](Attach3DTextLabelToPlayer): Prikvači 3D text label za igrača.
- [Attach3DTextLabelToVehicle](Attach3DTextLabelToVehicle): Prikvači 3D text label za vozilo.
- [Update3DTextLabelText](Update3DTextLabelText): Promijeni tekst 3D text labela.
- [DeletePlayer3DTextLabel](DeletePlayer3DTextLabel): Obriši igračev 3D text label.
- [UpdatePlayer3DTextLabelText](UpdatePlayer3DTextLabelText): Promijeni tekst igračevog 3D text labela.
