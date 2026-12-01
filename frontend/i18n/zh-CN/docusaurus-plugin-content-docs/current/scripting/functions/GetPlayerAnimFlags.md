---
title: GetPlayerAnimFlags
sidebar_label: GetPlayerAnimFlags
description: 获取玩家动画标志位
tags: ["player", "animation"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取玩家动画标志位。

| 参数     | 说明                        |
| -------- | --------------------------- |
| playerid | 需要获取动画标志位的玩家 ID |

## 返回值

以整型形式返回玩家动画标志位。

## 示例代码

```pawn
new flags = GetPlayerAnimFlags(playerid);
```

## 相关函数

- [ApplyAnimation](ApplyAnimation): 为玩家应用动画效果
