---
title: OnGameModeInit
sidebar_label: OnGameModeInit
description: Callback ini terpanggil ketika memuat gamemode.
tags: ["gamemode"]
---

## Deskripsi

Callback ini akan terpanggil ketika sebuah gamemode dimuat.

## Returns

Callback ini tidak mengelola pengembalian nilai.

Selalu terpanggil pertama di gamemode.

## Contoh

```pawn
public OnGameModeInit()
{
    print("Mode Game berhasil dimuat");
    return 1;
}
```

## Perlu diketahui

:::tip

Fungsi ini dapat digunakan dalam sebuah filterscript untuk mendeteksi apakah sebuah gamemode berubah dengan [perintah RCON](../../server/ControllingServer#perintah-rcon) seperti changemode atau gmx, sebagaimana gamemode tidak dapat memuat ulang filterscript.

:::

## Fungsi Terkait
