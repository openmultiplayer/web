---
title: 玩家专属变量系统
sidebar_label: 玩家专属变量系统
description: 玩家专属变量系统（简称 PVar）是一种高效、动态创建玩家变量的新方法，可在服务器游戏模式与滤镜脚本中同时使用。
tags: ["tutorial", "player variable", "pvar"]
---

**玩家专属变量系统**（简称 **PVar**）是一种高效、动态创建玩家变量的新方法，因此可在服务器游戏模式与滤镜脚本中同时使用。

它类似于[服务器变量系统](servervariablesystem)，但以单个玩家为单位。

:::warning

本系统在 SA-MP 0.3a R5 中引入，在更早版本中无法使用！

:::

## 优势

相比创建 `MAX_PLAYERS` 大小的数组，玩家专属变量系统有几项主要优势。

- PVar 可在游戏模式脚本与滤镜脚本之间共享/访问，使代码更容易模块化。

- 玩家离开服务器时（在 [OnPlayerDisconnect](../scripting/callbacks/OnPlayerDisconnect) 之后），PVar 会自动删除，因此无需为下一位加入服务器的玩家手动重置变量。

- 基本不需要复杂的枚举/玩家信息结构体。

- 不为那些很可能永远不会使用的玩家 ID 分配 Pawn 数组元素，从而节省内存。

- 可以轻松枚举并打印/存储 PVar 列表，便于调试和存储玩家信息。

- 即使尚未创建某个 PVar，它仍会返回默认值 0。

- PVar 可通过动态分配的内存保存超长字符串。

- 可以在游戏内设置、获取、创建 PVar。

## 缺点

- PVar 比普通变量慢数倍。通常更值得用内存换速度，而不是反过来。

## 相关函数

- [SetPVarInt](../scripting/functions/SetPVarInt): 设置整型玩家变量
- [GetPVarInt](../scripting/functions/GetPVarInt): 获取玩家变量的整数值
- [SetPVarString](../scripting/functions/SetPVarString): 设置字符串型玩家变量
- [GetPVarString](../scripting/functions/GetPVarString): 获取玩家变量的字符串值
- [SetPVarFloat](../scripting/functions/SetPVarFloat): 设置浮点型玩家变量
- [GetPVarFloat](../scripting/functions/GetPVarFloat): 获取玩家变量的浮点数值
- [DeletePVar](../scripting/functions/DeletePVar): 删除玩家变量
- [GetPVarsUpperIndex](../scripting/functions/GetPVarsUpperIndex): 获取玩家变量的最大索引值
- [GetPVarNameAtIndex](../scripting/functions/GetPVarNameAtIndex): 根据索引获取玩家变量名称
- [GetPVarType](../scripting/functions/GetPVarType): 获取玩家变量的[类型](../scripting/resources/pvartypes)
