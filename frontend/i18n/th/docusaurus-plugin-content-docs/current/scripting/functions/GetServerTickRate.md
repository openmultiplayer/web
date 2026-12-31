---
title: GetServerTickRate
sidebar_label: GetServerTickRate
description: Gets the tick rate (like FPS) of the server.
tags: ["server", "network monitoring"]
---

## คำอธิบาย

Gets the tick rate (like FPS) of the server.

## ส่งคืน

The server tick rate (per second). Returns 0 when the server is just started.

## ตัวอย่าง

```pawn
printf("The current server tick rate is: %i", GetServerTickRate());
```

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- GetNetworkStats: Gets the servers networkstats and saves it into a string.
