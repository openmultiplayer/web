---
title: SetVehicleVirtualWorld
sidebar_label: SetVehicleVirtualWorld
description: 设置载具所属的虚拟世界。
tags: ["vehicle"]
---

## 描述

设置载具所属的虚拟世界。玩家仅能看见与其处于同一虚拟世界中的载具。

| 参数         | 说明                    |
| ------------ | ----------------------- |
| vehicleid    | 要设置虚拟世界的载具 ID |
| virtualWorld | 要设置的虚拟世界 ID     |

## 返回值

此函数不返回特定值。

## 示例

```pawn
// 将玩家及其载具置于虚拟世界10
SetVehicleVirtualWorld(GetPlayerVehicleID(playerid), 10);
SetPlayerVirtualWorld(playerid, 10);
```

## 相关函数

- [GetVehicleVirtualWorld](GetVehicleVirtualWorld): 获取载具所在虚拟世界
- [SetPlayerVirtualWorld](SetPlayerVirtualWorld): 设置玩家的虚拟世界
