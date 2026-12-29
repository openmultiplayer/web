---
title: OnVehicleSpawn
sidebar_label: OnVehicleSpawn
description: 当载具重生时触发此回调函数。
tags: ["vehicle"]
---

:::warning

此回调**仅**在载具**重新**生成时触发！使用[CreateVehicle](../functions/CreateVehicle)和[AddStaticVehicle](../functions/AddStaticVehicle)([Ex](../functions/AddStaticVehicleEx))创建载具**不会**触发此回调

:::

## 描述

当载具**重**生时触发此回调函数。

| 参数      | 说明         |
| --------- | ------------ |
| vehicleid | 重生的载具ID |

## 返回值

**0** - 阻止其他滤镜脚本接收此回调  
**1** - 允许此回调传递给其他滤镜脚本

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnVehicleSpawn(vehicleid)
{
    printf("载具 %i 已重生！", vehicleid);
    return 1;
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnVehicleDeath](OnVehicleDeath): 当载具被摧毁时触发
- [OnPlayerSpawn](OnPlayerSpawn): 当玩家生成时调用

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [SetVehicleToRespawn](../functions/SetVehicleToRespawn): 重置一辆载具
- [CreateVehicle](../functions/CreateVehicle): 动态创建载具
