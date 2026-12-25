---
title: atan
sidebar_label: atan
description: 计算单值反正切角度（以度为单位）
tags: ["math"]
---

## 描述

计算指定[正切值](https://en.wikipedia.org/wiki/Trigonometric_functions)的单值反正切角度（以度为单位）。在三角函数中，反正切是正切的逆运算。注意由于符号歧义，此函数无法单独确定角度所在象限。若想改用接收 y/x 比值的函数，请参见[atan2](atan2)。

| 参数        | 说明                   |
| ----------- | ---------------------- |
| Float:value | 需要计算反正切值的数值 |

## 返回值

以度为单位的反正切角度，取值范围[-90.0, +90.0]。

## 示例

```pawn
// 数值1.000000的反正切值为45.000000度

public OnGameModeInit()
{
    new Float:param, Float:result;
    param = 1.0;
    result = atan(param);
    printf("数值%f的反正切值为%f度", param, result);
    return 1;
}
```

## 相关函数

- [floatsin](floatsin): 获取指定角度的正弦值
- [floatcos](floatcos): 获取指定角度的余弦值
- [floattan](floattan): 获取指定角度的正切值
- [asin](asin): 计算反正弦角度值
- [acos](acos): 计算反余弦角度值
- [atan2](atan2): 计算多值反正切角度值
