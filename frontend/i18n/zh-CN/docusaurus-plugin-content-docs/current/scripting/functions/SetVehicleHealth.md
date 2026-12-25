---
title: SetVehicleHealth
sidebar_label: SetVehicleHealth
description: 设置载具的耐久度。
tags: ["vehicle"]
---

## 描述

设置载具的耐久度。当耐久度降低时，引擎会先冒烟，当耐久度低于 250（25%）时会出现火焰。

| 参数         | 说明                                                 |
| ------------ | ---------------------------------------------------- |
| vehicleid    | 要设置耐久度的载具 ID                                |
| Float:health | 以浮点数值表示的[耐久度](../resources/vehiclehealth) |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（通常表示载具不存在）

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp("/fixengine", cmdtext, true) == 0)
    {
        new
            vehicleid = GetPlayerVehicleID(playerid);

        // 完全修复载具引擎
        SetVehicleHealth(vehicleid, 1000.0);
        SendClientMessage(playerid, -1, "载具引擎已完全修复");
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

载具满耐久度为 **1000.0**，允许设置更高数值。详细耐久度参数说明请参考[此文档](../resources/vehiclehealth)。

:::

## 相关函数

- [GetVehicleHealth](GetVehicleHealth): 获取载具耐久度
- [RepairVehicle](RepairVehicle): 完全修复载具
- [SetPlayerHealth](SetPlayerHealth): 设置玩家生命值

## 相关回调

- [OnVehicleDeath](../callbacks/OnVehicleDeath): 当载具被摧毁时触发

## 相关资源

- [载具耐久度](../resources/vehiclehealth)
