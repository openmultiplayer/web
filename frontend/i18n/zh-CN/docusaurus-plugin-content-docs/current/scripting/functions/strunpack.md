---
title: strunpack
sidebar_label: strunpack
description: 此函数用于解包字符串。
tags: ["string"]
---

## 描述

此函数用于解包字符串。

## 参数

| 参数                      | 说明                                         |
| ------------------------- | -------------------------------------------- |
| dest[]                    | 目标字符串（引用传递），用于存储解包后的内容 |
| const source[]            | 源字符串（已打包的原始字符串）               |
| maxlength = sizeof (dest) | 最大解包长度（默认取目标字符串容量）         |

## 返回值

解包的字符数量。

## 示例

```pawn
new string[17];
new pstring[17 char] = !"Hi, how are you?";
strunpack(string, pstring);  // 解包已压缩字符串
```

## 相关函数

- [ispacked](ispacked): 检测字符串是否已打包
- [strpack](strpack): 将字符串打包到目标字符串
- [strcmp](strcmp): 比较两个字符串是否相同
- [strfind](strfind): 在字符串中搜索子串
- [strins](strins): 向字符串插入内容
- [strlen](strlen): 获取字符串长度
- [strmid](strmid): 提取字符串片段
- [strpack](strpack): 将字符串打包到目标字符串
- [strval](strval): 将字符串转换为整数值
- [strcat](strcat): 连接两个字符串到目标引用
- [strdel](strdel): 删除字符串的部分或全部
