---
title: GetVehicleSirenState
sidebar_label: GetVehicleSirenState
description: 获取载具的警报器开关状态。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取载具当前警报器的启用状态。

## 参数

| 参数      | 说明               |
| --------- | ------------------ |
| vehicleid | 目标载具的 ID 编号 |

## 返回值

返回布尔值表示警报器状态：**true** 开启 / **false** 关闭

## 示例

```pawn
public OnPlayerEnterVehicle(playerid, vehicleid, ispassenger)
{
    new bool:sirenState = GetVehicleSirenState(vehicleid);

    SendClientMessage(playerid, 0xFFFF00FF, "警报器状态: %s", sirenState ? "开启" : "关闭");
    return 1;
}
```

## 相关函数

- [SetVehicleParamsSirenState](SetVehicleParamsSirenState): 设置载具警报器状态
- [ToggleVehicleSirenEnabled](ToggleVehicleSirenEnabled): 切换载具警报器状态
- [IsVehicleSirenEnabled](IsVehicleSirenEnabled): 检测载具警报器是否启用
- [GetPlayerSirenState](GetPlayerSirenState): 获取玩家载具警报器状态
