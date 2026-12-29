---
title: GetVehicleParamsEx
sidebar_label: GetVehicleParamsEx
description: 获取载具的扩展参数。
tags: ["vehicle"]
---

## 描述

获取载具的扩展参数集。

| 参数       | 说明                                                                 |
| ---------- | -------------------------------------------------------------------- |
| vehicleid  | 目标载具 ID                                                          |
| &engine    | 存储引擎状态的整型变量（按引用传递），1 表示引擎处于运行状态         |
| &lights    | 存储车灯状态的整型变量（按引用传递），1 表示车灯开启                 |
| &alarm     | 存储警报器状态的整型变量（按引用传递），1 表示警报正在（或曾）鸣响   |
| &doors     | 存储车门锁状态的整型变量（按引用传递），1 表示车门已上锁             |
| &bonnet    | 存储引擎盖状态的整型变量（按引用传递），1 表示引擎盖开启             |
| &boot      | 存储后备箱状态的整型变量（按引用传递），1 表示后备箱开启             |
| &objective | 存储任务目标状态的整型变量（按引用传递），1 表示任务目标处于激活状态 |

## 返回值

**true** - 操作成功

**false** - 操作失败（无效的载具 ID）

载具参数实际存储于通过引用传递的变量中，而非通过返回值获取。

## 示例

```pawn
new
	engine, lights, alarm, doors, bonnet, boot, objective;
GetVehicleParamsEx(vehicleid, engine, lights, alarm, doors, bonnet, boot, objective);
// 该操作将使上述所有变量更新为对应部件的状态值
```

## 值得了解

:::note

若参数未被预先设置（即未使用 [SetVehicleParamsEx](SetVehicleParamsEx) 进行设置），该参数变量的值将为 -1（「未设置」状态）。

:::

## 相关函数

- [SetVehicleParamsEx](SetVehicleParamsEx): 为所有玩家设置载具的扩展参数
