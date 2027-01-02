---
title: CreatePickup
sidebar_label: CreatePickup
description: Fungsi ini melakukan hal yang sama persis seperti AddStaticPickup, kecuali ia mengembalikan ID pengambilan.
tags: ["pickup"]
---

## Deskripsi

Fungsi ini melakukan sama persis dengan AddStaticPickup, kecuali ia mengembalikan ID pengembalian yang dapat digunakan untuk menghancurkannya setelah itu dilacak menggunakan [OnPlayerPickUpPickup](../callbacks/OnPlayerPickUpPickup).

| Nama                             | Deskripsi                                                                           |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| [model](../resources/pickupids)  | Model dari pickup                                                                   |
| [type](../resources/pickuptypes) | Tipe pickup. Menentukan bagaimana pickup merespon saat diambil.                     |
| Float:X                          | Membuat pickup di kordinat X.                                                       |
| Float:Y                          | Membuat pickup di kordinat Y.                                                       |
| Float:Z                          | Membuat pickup di kordinat Y                                                        |
| virtualworld                     | Virtual World dari pickup. Gunakan -1 untuk membuat pickup di seluruh Virtual World |

## Returns

ID pickup yang dibuat, **-1** saat gagal (batas maksimum pengambilan).

## Contoh

```pawn
new pickup; // Membuat variable untuk menyimpan pickup ID

public OnGameModeInit()
{
    pickup = CreatePickup(1242, 2, 1503.3359, 1432.3585, 10.1191, -1);
    // Membuat pickup armor dan menyimpan di ID 'pickup'
    return 1;
}

public OnPlayerPickUpPickup(playerid, pickupid)
{
    if (pickupid == pickup)
    {
        DestroyPickup(pickup); // Contoh penggunaan dari pickup ID.
        pickup = INVALID_PICKUP; // Variable pickup perlu diatur ulang untuk menghindari konflik kedepannya.
    }
    return 1;
}
```

## Perlu diketahui

:::note

- Satu-satunya pickup yang dapat diambil dari dalam kendaraan adalah **14** (kecuali pickup khusus seperti suap).
- Pickups ditunjukan, dan dapat diambil oleh semua pemain.
- Ada kemungkinan jika [DestroyPickup](DestroyPickup) digunakan saat pickup diambil, lebih dari satu pemain dapat mengambil pickup, karena lag. Ini dapat dielakan melalui penggunaan variabel.
- Jenis pickup tertentu datang dengan 'respons otomatis', misalnya menggunakan model M4 di pickup akan secara otomatis memberikan pemain senjata dan beberapa amunisi.

:::

:::tip

Untuk pickup yang sepenuhnya scripted, tipe 1 harus digunakan.

:::

:::warning

**Bug yang diketahui:** Pickups yang mempunyai X atau Y kurang dari -4096.0 atau lebih besar dari 4096.0 tidak akan muncul dan tidak akan memicu [OnPlayerPickUpPickup](../callbacks/OnPlayerPickUpPickup) salah satu.

:::

## Fungsi Terkait

- [AddStaticPickup](AddStaticPickup): Menambahkan Static Pickup.
- [DestroyPickup](DestroyPickup): Menghancurkan Pickup.
- [OnPlayerPickUpPickup](../callbacks/OnPlayerPickUpPickup): Memanggil ketika pemain mengambil pickup.
