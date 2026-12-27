---
title: valstr
sidebar_label: valstr
description: 将整数值转换为字符串形式
tags: ["string"]
---

## 描述

将整数值转换为字符串形式存储。

| 参数               | 说明                             |
| ------------------ | -------------------------------- |
| dest[]             | 目标字符串存储位置               |
| value              | 待转换的整数值                   |
| bool:pack _(可选)_ | 是否启用字符串压缩（默认不启用） |

## 返回值

此函数不返回特定值。

## 示例代码

```pawn
new string[4];
new value = 250;
valstr(string, value); // 字符串内容变为"250"
```

## 值得了解

:::warning

当传入极大整数值时可能导致服务端崩溃，建议使用以下修复方案（需在脚本中预先声明）：

```pawn
// valstr修复代码 by Slice
stock FIX_valstr(dest[], value, bool:pack = false)
{
    // format 无法正确处理 cellmin
    static const cellmin_value[] = !"-2147483648";

    if (value == cellmin)
        pack && strpack(dest, cellmin_value, 12) || strunpack(dest, cellmin_value, 12);
    else
        format(dest, 12, "%d", value), pack && strpack(dest, dest, 12);
}
#define valstr FIX_valstr
```

open.mp 已内置此修复。

:::

## 相关函数

- [strval](strval): 将字符串转换为整数值
- [strcmp](strcmp): 比较两个字符串是否相同
