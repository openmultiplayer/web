---
title: SetVehicleParamsCarWindows
sidebar_label: SetVehicleParamsCarWindows
description: 允许开关载具的车窗。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

控制载具车窗的开关状态。

| 参数       | 说明                                           |
| ---------- | ---------------------------------------------- |
| vehicleid  | 要设置车窗的载具 ID                            |
| frontLeft  | 驾驶座车窗状态（**0**=开启，**1**=关闭）       |
| frontRight | 副驾驶座车窗状态（**0**=开启，**1**=关闭）     |
| rearLeft   | 左后车窗状态（若存在，**0**=开启，**1**=关闭） |
| rearRight  | 右后车窗状态（若存在，**0**=开启，**1**=关闭） |

## 返回值

**true** - 函数执行成功。

**false** - 函数执行失败。载具不存在。

## 相关函数

- [SetVehicleParamsCarDoors](SetVehicleParamsCarDoors): 控制载具车门的开关状态
- [GetVehicleParamsCarDoors](GetVehicleParamsCarDoors): 获取载具车门的当前状态
- [GetVehicleParamsCarWindows](GetVehicleParamsCarWindows): 获取载具车窗的当前状态
