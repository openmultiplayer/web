---
title: IsPickupHiddenForPlayer
sidebar_label: IsPickupHiddenForPlayer
description: 检查指定拾取物是否对玩家隐藏
tags: ["player", "pickup"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检查特定拾取物是否对指定玩家处于隐藏状态。

| 参数     | 说明                |
| -------- | ------------------- |
| playerid | 玩家 ID             |
| pickupid | 需要检查的拾取物 ID |

## 返回值

**true** - 拾取物已对玩家隐藏  
**false** - 拾取物未对该玩家隐藏

## 示例

```pawn
new g_Pickup;

public OnGameModeInit()
{
    g_Pickup = CreatePickup(1242, 2, 1503.3359, 1432.3585, 10.1191, -1);
    return 1;
}

public OnPlayerSpawn(playerid)
{
    HidePickupForPlayer(playerid, g_Pickup);

    if (IsPickupHiddenForPlayer(playerid, g_Pickup))
    {
        // 执行相关逻辑
    }
    return 1;
}
```

## 相关函数

- [CreatePickup](CreatePickup): 创建拾取物
- [AddStaticPickup](AddStaticPickup): 添加静态拾取物
- [DestroyPickup](DestroyPickup): 销毁拾取物
- [IsValidPickup](IsValidPickup): 验证拾取物有效性
- [IsPickupStreamedIn](IsPickupStreamedIn): 检测拾取物是否已为指定玩家流加载
- [SetPickupPos](SetPickupPos): 设置拾取物的位置
- [GetPickupPos](GetPickupPos): 获取拾取物的坐标
- [SetPickupModel](SetPickupModel): 设置拾取物模型
- [GetPickupModel](GetPickupModel): 获取拾取物模型 ID
- [SetPickupType](SetPickupType): 设置拾取物类型
- [GetPickupType](GetPickupType): 获取拾取物类型
- [SetPickupVirtualWorld](SetPickupVirtualWorld): 设置拾取物的虚拟世界 ID
- [GetPickupVirtualWorld](GetPickupVirtualWorld): 获取拾取物虚拟世界 ID
- [ShowPickupForPlayer](ShowPickupForPlayer): 为指定玩家显示拾取物
- [HidePickupForPlayer](HidePickupForPlayer): 为指定玩家隐藏拾取物
- [SetPickupForPlayer](SetPickupForPlayer): 为指定玩家调整拾取物的模型、类型和位置
