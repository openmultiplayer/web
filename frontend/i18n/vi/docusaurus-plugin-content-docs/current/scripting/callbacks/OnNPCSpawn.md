---
title: OnNPCSpawn
sidebar_label: OnNPCSpawn
description: Callback này được gọi khi một NPC được sinh ra.
tags: ["npc"]
---

## Mô Tả

Callback này được gọi khi một NPC được sinh ra.

## Trả Về

Callback này không xử lý các giá trị trả về.

## Ví Dụ

```pawn
public OnNPCSpawn()
{
    print("NPC đã được sinh ra");
    SendChat("Chào thế giới. Tôi là một bot.");
    return 1;
}
```

## Các Callback Liên Quan

- [OnPlayerSpawn](OnPlayerSpawn): Callback này được gọi khi người chơi xuất hiện.
