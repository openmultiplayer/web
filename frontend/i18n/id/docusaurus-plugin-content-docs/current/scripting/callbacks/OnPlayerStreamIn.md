---
title: OnPlayerStreamIn
sidebar_label: OnPlayerStreamIn
description: Callback ini akan terpanggil ketika pemain lain berada di jangkauan stream dari klien pemain.
tags: ["player"]
---

## Deskripsi

Callback ini akan terpanggil ketika pemain lain berada di jangkauan stream dari klien pemain.

| Nama        | Deskripsi                                                             |
| ----------- | --------------------------------------------------------------------- |
| playerid    | ID dari pemain lain yang berada dalam jangakauan stream klien pemain. |
| forplayerid | ID dari pemain yang berada di jangkauan stream pemain lain.           |

## Returns

Callback ini tidak mengelola pengembalian nilai.

Ini akan selalu terpanggil pertama di filterscripts

## Contoh

```pawn
public OnPlayerStreamIn(playerid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "Player %d berada di sekitarmu.", playerid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## Perlu diketahui

:::note

Callback ini akan terpanggil juga oleh NPC.

:::

## Fungsi Terkait
