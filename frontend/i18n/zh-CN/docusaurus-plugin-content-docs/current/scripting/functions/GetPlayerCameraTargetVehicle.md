---
title: GetPlayerCameraTargetVehicle
sidebar_label: GetPlayerCameraTargetVehicle
description: 获取玩家当前正在注视的载具ID
tags: ["player", "vehicle", "camera"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

获取玩家当前正在注视的载具 ID

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要检测的玩家 ID |

## 返回值

玩家正在注视的载具 ID（若无则返回 INVALID_VEHICLE_ID）

## 示例代码

```pawn
new globalVehicleID;

public OnGameModeInit()
{
    // 创建全局测试载具（警用巡逻车）
    globalVehicleID = CreateVehicle(596, 0.0, 0.0, 3.0, 0.0, 0.0, 0.0, -1, -1, -1);
    return 1;
}

public OnPlayerConnect(playerid)
{
    // 启用玩家视角目标检测功能
    EnablePlayerCameraTarget(playerid, true);
    return 1;
}

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/check", true))
    {
        new vehicleid = GetPlayerCameraTargetVehicle(playerid);

        // 检测是否注视预设载具
        if (vehicleid == globalVehicleID)
        {
            SendClientMessage(playerid, -1, "你正在注视你的载具！");
        }
        else
        {
            SendClientMessage(playerid, -1, "你注视的不是你的载具");
        }
        return 1;
    }
    return 0;
}
```

## 值得了解

:::note

此函数每次只能返回一个载具 ID（通常为距离玩家最近的载具），即使玩家视角范围内存在多个载具

:::

:::warning

此函数默认禁用以节省带宽，需使用[EnablePlayerCameraTarget](EnablePlayerCameraTarget)为每个玩家单独启用

:::

## 相关函数

- [GetPlayerCameraTargetPlayer](GetPlayerCameraTargetPlayer): 获取玩家当前注视的玩家 ID
- [GetPlayerCameraTargetObject](GetPlayerCameraTargetObject): 获取玩家当前注视的物体 ID
- [EnablePlayerCameraTarget](EnablePlayerCameraTarget): 切换玩家视角目标功能开关
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): 获取玩家视角前向向量
