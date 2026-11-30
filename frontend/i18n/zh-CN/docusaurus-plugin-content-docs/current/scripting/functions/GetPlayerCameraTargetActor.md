---
title: GetPlayerCameraTargetActor
sidebar_label: GetPlayerCameraTargetActor
description: 允许你获取玩家当前正在注视的演员（若有）的ID。
tags: ["player", "camera", "actor"]
---

<VersionWarnZH_CN version='SA-MP 0.3.7' />

## 描述

获取玩家当前正在注视的演员（若有）的 ID。

| 参数名   | 说明                          |
| -------- | ----------------------------- |
| playerid | 需要获取目标演员 ID 的玩家 ID |

## 返回值

玩家正在注视的演员 ID（若无可视演员则返回 INVALID_ACTOR_ID）

## 示例代码

```pawn
new bool:ActorHandsup[MAX_ACTORS];

public OnPlayerConnect(playerid)
{
    EnablePlayerCameraTarget(playerid, true);
    return 1;
}

public OnPlayerUpdate(playerid)
{
    // 检测玩家当前注视的演员（若有）
    new playerTargetActor = GetPlayerCameraTargetActor(playerid);

    if (playerTargetActor != INVALID_ACTOR_ID)
    {
        // 获取玩家当前武器以检测是否持械
        new playerWeapon = GetPlayerWeapon(playerid);

        // 获取玩家按键状态以检测是否处于瞄准状态
        new KEY:keys, updown, leftright;
        GetPlayerKeys(playerid, keys, updown, leftright);

        // 若演员未举手且玩家持械瞄准
        if (!ActorHandsup[playerTargetActor] && playerWeapon >= 22 && playerWeapon <= 42 && keys & KEY_AIM)
        {
            // 应用举手动画
            ApplyActorAnimation(playerTargetActor, "SHOP", "SHP_HandsUp_Scr", 4.1, 0, 0, 0, 1, 0);

            // 标记演员已举手状态
            ActorHandsup[playerTargetActor] = true;
        }
    }
    return 1;
}
```

## 须知

:::tip

此函数仅返回玩家**视角方向**上的演员 ID，如需检测玩家是否正在**瞄准**该演员，请使用[GetPlayerTargetActor](GetPlayerTargetActor)

:::

:::warning

此函数默认禁用以节省带宽，需使用[EnablePlayerCameraTarget](EnablePlayerCameraTarget)为每个玩家单独启用

:::

## 相关函数

- [GetPlayerTargetActor](GetPlayerTargetActor): 获取指定玩家正在瞄准的演员 ID
- [GetPlayerCameraTargetPlayer](GetPlayerCameraTargetPlayer): 获取玩家当前注视的玩家 ID
- [GetPlayerCameraTargetVehicle](GetPlayerCameraTargetVehicle): 获取玩家当前注视的车辆 ID
- [GetPlayerCameraTargetObject](GetPlayerCameraTargetObject): 获取玩家当前注视的物体 ID
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): 获取玩家视角前向向量
