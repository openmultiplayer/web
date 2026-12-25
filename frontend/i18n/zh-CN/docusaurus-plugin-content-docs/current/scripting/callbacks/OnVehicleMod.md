---
title: OnVehicleMod
sidebar_label: OnVehicleMod
description: 当载具被改装时触发此回调函数。
tags: ["vehicle"]
---

## 描述

当载具被改装（添加组件）时触发此回调函数。

| 参数        | 说明                                                  |
| ----------- | ----------------------------------------------------- |
| playerid    | 进行改装的玩家ID（载具驾驶员）                        |
| vehicleid   | 被改装的载具ID                                        |
| componentid | 添加到载具的[改装组件ID](../resources/carcomponentid) |

## 返回值

返回 **0** 可使改装不同步、不再传播给其他玩家。

此回调始终在游戏模式中优先触发，因此在游戏模式中返回 0 也会阻止其他滤镜脚本处理此事件。

## 示例

```pawn
public OnVehicleMod(playerid, vehicleid, componentid)
{
    printf("载具 %d 被玩家 %d 改装，使用组件ID %d", vehicleid, playerid, componentid);

    if (GetPlayerInterior(playerid) == 0)
    {
        BanEx(playerid, "非法改装"); // 反非法改装脚本
        return 0; // 阻止非法改装同步给其他玩家
        // 经测试有效，即使服务器允许通过指令/菜单等方式改装
    }
    return 1;
}
```

## 值得了解

:::note

此回调不会通过 [AddVehicleComponent](../functions/AddVehicleComponent) 函数触发

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnEnterExitModShop](OnEnterExitModShop): 当载具进入/离开改装店时触发
- [OnVehiclePaintjob](OnVehiclePaintjob): 玩家在改装店内预览载具涂装时触发
- [OnVehicleRespray](OnVehicleRespray): 当载具重新涂装时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [AddVehicleComponent](../functions/AddVehicleComponent): 为载具添加改装组件
