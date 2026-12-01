---
title: SetVehicleParamsCarDoors
sidebar_label: SetVehicleParamsCarDoors
description: 控制载具车门的开关状态。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

控制载具车门的开关状态。

| 参数       | 说明                                            |
| ---------- | ----------------------------------------------- |
| vehicleid  | 要设置车门状态的载具 ID                         |
| frontLeft  | 驾驶座车门状态（**1** 开启/**0** 关闭）         |
| frontRight | 副驾驶车门状态（**1** 开启/**0** 关闭）         |
| rearLeft   | 左后车门状态（若存在）（**1** 开启/**0** 关闭） |
| rearRight  | 右后车门状态（若存在）（**1** 开启/**0** 关闭） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（指定的载具不存在）

## 相关函数

- [GetVehicleParamsCarDoors](GetVehicleParamsCarDoors): 获取载具车门的当前状态
- [SetVehicleParamsCarWindows](SetVehicleParamsCarWindows): 控制载具车窗的开关状态
- [GetVehicleParamsCarWindows](GetVehicleParamsCarWindows): 获取载具车窗的当前状态
