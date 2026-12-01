---
title: GetActors
sidebar_label: GetActors
description: 获取服务器上已创建的演员ID数组。
tags: ["actor"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取服务器上已创建的演员 ID 数组。

| 参数     | 说明                                  |
| -------- | ------------------------------------- |
| actors[] | 数组变量（引用传递），用于存储演员 ID |
| size     | 数组的容量长度                        |

## 返回值

返回数组中存储的演员数量。

## 示例代码

```pawn
new actors[MAX_ACTORS];

GetActors(actors, sizeof(actors));
// `actors`数组现在包含已创建的演员ID，例如 {0, 1, 2, 3, 4, ...}
```

## 相关函数

- [GetPlayers](GetPlayers): 获取当前在线玩家的 ID 数组
- [GetVehicles](GetVehicles): 获取已创建载具的 ID 数组
