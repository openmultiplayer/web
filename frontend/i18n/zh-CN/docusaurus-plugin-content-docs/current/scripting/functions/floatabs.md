---
title: floatabs
sidebar_label: floatabs
description: 返回浮点数的绝对值。
tags: ["math", "floating-point"]
---

## 描述

返回指定浮点数的[绝对值](https://en.wikipedia.org/wiki/Absolute_value)。

| 参数        | 说明                   |
| ----------- | ---------------------- |
| Float:value | 要计算绝对值的浮点数值 |

## 返回值

浮点数的绝对值（以浮点数形式返回）

## 示例

```pawn
new Float:value;

value = floatabs(47.0); // 返回47.0

value = floatabs(-47.0); // 同样返回47.0
```
