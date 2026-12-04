---
title: GetGravity
sidebar_label: GetGravity
description: 获取当前服务器的全局重力值。
tags: ["world", "gravity"]
---

## 描述

获取当前服务器的全局[重力](SetGravity)值。

## 返回值

当前设置的重力值（浮点数）。

## 示例代码

**SA-MP 服务器示例：**

```pawn
#include <a_samp>

#if !defined GetGravity
    native Float:GetGravity();
#endif

public OnGameModeInit()
{
    printf("当前重力值：%f", GetGravity());  // 输出浮点型重力值
    return 1;
}
```

**open.mp 服务器示例：**

```pawn
#include <open.mp>

public OnGameModeInit()
{
    printf("当前重力值：%f", GetGravity());  // 直接调用函数获取重力值
    return 1;
}
```

## 值得了解

:::warning

在 SA-MP 服务器中，此函数默认未定义。需在包含 a_samp.inc 后添加 'native Float:GetGravity();' 声明方可使用。

:::

## 相关函数

- [SetGravity](SetGravity): 设置全局重力值
- [GetPlayerGravity](GetPlayerGravity): 获取玩家个体重力值
