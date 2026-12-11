---
title: strdel
sidebar_label: strdel
description: 删除字符串的一部分。
tags: ["string"]
---

## 描述

删除字符串的指定部分。

## 参数

| 参数     | 说明                   |
| -------- | ---------------------- |
| string[] | 需要操作的字符串       |
| start    | 要删除的起始位置（含） |
| end      | 要删除的结束位置（含） |

## 返回值

此函数不返回特定值。

## 示例

```pawn
new string[42] = "We will delete everything apart from this";
strdel(string, 0, 37); // 字符串现在为 "this"
```

## 相关函数

- [strcmp](strcmp): 比较两个字符串是否相同
- [strfind](strfind): 在字符串中搜索子串
- [strins](strins): 向字符串插入内容
- [strlen](strlen): 获取字符串长度
- [strmid](strmid): 提取字符串片段
- [strpack](strpack): 将字符串打包到目标字符串
- [strval](strval): 将字符串转换为整数值
- [strcat](strcat): 连接两个字符串到目标引用
