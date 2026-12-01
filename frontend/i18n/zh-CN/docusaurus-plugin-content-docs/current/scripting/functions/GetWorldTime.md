---
title: GetWorldTime
sidebar_label: GetWorldTime
description: 获取当前世界时间。
tags: ["worldtime"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取当前的世界时间。

## 示例

```pawn
SetWorldTime(12);

printf("当前世界时间：%d", GetWorldTime());
// 输出将为"当前世界时间：12"
```

## 相关函数

- [SetWorldTime](SetWorldTime): 将所有玩家的世界时间设置为指定小时
- [SetPlayerTime](SetPlayerTime): 设置玩家时间
