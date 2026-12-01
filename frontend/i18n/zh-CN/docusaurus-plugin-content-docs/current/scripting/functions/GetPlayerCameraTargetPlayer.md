---
title: GetPlayerCameraTargetPlayer
sidebar_label: GetPlayerCameraTargetPlayer
description: 获取指定玩家当前正在注视的其他玩家ID
tags: ["player", "camera"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

获取指定玩家当前正在注视的其他玩家 ID

| 参数名   | 说明              |
| -------- | ----------------- |
| playerid | 需要检测的玩家 ID |

## 返回值

被注视玩家的 ID

## 示例代码

```pawn
new playerTarget = GetPlayerCameraTargetPlayer(playerid);

if (IsPlayerAdmin(playerTarget))
{
    GameTextForPlayer(playerid, "正在注视管理员玩家", 3000, 3);
}
```

## 值得了解

:::warning

- 此函数默认关闭以节省带宽。使用 [EnablePlayerCameraTarget](EnablePlayerCameraTarget) 为每个玩家启用。
- 请勿与[GetPlayerTargetPlayer](GetPlayerTargetPlayer)混淆。GetPlayerTargetPlayer 返回玩家正在用武器**瞄准**的玩家 ID，而此函数返回玩家视角中心点所**指向**的玩家 ID

:::

## 相关函数

- [GetPlayerCameraTargetActor](GetPlayerCameraTargetActor): 获取玩家当前注视的演员 ID
- [GetPlayerCameraTargetVehicle](GetPlayerCameraTargetVehicle): 获取玩家当前注视的载具 ID
- [GetPlayerCameraTargetObject](GetPlayerCameraTargetObject): 获取玩家当前注视的物体 ID
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): 获取玩家视角前向向量
