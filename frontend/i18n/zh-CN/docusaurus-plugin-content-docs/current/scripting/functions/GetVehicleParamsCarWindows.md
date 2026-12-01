---
title: GetVehicleParamsCarWindows
sidebar_label: GetVehicleParamsCarWindows
description: 获取载具车窗的当前状态。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

获取载具各个车窗的当前状态

| 参数        | 说明                                               |
| ----------- | -------------------------------------------------- |
| vehicleid   | 目标载具 ID                                        |
| &frontLeft  | 用于存储驾驶员侧车窗状态的整型变量（按引用传递）   |
| &frontRight | 用于存储副驾驶侧车窗状态的整型变量（按引用传递）   |
| &rearLeft   | 用于存储左后车窗状态的整型变量（若载具存在该车窗） |
| &rearRight  | 用于存储右后车窗状态的整型变量（若载具存在该车窗） |

## 返回值

载具的车窗状态将被存储到指定的变量中。

## 值得了解

:::note

各变量返回值对应状态：

- **-1**: 未设置车窗状态（通常为关闭状态，除非显式设置为-1）
- **0**: 开启状态
- **1**: 关闭状态

:::

## 相关函数

- [SetVehicleParamsCarWindows](SetVehicleParamsCarWindows): 控制载具车窗的开关状态
- [GetVehicleParamsCarDoors](GetVehicleParamsCarDoors): 获取载具车门的当前状态
- [SetVehicleParamsCarDoors](SetVehicleParamsCarDoors): 控制载具车门的开关状态
