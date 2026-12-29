---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: Callback ini akan terpanggil ketika gamemode sedang diinialisasi (dimuat).
tags: ["filterscript"]
---

## Deskripsi

Callback ini akan terpanggil ketika filterscript sedang diinialisasi (dimuat). Ini hanya terpanggil di dalam filterscript yang akan dimuat.

## Returns

Callback ini tidak mengelola pengembalian nilai.

## Contoh

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print(" Filterscript berhasil dimuat.");
    print("--------------------------------------\n");
    return 1;
}
```

## Fungsi Terkait
