---
title: GetVehicleVirtualWorld
sidebar_label: GetVehicleVirtualWorld
description: 获取载具所在的虚拟世界编号。
tags: ["vehicle"]
---

## 描述

获取载具当前所处的虚拟世界编号。

| 参数      | 说明               |
| --------- | ------------------ |
| vehicleid | 目标载具的 ID 编号 |

## 返回值

返回载具所在的虚拟世界编号

## 示例

```pawn
new
	vehicleWorld = GetVehicleVirtualWorld(vehicleid);
SetPlayerVirtualWorld(playerid, vehicleWorld);
```

## 相关函数

- [SetVehicleVirtualWorld](SetVehicleVirtualWorld): 设置载具所属的虚拟世界
- [GetPlayerVirtualWorld](GetPlayerVirtualWorld): 获取玩家当前所在的虚拟世界
