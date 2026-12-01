---
title: SetVehicleVelocity
sidebar_label: SetVehicleVelocity
description: 设置载具在三维空间中的运动速度。
tags: ["vehicle"]
---

## 描述

设置载具在 X、Y、Z 三个坐标轴方向的瞬时运动速度。

| 参数      | 说明           |
| --------- | -------------- |
| vehicleid | 目标载具的 ID  |
| Float:x   | X 轴方向的速度 |
| Float:y   | Y 轴方向的速度 |
| Float:z   | Z 轴方向的速度 |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（通常表示载具不存在）

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp("/jump", cmdtext)) // 检测"/jump"指令
    {
        if (IsPlayerInAnyVehicle(playerid)) // 确认玩家在载具内
        {
            // 给载具垂直方向施加速度实现跳跃效果
            SetVehicleVelocity(GetPlayerVehicleID(playerid), 0.0, 0.0, 0.2);
        }
        return 1;
    }
}
```

## 值得了解

:::warning

- 此函数对无人占据的载具无效，也不影响火车。

:::

## 相关函数

- [GetVehicleVelocity](GetVehicleVelocity): 获取载具速度
- [SetVehicleAngularVelocity](SetVehicleAngularVelocity): 设置载具在X、Y、Z轴上的角速度
- [SetPlayerVelocity](SetPlayerVelocity): 设置玩家的三维速度
- [GetPlayerVelocity](GetPlayerVelocity): 获取玩家的三维速度
