---
title: AddStaticVehicleEx
sidebar_label: AddStaticVehicleEx
description: 在游戏模式中添加可自定义重生时间的静态载具（模型会预加载给玩家）
tags: ["vehicle"]
---

## 描述

在游戏模式中添加静态载具（模型会预加载给玩家）。

与 [AddStaticVehicle](AddStaticVehicle) 的唯一区别：可设置载具无人驾驶后的重生时间。

| 参数                                   | 说明                                                  |
| -------------------------------------- | ----------------------------------------------------- |
| modelid                                | [载具模型 ID](../resources/vehicleid)                 |
| Float:spawnX                           | 生成点的 X 坐标                                       |
| Float:spawnY                           | 生成点的 Y 坐标                                       |
| Float:spawnZ                           | 生成点的 Z 坐标                                       |
| Float:angle                            | 载具初始朝向角度                                      |
| [colour1](../resources/vehiclecolorid) | 主颜色 ID                                             |
| [colour2](../resources/vehiclecolorid) | 副颜色 ID                                             |
| respawnDelay                           | 载具无人驾驶后的重生延迟（单位：秒）                  |
| bool:addSiren                          | 默认值'false'。为载具添加警报器功能（需载具自带喇叭） |

## 返回值

成功创建的载具 ID（范围 1 至 MAX_VEHICLES）。

若创建失败（达到载具上限或无效模型 ID）返回 **INVALID_VEHICLE_ID（65535）**。

## 示例

```pawn
public OnGameModeInit()
{
    // 添加一架九头蛇战斗机（520），无人驾驶15秒后重生
    AddStaticVehicleEx(520, 2109.1763, 1503.0453, 32.2887, 82.2873, -1, -1, 15);

    return 1;
}
```

## 相关函数

- [AddStaticVehicle](AddStaticVehicle): 添加静态载具
- [CreateVehicle](CreateVehicle): 动态创建载具
- [DestroyVehicle](DestroyVehicle): 销毁载具
- [GetVehicleParamsSirenState](GetVehicleParamsSirenState): 检测载具警报器状态
- [SetVehicleSpawnInfo](SetVehicleSpawnInfo): 配置载具生成参数
- [GetVehicleSpawnInfo](GetVehicleSpawnInfo): 获取载具生成信息
- [ChangeVehicleColours](ChangeVehicleColours): 修改载具颜色
- [GetVehicleColours](GetVehicleColours): 获取载具颜色配置
- [SetVehicleRespawnDelay](SetVehicleRespawnDelay): 设置载具重生延迟
- [GetVehicleRespawnDelay](GetVehicleRespawnDelay): 获取载具重生延迟

## 相关回调

- [OnVehicleSpawn](../callbacks/OnVehicleSpawn): 载具重生时触发
- [OnVehicleSirenStateChange](../callbacks/OnVehicleSirenStateChange): 载具警报器状态变化时触发

## 相关资源

- [载具模型列表](../resources/vehicleid): 游戏内所有载具模型的完整清单
- [载具颜色 ID](../resources/vehiclecolorid): 所有载具颜色 ID 对照表
