---
title: SetVehiclePos
sidebar_label: SetVehiclePos
description: 设置载具的位置。
tags: ["vehicle"]
---

## 描述

设置载具的位置。

| 参数      | 说明                |
| --------- | ------------------- |
| vehicleid | 要设置位置的载具 ID |
| Float:x   | 载具位置的 X 坐标   |
| Float:y   | 载具位置的 Y 坐标   |
| Float:z   | 载具位置的 Z 坐标   |

## 返回值

**true** - 函数执行成功。

**false** - 函数执行失败。指定的载具不存在。

## 示例

```pawn
// 将玩家的载具传送至坐标0.0, 0.0, 3.0（圣安地列斯中心）
new vehicleid = GetPlayerVehicleID(playerid);
SetVehiclePos(vehicleid, 0.0, 0.0, 3.0);
```

## 值得了解

:::warning

**已知问题：**

- 空载具被传送至高空时不会自然下坠！

:::

## 相关函数

- [SetPlayerPos](SetPlayerPos): 设置玩家的位置
- [GetVehiclePos](GetVehiclePos): 获取载具的位置
- [SetVehicleZAngle](SetVehicleZAngle): 设置载具朝向角度
