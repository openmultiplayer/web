---
title: GetServerTickRate
sidebar_label: GetServerTickRate
description: 获取服务器的 Tick 速率（类似 FPS）
tags: ["server", "network monitoring"]
---

## 描述

获取服务器当前的 Tick 运行速率（即每秒逻辑更新次数）

## 示例代码

```pawn
printf("当前服务器Tick速率为：%i", GetServerTickRate());
```

## 相关函数

- [GetNetworkStats](GetNetworkStats): 获取服务器网络状态并保存到字符串
