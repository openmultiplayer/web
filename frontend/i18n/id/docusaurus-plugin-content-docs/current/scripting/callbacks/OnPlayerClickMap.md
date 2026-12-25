---
title: OnPlayerClickMap
sidebar_label: OnPlayerClickMap
description: OnPlayerClickMap akan terpanggil ketika pemain menaruh target/waypoint saat jeda map menu (dengan cara klik kanan).
tags: ["player"]
---

## Deskripsi

OnPlayerClickMap akan terpanggil ketika pemain menaruh target/waypoint saat jeda map menu (dengan cara klik kanan).

| Nama     | Deskripsi                                                                        |
| -------- | -------------------------------------------------------------------------------- |
| playerid | ID dari pemain yang menaruh target/waypoint                                      |
| Float:fX | Koordinasi float X dimana pemain mengklik                                        |
| Float:fY | Koordinasi float Y dimana pemain mengklik                                        |
| Float:fZ | Koordinasi float Z dimana pemain mengklik (tidak akurat - lihat catatan dibawah) |

## Returns

**1** - Akan melarang filterscript lain untuk menerima callback ini.

**0** - Mengindikasikan bahwa callback ini akan dilanjutkan ke filtercript lain.

Selalu terpanggil pertama di filterscripts.

## Contoh

```pawn
public OnPlayerClickMap(playerid, Float:fX, Float:fY, Float:fZ)
{
    SetPlayerPosFindZ(playerid, fX, fY, fZ);
    return 1;
}
```

## Perlu diketahui

:::note

Nilai Z akan berubah menjadi 0 (invalid) jika sangat jauh dari pemain, gunakan [MapAndreas](https://github.com/philip1337/samp-plugin-mapandreas) plugin untuk mendapatkan koordinat Z yang akurat.

:::

## Fungsi Terkait
