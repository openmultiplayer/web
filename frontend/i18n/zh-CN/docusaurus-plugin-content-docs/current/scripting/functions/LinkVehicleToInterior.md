---
title: LinkVehicleToInterior
sidebar_label: LinkVehicleToInterior
description: 将载具与指定室内空间绑定
tags: ["vehicle"]
---

## 描述

将指定载具关联到特定室内空间。该载具仅对处于相同室内空间的玩家可见（需通过[SetPlayerInterior](SetPlayerInterior)设置玩家室内场景）。

| 参数       | 说明                                        |
| ---------- | ------------------------------------------- |
| vehicleid  | 要关联的载具 ID                             |
| interiorid | 目标[室内空间 ID](../resources/interiorids) |

## 返回值

**true** - 操作成功执行

**false** - 操作执行失败（通常表示载具不存在）

## 示例代码

```pawn
public OnGameModeInit()
{
    new vehicleId = AddStaticVehicle(559, 2543.7505, -21.8345, 27.1899, 52.6054, -1, -1);
    LinkVehicleToInterior(vehicleId, 6);
}
```

## 相关函数

- [GetVehicleInterior](GetVehicleInterior): 获取载具当前关联的室内空间 ID
- [SetVehicleVirtualWorld](SetVehicleVirtualWorld): 设置载具所属的虚拟世界
- [SetPlayerInterior](SetPlayerInterior): 设置玩家的室内场景

## 相关资源

- [室内ID](../resources/interiorids)
