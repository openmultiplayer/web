---
title: RepairVehicle
sidebar_label: RepairVehicle
description: 完全修复载具，包含外观损伤（碰撞、凹陷、划痕、爆胎等）
tags: ["vehicle"]
---

## 描述

完全修复载具，包含外观损伤（碰撞、凹陷、划痕、爆胎等）。

| 参数      | 说明              |
| --------- | ----------------- |
| vehicleid | 需要修复的载具 ID |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（指定的载具不存在）

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp("/repair", cmdtext))
    {
        if (!IsPlayerInAnyVehicle(playerid))
        {
            return SendClientMessage(playerid, 0xFFFFFFFF, "你当前未处于载具中！");
        }

        RepairVehicle(GetPlayerVehicleID(playerid));

        SendClientMessage(playerid, 0xFFFFFFFF, "你的载具已修复完成！");
        return 1;
    }
    return 0;
}
```

## 相关函数

- [SetVehicleHealth](SetVehicleHealth): 设置载具耐久度
- [GetVehicleHealth](GetVehicleHealth): 获取载具耐久度
