---
title: OnPlayerObjectMoved
sidebar_label: OnPlayerObjectMoved
description: Callback ini dipanggil ketika objek pemain dipindahkan setelah MovePlayerObject (ketika berhenti bergerak).
tags: ["player", "object", "playerobject"]
---

## Deskripsi

Callback ini dipanggil ketika objek pemain dipindahkan setelah MovePlayerObject (ketika berhenti bergerak).

| Nama     | Deskripsi                        |
| -------- | -------------------------------- |
| playerid | ID pemain yang ditugaskan        |
| objectid | ID objek pemain yang dipindahkan |

## Returns

Callback ini tidak mengelola pengembalian nilai.

Selalu terpanggil pertama di filterscript.

## Contoh

```pawn
public OnPlayerObjectMoved(playerid, objectid)
{
    printf("Player object moved: objectid: %d playerid: %d", objectid, playerid);
    return 1;
}
```

## Perlu diketahui

:::note

Callback ini juga bisa dipanggil untuk NPC.

:::

## Fungsi Terkait

- [MovePlayerObject](../functions/MovePlayerObject): Memindahkan objek pemain
- [IsPlayerObjectMoving](../functions/IsPlayerObjectMoving): Memeriksa apakah objek pemain bergerak
- [StopPlayerObject](../functions/StopPlayerObject): Menghentikan objek pemain agar tidak bergerak
- [CreatePlayerObject](../functions/CreatePlayerObject): Membuat sebuah objek untuk satu pemain
- [DestroyPlayerObject](../functions/DestroyPlayerObject): Menghancurkan objek pemain
