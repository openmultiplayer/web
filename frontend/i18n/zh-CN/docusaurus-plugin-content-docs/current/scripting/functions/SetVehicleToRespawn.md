---
title: SetVehicleToRespawn
sidebar_label: SetVehicleToRespawn
description: 将载具重置到其初始创建位置。
tags: ["vehicle"]
---

## 描述

将载具重置到其创建时的位置。

| 参数      | 说明            |
| --------- | --------------- |
| vehicleid | 要重置的载具 ID |

## 返回值

**true** - 函数执行成功。

**false** - 函数执行失败。载具不存在。

## 示例

```pawn
// 重置所有载具
for (new i = 1; i < MAX_VEHICLES; i++)
{
    SetVehicleToRespawn(i);
}
```

## 相关函数

- [CreateVehicle](CreateVehicle): 动态创建载具
- [DestroyVehicle](DestroyVehicle): 销毁载具
