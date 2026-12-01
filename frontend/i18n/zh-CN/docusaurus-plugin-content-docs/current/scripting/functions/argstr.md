---
title: argstr
sidebar_label: argstr
description: 通过参数名称获取字符串值
tags: ["arguments", "args"]
---

## 描述

根据参数名称获取对应的字符串值。

| 参数                  | 说明                             |
| --------------------- | -------------------------------- |
| skip = 0              | 需要跳过的同名参数数量（默认 0） |
| const argument[] = "" | 参数名称（包含 `-` 和 `/`）      |
| value[] = ""          | 存储参数值的字符串缓冲区         |
| size = sizeof (value) | 目标缓冲区容量                   |
| bool:pack = false     | 是否对返回值进行打包             |

## 返回值

**true** - 参数存在

**false** - 参数不存在

## 相关函数

- [argcount](argcount): 获取命令行参数总数
- [argindex](argindex): 通过索引获取参数名称
- [argvalue](argvalue): 获取命令行参数的数值形式
