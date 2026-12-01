---
title: GetPlayerCameraTargetPlayerObject
sidebar_label: GetPlayerCameraTargetPlayerObject
description: 获取玩家当前正在注视的玩家物体ID
tags: ["player", "camera", "object", "playerobject"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取玩家当前正在注视的玩家物体的 ID

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要检测的玩家 ID |

## 返回值

玩家正在注视的玩家物体 ID（若返回 INVALID_OBJECT_ID（65535），表示玩家未注视任何物体）

## 示例代码

```pawn
new gPlayerObject[MAX_PLAYERS];

public OnPlayerConnect(playerid)
{
    gPlayerObject[playerid] = CreatePlayerObject(playerid, 19174, 978.9045, -986.3599, 40.9522, 0.0000, 0.0000, 228.0000);
    return 1;
}

public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/check", true))
    {
        new objectid = GetPlayerCameraTargetPlayerObject(playerid);
        if (objectid == gPlayerObject[playerid])
        {
            SendClientMessage(playerid, -1, "你正在注视自己的玩家物体");
        }
        else if (objectid == INVALID_OBJECT_ID) // INVALID_OBJECT_ID = 65535
        {
            SendClientMessage(playerid, -1, "未检测到注视的玩家物体");
        }
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

此函数默认禁用以节省带宽，需使用[EnablePlayerCameraTarget](EnablePlayerCameraTarget)为每个玩家单独启用

:::

## 相关函数

- [GetPlayerCameraTargetObject](GetPlayerCameraTargetObject): 获取玩家当前注视的物体 ID
- [GetPlayerCameraTargetVehicle](GetPlayerCameraTargetVehicle): 获取玩家当前注视的载具 ID
- [GetPlayerCameraTargetPlayer](GetPlayerCameraTargetPlayer): 获取玩家当前注视的玩家 ID
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): 获取玩家视角前向向量
