---
title: argvalue
sidebar_label: argvalue
description: 获取命令行参数的数值类型值
tags: ["arguments", "args"]
---

## 描述

获取通过双破折号(--)传递的数值类型参数值。

| 参数                  | 说明                             |
| --------------------- | -------------------------------- |
| skip = 0              | 需要跳过的同名参数数量（默认 0） |
| const argument[] = "" | 参数名称（包含 `-` 和 `/`）      |
| &value = cellmin      | 输出目标                         |

## 返回值

**true** - 成功找到带数值的参数

**false** - 参数不存在或未包含数值

## 值得了解

独立参数也会计入索引。

例如在 `--load test --run` 中，参数 `--run` 的索引为 `2`。

## 相关函数

- [argcount](argcount): 获取命令行参数总数
- [argindex](argindex): 通过索引获取参数名称
- [argstr](argstr): 通过参数名获取字符串值
