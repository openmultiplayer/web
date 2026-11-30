---
title: floatsqroot
sidebar_label: floatsqroot
description: 计算指定浮点数的平方根。
tags: ["math", "floating-point"]
---

## 描述

计算指定浮点数的[平方根](https://en.wikipedia.org/wiki/Square_root)。

| 参数        | 说明                     |
| ----------- | ------------------------ |
| Float:value | 需要计算平方根的浮点数值 |

## 返回值

输入值的平方根（以浮点数形式返回）

## 示例

```pawn
new Float:sqroot = floatsqroot(25.0); // 返回5.0，因为5x5=25
```

## 须知

:::note

当输入值为负数时，此函数会引发"定义域(domain)"错误。建议使用 [floatabs](floatabs) 获取绝对值（正数值）。

:::

## 相关函数

- [floatpower](floatpower): 对指定数值进行幂运算
- [floatlog](floatlog): 计算浮点数的对数
- [floatabs](floatabs): 获取浮点数的绝对值
