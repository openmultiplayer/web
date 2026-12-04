---
title: GetVehicleHealth
sidebar_label: GetVehicleHealth
description: 获取载具的耐久度
tags: ["vehicle"]
---

## 描述

获取载具的耐久度

| 参数          | 说明                                 |
| ------------- | ------------------------------------ |
| vehicleid     | 要获取耐久度的载具 ID                |
| &Float:health | 存储耐久度的浮点变量（通过引用传递） |

## 返回值

**true** - 执行成功

**false** - 执行失败（无效的载具 ID）

实际耐久度通过引用变量返回，非函数返回值本身。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/repair", true) == 0)
    {
        new
            Float:vehicleHealth,
            vehicleid = GetPlayerVehicleID(playerid);

        GetVehicleHealth(vehicleid, vehicleHealth);

        if (vehicleHealth > 500.0)
        {
            return SendClientMessage(playerid, COLOR_RED, "载具无需修理！");
        }

        SetVehicleHealth(vehicleid, 1000.0);
        SendClientMessage(playerid, COLOR_GREEN, "载具已修复！");
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

- 载具满耐久度为 **1000**，但更高的数值可以提升载具耐久度。详细耐久度说明请参阅[此处](../resources/vehiclehealth)。
- 当载具耐久度低于 250 时会起火，数秒后将爆炸。

:::

## 相关函数

- [SetVehicleHealth](SetVehicleHealth): 设置载具耐久度
- [GetPlayerHealth](GetPlayerHealth): 获取玩家生命值
- [GetPlayerArmour](GetPlayerArmour): 获取玩家护甲值

## 相关资源

- [载具耐久度](../resources/vehiclehealth)
