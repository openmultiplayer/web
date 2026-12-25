---
title: SetVehicleZAngle
sidebar_label: SetVehicleZAngle
description: 设置载具Z轴旋转角度（偏航角）。
tags: ["vehicle"]
---

## 描述

设置载具 Z 轴旋转角度（偏航角）。

| 参数        | 说明                              |
| ----------- | --------------------------------- |
| vehicleid   | 要设置旋转角度的载具 ID           |
| Float:angle | 要设置的 Z 轴旋转角度（单位：度） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（指定的载具不存在）

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/flip", true) == 0)
    {
        new
            vehicleid,
            Float:angle;

        vehicleid = GetPlayerVehicleID(playerid);
        GetVehicleZAngle(vehicleid, angle);
        SetVehicleZAngle(vehicleid, angle);

        SendClientMessage(playerid, 0xFFFFFFFF, "你的载具已被翻转");
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

- 使用此函数将重置载具的 X/Y 轴旋转（俯仰和横滚）。X/Y 轴旋转角度无法设置
- 此函数对无人驾驶的载具无效（据信这是 GTA 的限制）

:::

## 相关函数

- [GetVehicleZAngle](GetVehicleZAngle): 获取载具 Z 轴水平旋转角度
- [SetVehiclePos](SetVehiclePos): 设置载具的位置
