---
title: GetPlayerFacingAngle
sidebar_label: GetPlayerFacingAngle
description: 获取玩家当前朝向角度
tags: ["player"]
---

## 描述

获取玩家当前面朝方向的水平旋转角度

| 参数         | 说明                               |
| ------------ | ---------------------------------- |
| playerid     | 需要获取角度的玩家 ID              |
| &Float:angle | 存储角度的浮点变量（通过引用传递） |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（玩家不存在）

玩家当前角度将存储在指定变量中

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/angle", true))
    {
        new string[64];
        new Float:angle;

        GetPlayerFacingAngle(playerid, angle);
        format(string, sizeof(string), "当前朝向角度: %0.2f", angle);
        SendClientMessage(playerid, 0xFFFFFFFF, string);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

当玩家处于载具内时，此函数返回的角度通常不准确。建议使用[GetVehicleZAngle](GetVehicleZAngle)获取载具 Z 轴旋转角度

:::

:::warning

GTA:SA 中的角度方向与现实相反：90 度实际指向*西方*（现实为*东方*）。角度转换公式为：**360 - 角度值**。北/南方向仍对应 0/360 度和 180 度

:::

## 相关函数

- [GetVehicleZAngle](GetVehicleZAngle): 获取载具 Z 轴水平旋转角度
- [SetPlayerFacingAngle](SetPlayerFacingAngle): 设置玩家面朝方向（Z 轴旋转）
- [GetPlayerRotationQuat](GetPlayerRotationQuat): 获取玩家的四元数旋转参数
