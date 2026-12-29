---
title: DeletePVar
sidebar_label: DeletePVar
description: 删除先前设置的玩家变量。
tags: ["player variable", "pvar"]
---

## 描述

删除先前设置的玩家变量。

| 参数         | 说明                   |
| ------------ | ---------------------- |
| playerid     | 要删除变量的玩家 ID。  |
| const pvar[] | 要删除的玩家变量名称。 |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败。可能原因：玩家未连接或不存在指定名称的变量。

## 示例

```pawn
SetPVarInt(playerid, "SomeVarName", 69);

// 后续操作，当不再需要该变量时...

DeletePVar(playerid, "SomeVarName");
```

## 值得了解

:::note

变量被删除后，尝试获取其值将返回：整型返回 **0**，浮点数返回 **0.0**，字符串返回**空值**。

:::

## 相关函数

- [SetPVarInt](SetPVarInt): 设置整型玩家变量
- [GetPVarInt](GetPVarInt): 获取玩家变量的整数值
- [SetPVarString](SetPVarString): 设置字符串型玩家变量
- [GetPVarString](GetPVarString): 获取玩家变量的字符串值
- [SetPVarFloat](SetPVarFloat): 设置浮点型玩家变量
- [GetPVarFloat](GetPVarFloat): 获取玩家变量的浮点数值
