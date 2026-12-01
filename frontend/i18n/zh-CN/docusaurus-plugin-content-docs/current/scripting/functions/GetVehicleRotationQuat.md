---
title: GetVehicleRotationQuat
sidebar_label: GetVehicleRotationQuat
description: 获取载具的四元数旋转参数。
tags: ["vehicle"]
---

## 描述

获取载具基于[四元数](https://en.wikipedia.org/wiki/Quaternions_and_spatial_rotation)的三维旋转参数。

| 参数      | 说明                                          |
| --------- | --------------------------------------------- |
| vehicleid | 目标载具 ID                                   |
| &Float:w  | 存储四元数 w 分量的浮点型变量（通过引用传递） |
| &Float:x  | 存储四元数 x 分量的浮点型变量（通过引用传递） |
| &Float:y  | 存储四元数 y 分量的浮点型变量（通过引用传递） |
| &Float:z  | 存储四元数 z 分量的浮点型变量（通过引用传递） |

## 返回值

**true** - 操作成功执行

**false** - 操作执行失败（指定载具不存在）

载具的四元数旋转参数将被存储至指定的变量中。

## 示例

```pawn
new
    Float:w,
    Float:x,
    Float:y,
    Float:z;

GetVehicleRotationQuat(vehicleid, w, x, y, z);
```

## 值得了解

:::note

此函数没有对应的设置方法（只能通过 SetVehicleZAngle 设置 [Z 轴角度](SetVehicleZAngle)）

:::

:::warning

对于无人驾驶的载具，此函数可能返回不准确数值。原因是载具未被占用时，若其内部旋转矩阵被更新，第三行数据可能损坏

:::

## 相关函数

- [GetVehicleZAngle](GetVehicleZAngle): 获取载具 Z 轴水平旋转角度
- [GetVehicleRotation](GetVehicleRotation): 获取载具的三轴旋转角度
- [GetVehicleMatrix](GetVehicleMatrix): 获取载具的实际旋转矩阵
