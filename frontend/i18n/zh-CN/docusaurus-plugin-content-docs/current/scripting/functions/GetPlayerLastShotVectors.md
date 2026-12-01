---
title: GetPlayerLastShotVectors
sidebar_label: GetPlayerLastShotVectors
description: 获取玩家最后一次射击子弹的起始点和命中点坐标
tags: ["player"]
---

## 描述

获取玩家最后一次射击子弹的起始点和命中点坐标

| 参数           | 说明                                    |
| -------------- | --------------------------------------- |
| playerid       | 需要获取射击信息的玩家 ID               |
| &Float:originX | 用于存储子弹发射原点 X 坐标的浮点型变量 |
| &Float:originY | 用于存储子弹发射原点 Y 坐标的浮点型变量 |
| &Float:originZ | 用于存储子弹发射原点 Z 坐标的浮点型变量 |
| &Float:hitPosX | 用于存储子弹命中点 X 坐标的浮点型变量   |
| &Float:hitPosY | 用于存储子弹命中点 Y 坐标的浮点型变量   |
| &Float:hitPosZ | 用于存储子弹命中点 Z 坐标的浮点型变量   |

## 返回值

**true** - 函数执行成功

**false** - 函数执行失败（指定的玩家不存在）

最后一次射击的坐标信息会被存储在指定的变量中

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (strcmp(cmdtext, "/lastshot", true) == 0)
    {
        new string[128],
            Float:originX, Float:originY, Float:originZ,
            Float:hitPosX, Float:hitPosY, Float:hitPosZ;

        GetPlayerLastShotVectors(playerid, originX, originY, originZ, hitPosX, hitPosY, hitPosZ);

        format(string, sizeof(string), "Last Shot Information: Origin: %f, %f, %f. Hit position: %f, %f, %f", originX, originY, originZ, hitPosX, hitPosY, hitPosZ);
        SendClientMessage(playerid, -1, string);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

- 此函数仅在**开启**[延迟补偿](../../server/LagCompensation)时生效
- 若子弹未命中任何物体，命中点坐标将返回 0。当前无法计算子弹在空中的飞行距离
- 即使该次射击已脱同步（例如在 [OnPlayerWeaponShot](../callbacks/OnPlayerWeaponShot) 中返回 0），函数仍会返回该次射击的信息

:::

## 相关函数

- [GetPlayerWeaponData](GetPlayerWeaponData): 获取玩家指定槽位的武器及弹药数据（例如 SMG 槽位）
- [GetPlayerWeapon](GetPlayerWeapon): 获取玩家当前手持武器
- [VectorSize](VectorSize): 计算向量的模长

## 相关回调

- [OnPlayerWeaponShot](../callbacks/OnPlayerWeaponShot): 当玩家开火时触发
