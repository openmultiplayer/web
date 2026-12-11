---
title: heapspace
sidebar_label: heapspace
description: 返回堆/栈内存的可用空间（单位：字节）。
tags: ["core"]
---

## 描述

返回当前堆/栈内存的可用空间（单位：字节）。

## 返回值

堆上的空闲字节数。栈和堆共享同一块内存区域，因此该值表示栈或堆剩余可用的字节数。

## 示例

```pawn
public OnGameModeInit()
{
    printf("堆内存空间：%i KB", heapspace() / 1024);
    return 1;
}
```
