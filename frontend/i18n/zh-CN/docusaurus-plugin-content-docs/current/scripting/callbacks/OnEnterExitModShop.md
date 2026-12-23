---
title: OnEnterExitModShop
sidebar_label: OnEnterExitModShop
description: 当玩家进入或离开改装店时触发此回调
tags: ["player"]
---

## 描述

当玩家进入或离开载具改装店时触发此回调。

| 参数       | 说明                                                                         |
| ---------- | ---------------------------------------------------------------------------- |
| playerid   | 触发事件的玩家 ID                                                            |
| enterexit  | 状态标识：**1**=进入改装店，**0**=离开改装店                                 |
| interiorid | 玩家进入的改装店[室内空间 ID](../resources/interiorids#改装店)（离开时为 0） |

## 返回值

**0** - 阻止其他滤镜脚本接收此回调  
**1** - 允许传递给后续滤镜脚本

在滤镜脚本中总是优先被调用。

## 示例

```pawn
public OnEnterExitModShop(playerid, enterexit, interiorid)
{
    if (enterexit == 0) // 当enterexit为0时表示玩家离开
    {
        SendClientMessage(playerid, COLOR_WHITE, "好车！你被征收了 $100 的税。");
        GivePlayerMoney(playerid, -100);
    }
    return 1;
}
```

## 值得了解

:::warning

**已知问题**：多名玩家同时进入同一改装店时会发生模型碰撞

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnVehicleMod](OnVehicleMod)：当载具被改装时触发
- [OnVehicleRespray](OnVehicleRespray)：当玩家离开改装店时触发（即使颜色未改变）
- [OnVehiclePaintjob](OnVehiclePaintjob)：玩家在改装店内预览载具涂装时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [IsPlayerInModShop](../functions/IsPlayerInModShop)：检测玩家是否在改装店内
- [AddVehicleComponent](../functions/AddVehicleComponent)：为载具添加改装组件
