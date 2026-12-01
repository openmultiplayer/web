---
title: GetVehicleRotation
sidebar_label: GetVehicleRotation
description: 返回载具的欧拉角旋转。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.5.8.3079' />

## 描述

返回载具的欧拉角旋转。

| 参数      | 说明                                        |
| --------- | ------------------------------------------- |
| vehicleid | 要获取旋转的载具的 ID。                     |
| &Float:x  | 用于存储 X 轴角度的浮点变量，通过引用传递。 |
| &Float:y  | 用于存储 Y 轴角度的浮点变量，通过引用传递。 |
| &Float:z  | 用于存储 Z 轴角度的浮点变量，通过引用传递。 |

## 返回值

**true** - 函数执行成功。

**false** - 函数执行失败。这意味着指定的载具不存在。

载具的旋转存储在指定的变量中。

## 示例

```pawn
new
    Float:x,
    Float:y,
    Float:z;

GetVehicleRotation(vehicleid, x, y, z);
```

## 值得了解

:::note

此函数没有 'set' 变体；你无法设置载具的旋转（除了 Z 角度）

:::

:::warning

对于无人乘坐的载具，此函数可能返回不正确的值。原因是如果载具在无人乘坐时更新，其内部旋转矩阵的第三行会损坏。

:::

## 相关函数

- [GetVehicleZAngle](GetVehicleZAngle): 获取载具 Z 轴水平旋转角度
- [GetVehicleRotationQuat](GetVehicleRotationQuat): 获取载具的四元数旋转参数
- [GetVehicleMatrix](GetVehicleMatrix): 获取载具的实际旋转矩阵
