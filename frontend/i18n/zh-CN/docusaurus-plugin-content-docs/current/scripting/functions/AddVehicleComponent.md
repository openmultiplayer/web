---
title: AddVehicleComponent
sidebar_label: AddVehicleComponent
description: 为载具添加一个「组件」（通常称为「改装件」）
tags: ["vehicle"]
---

## 描述

为载具添加一个「组件」（通常称为「改装件」）。有效组件可参考[此列表](../resources/carcomponentid)。

| 参数                                     | 说明                                        |
| ---------------------------------------- | ------------------------------------------- |
| vehicleid                                | 需要添加组件的载具 ID（注意与模型 ID 区分） |
| [component](../resources/carcomponentid) | 要添加的组件 ID                             |

## 返回值

**true** - 组件添加成功

**false** - 载具不存在导致添加失败

## 示例

```pawn
new gTaxi;

public OnGameModeInit()
{
    gTaxi = AddStaticVehicle(420, -2482.4937, 2242.3936, 4.6225, 179.3656, 6, 1); // 出租车
    return 1;
}

public OnPlayerStateChange(playerid, PLAYER_STATE:newstate, PLAYER_STATE:oldstate)
{
    if (newstate == PLAYER_STATE_DRIVER && oldstate == PLAYER_STATE_ONFOOT)
    {
        if (GetPlayerVehicleID(playerid) == gTaxi)
        {
            AddVehicleComponent(gTaxi, 1010); // 氮气加速
            SendClientMessage(playerid, 0xFFFFFFAA, "已为出租车安装氮气加速装置");
        }
    }
    return 1;
}
```

## 值得了解

:::warning

使用无效的[组件 ID](../resources/carcomponentid) 会导致玩家游戏崩溃（该问题已在 open.mp 中修复）

:::

## 相关函数

- [RemoveVehicleComponent](RemoveVehicleComponent): 移除载具组件
- [GetVehicleComponentInSlot](GetVehicleComponentInSlot): 获取载具指定槽位的组件
- [GetVehicleComponentType](GetVehicleComponentType): 通过组件 ID 获取其类型
- [VehicleCanHaveComponent](VehicleCanHaveComponent): 验证组件是否适配该载具

## 相关回调

- [OnVehicleMod](../callbacks/OnVehicleMod): 当载具被改装时触发
- [OnEnterExitModShop](../callbacks/OnEnterExitModShop): 当载具进入/离开改装店时触发

## 相关资源

- [载具改装件 ID 列表](../resources/carcomponentid)
