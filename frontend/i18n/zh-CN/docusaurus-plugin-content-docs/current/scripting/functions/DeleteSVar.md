---
title: DeleteSVar
sidebar_label: DeleteSVar
description: 删除先前设置的服务器变量。
tags: ["server variable", "svar"]
---

## 描述

删除先前设置的服务器变量。

| 参数         | 说明                     |
| ------------ | ------------------------ |
| const svar[] | 要删除的服务器变量名称。 |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败。不存在指定名称的变量。

## 示例

```pawn
SetSVarInt("SomeVarName", 69);

// 后续操作，当不再需要该变量时...

DeleteSVar("SomeVarName");
```

## 值得了解

:::note

变量被删除后，尝试获取其值将返回：整型返回 **0**，浮点数返回 **0.0**，字符串返回**空值**。

:::

## 相关函数

- [SetSVarInt](SetSVarInt): 设置整型服务器变量
- [GetSVarInt](GetSVarInt): 获取整型服务器变量
- [SetSVarString](SetSVarString): 设置字符串型服务器变量
- [GetSVarString](GetSVarString): 获取字符串型服务器变量
- [SetSVarFloat](SetSVarFloat): 设置浮点型服务器变量
- [GetSVarFloat](GetSVarFloat): 获取浮点型服务器变量
