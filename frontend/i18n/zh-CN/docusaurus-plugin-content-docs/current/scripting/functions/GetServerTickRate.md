---
title: GetServerTickRate
sidebar_label: GetServerTickRate
description: 获取服务器的 Tick 速率（类似 FPS）
tags: ["server", "network monitoring"]
---

## 描述

获取服务器当前的 Tick 运行速率（即每秒逻辑更新次数）

## 返回值

服务器 tick 速率（每秒）。服务器刚启动时返回 0。

## 示例代码

```pawn
printf("当前服务器Tick速率为：%i", GetServerTickRate());
```

## 相关函数

- [GetNetworkStats](GetNetworkStats): 获取服务器网络统计数据并存入字符串
