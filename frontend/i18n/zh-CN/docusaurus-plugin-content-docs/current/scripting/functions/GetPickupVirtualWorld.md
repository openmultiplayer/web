---
title: GetPickupVirtualWorld
sidebar_label: GetPickupVirtualWorld
description: 获取拾取物所属的虚拟世界ID
tags: ["pickup"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取拾取物所属的虚拟世界 ID。

| 参数     | 说明                               |
| -------- | ---------------------------------- |
| pickupid | 需要获取虚拟世界 ID 的拾取物标识符 |

## 返回值

返回拾取物所属的虚拟世界 ID。

## 示例代码

```pawn
new g_Pickup;

public OnGameModeInit()
{
    g_Pickup = CreatePickup(1239, 1, 1686.6160, 1455.4277, 10.7705, 20);

    new worldid = GetPickupVirtualWorld(g_Pickup);
    // worldid = 20
    return 1;
}
```

## 相关函数

- [CreatePickup](CreatePickup): 创建拾取物
- [AddStaticPickup](AddStaticPickup): 添加静态拾取物
- [DestroyPickup](DestroyPickup): 销毁拾取物
- [IsValidPickup](IsValidPickup): 验证拾取物有效性
- [IsPickupStreamedIn](IsPickupStreamedIn): 检测拾取物是否已为指定玩家流加载
- [IsPickupHiddenForPlayer](IsPickupHiddenForPlayer): 检测拾取物是否对玩家隐藏
- [SetPickupPos](SetPickupPos): 设置拾取物的位置
- [GetPickupPos](GetPickupPos): 获取拾取物的坐标
- [SetPickupModel](SetPickupModel): 设置拾取物模型
- [GetPickupModel](GetPickupModel): 获取拾取物模型 ID
- [SetPickupType](SetPickupType): 设置拾取物类型
- [GetPickupType](GetPickupType): 获取拾取物类型
- [SetPickupVirtualWorld](SetPickupVirtualWorld): 设置拾取物的虚拟世界 ID
- [ShowPickupForPlayer](ShowPickupForPlayer): 为指定玩家显示拾取物
- [HidePickupForPlayer](HidePickupForPlayer): 为指定玩家隐藏拾取物
- [SetPickupForPlayer](SetPickupForPlayer): 为指定玩家调整拾取物的模型、类型和位置
