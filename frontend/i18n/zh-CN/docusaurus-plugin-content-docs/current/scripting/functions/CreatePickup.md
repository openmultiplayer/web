---
title: CreatePickup
sidebar_label: CreatePickup
description: 创建拾取物，功能与 AddStaticPickup 完全相同，但会返回拾取物 ID，可用于后续销毁和拾取检测。
tags: ["pickup"]
---

## 描述

此函数功能与 [AddStaticPickup](AddStaticPickup) 相同，但会返回可用于后续销毁操作的拾取物 ID，并能通过 [OnPlayerPickUpPickup](../callbacks/OnPlayerPickUpPickup) 回调追踪拾取事件。

| 参数                             | 说明                                       |
| -------------------------------- | ------------------------------------------ |
| [model](../resources/pickupids)  | 拾取物[模型 ID](../resources/pickupids)    |
| [type](../resources/pickuptypes) | 拾取物[行为类型](../resources/pickuptypes) |
| Float:x                          | X 轴坐标                                   |
| Float:y                          | Y 轴坐标                                   |
| Float:z                          | Z 轴坐标                                   |
| virtualWorld = 0                 | 所属虚拟世界 ID（-1 表示全可见）           |

## 返回值

返回创建的拾取物 ID，失败时返回 **-1**（[拾取物数量上限](../resources/limits)）。

## 应用示例

```pawn
new pickup_Armour; // 创建变量存储拾取物ID

public OnGameModeInit()
{
    // 在坐标(1503.3359,1432.3585,10.1191)创建护甲拾取物
    pickup_Armour = CreatePickup(1242, 2, 1503.3359, 1432.3585, 10.1191, -1);
    return 1;
}

public OnPlayerPickUpPickup(playerid, pickupid)
{
    if (pickupid == pickup_Armour)
    {
        DestroyPickup(pickup_Armour); // 使用ID销毁拾取物
        pickup_Armour = INVALID_PICKUP; // 重置变量避免冲突
    }
    return 1;
}
```

## 值得了解

:::note

- 仅[类型](../resources/pickuptypes) **14** 的拾取物支持载具内拾取（特殊类型如贿赂物品例外）
- 所有玩家可见且可拾取
- 由于延迟，如果在拾取物被拾取的瞬间调用 [DestroyPickup](DestroyPickup)，可能出现多名玩家同时拾取同一个拾取物；可通过变量规避。
- 某些拾取物类型带有「自动响应」，例如在拾取物中使用 M4 模型会自动给予玩家武器和部分弹药。

:::

:::tip

完全脚本控制的拾取物建议使用类型 1

:::

:::warning

**已知问题**：当 X/Y 坐标超出 ±4096 范围时，拾取物不可见且不会触发拾取回调

:::

## 相关函数

- [AddStaticPickup](AddStaticPickup): 添加静态拾取物
- [DestroyPickup](DestroyPickup): 销毁拾取物
- [IsValidPickup](IsValidPickup): 检查拾取物是否有效
- [IsPickupStreamedIn](IsPickupStreamedIn): 检查拾取物是否已为指定玩家流加载
- [IsPickupHiddenForPlayer](IsPickupHiddenForPlayer): 检查拾取物是否对指定玩家隐藏
- [SetPickupPos](SetPickupPos): 设置拾取物的位置
- [GetPickupPos](GetPickupPos): 获取拾取物的坐标
- [SetPickupModel](SetPickupModel): 设置拾取物的模型
- [GetPickupModel](GetPickupModel): 获取拾取物的模型 ID
- [SetPickupType](SetPickupType): 设置拾取物的类型
- [GetPickupType](GetPickupType): 获取拾取物的类型
- [SetPickupVirtualWorld](SetPickupVirtualWorld): 设置拾取物的虚拟世界 ID
- [GetPickupVirtualWorld](GetPickupVirtualWorld): 获取拾取物的虚拟世界 ID
- [ShowPickupForPlayer](ShowPickupForPlayer): 为指定玩家显示拾取物
- [HidePickupForPlayer](HidePickupForPlayer): 为指定玩家隐藏拾取物
- [CreatePlayerPickup](CreatePlayerPickup): 创建仅对单个玩家可见的拾取物
- [DestroyPlayerPickup](DestroyPlayerPickup): 销毁玩家拾取物

## 相关回调

- [OnPlayerPickUpPickup](../callbacks/OnPlayerPickUpPickup): 当玩家拾取拾取物时触发
- [OnPickupStreamIn](../callbacks/OnPickupStreamIn): 当拾取物进入玩家的可视范围时触发
- [OnPickupStreamOut](../callbacks/OnPickupStreamOut): 当拾取物离开玩家的可视范围时触发

## 相关资源

- [拾取物模型列表](../resources/pickupids)
- [拾取物类型说明](../resources/pickuptypes)
