---
title: VectorSize
sidebar_label: VectorSize
description: 返回指定向量的范数（长度）。
tags: ["math"]
---

## 描述

返回指定向量的范数（长度）。

| 参数    | 说明                |
| ------- | ------------------- |
| Float:x | 向量在 X 轴的分量值 |
| Float:y | 向量在 Y 轴的分量值 |
| Float:z | 向量在 Z 轴的分量值 |

## 返回值

以**浮点数**形式返回指定向量的范数（长度）。

## 示例

```pawn
stock Float:GetDistanceBetweenPoints(Float:x1, Float:y1, Float:z1, Float:x2, Float:y2, Float:z2)
{
    return VectorSize(x1 - x2, y1 - y2, z1 - z2);
}
```

## 相关函数

- [GetPlayerDistanceFromPoint](GetPlayerDistanceFromPoint): 获取玩家与坐标点之间的距离
- [GetVehicleDistanceFromPoint](GetVehicleDistanceFromPoint): 获取载具与指定坐标点之间的距离
- [floatsqroot](floatsqroot): 计算浮点数的平方根
