---
title: AddSimpleModel
sidebar_label: AddSimpleModel
description: Menambahkan sebuah simpel objek model untuk diunggah.
tags: ["custom model", "simple model"]
---

<VersionWarn version='SA-MP 0.3.DL R1' />

## Description

Menambahkan model simpel kustom objek diunggah. Model file bawaanya terletak pada folder `Documents\GTA San Andreas User Files\SAMP\cache` milik player bernama IP dan PORT dalam bentuk nama [CRC](https://en.wikipedia.org/wiki/Cyclic_redundancy_check).

| Name         | Description                                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| virtualworld | Virtual world ID untuk membuat model tersedia. Gunakan -1 untuk semua world.                                                                         |
| baseid       | Basis [object model ID](https://models.open.mp/?cat=objects) untuk digunakan (object original akan digunakan jika download gagal).                   |
| newid        | Object model ID baru berkisar dari -1000 ke -30000 (29000 slots) digunakan nanti dengan CreateObject atau Create PlayerObject                        |
| dffname      | Nama dari **.dff** model file collision berlokasi di `models` server folder secara bawaan ([artpath setting](../../server/server.cfg#model-kustom)). |
| txdname      | Nama dari **.txd** model tekstur file berlokasi di `models` server secara bawaan ([artpath setting](../../server/server.cfg#model-kustom)).          |

## Returns

**1**: Function berhasil dijalankan.

**0**: Function gagal dijalankan

## Examples

```pawn
public OnGameModeInit()
{
    AddSimpleModel(-1, 19379, -2000, "wallzzz.dff", "wallzzz.txd");
    return 1;
}
```

## Perlu diketahui

:::note

- **useartwork** harus diaktifkan terlebih dahulu dalam pengaturan server agar dapat berfungsi.
- Ketika `virtualworld` diatur, model akan didownload setelah player memasuki world tertentu

:::

:::warning

Saat ini tidak ada batasan kapan Anda dapat memanggil fungsi ini, tetapi perhatikan bahwa jika Anda tidak memanggilnya di dalam [OnFilterScriptInit](../callbacks/OnFilterScriptInit)/[OnGameModeInit](../callbacks/OnGameModeInit), Anda berisiko bahwa beberapa player, yang sudah ada di server, mungkin belum mendownload modelnya.

:::

## Related Functions

- [OnPlayerFinishedDownloading](../callbacks/OnPlayerFinishedDownloading): Dipanggil jika player sudah mendownload custom models.
