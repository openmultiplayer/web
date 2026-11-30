---
title: GetServerTickRate
sidebar_label: GetServerTickRate
description: Gets the tick rate (like FPS) of the server.
tags: ["server", "network monitoring"]
---

## Description

Gets the tick rate (like FPS) of the server.

## Returns

The server tick rate (per second). Returns 0 when the server is just started.

## Examples

```pawn
printf("The current server tick rate is: %i", GetServerTickRate());
```

## Related Functions

- [GetNetworkStats](GetNetworkStats): Gets the servers networkstats and saves it into a string.
