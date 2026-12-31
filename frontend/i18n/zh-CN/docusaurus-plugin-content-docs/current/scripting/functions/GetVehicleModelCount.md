---
title: GetVehicleModelCount
sidebar_label: GetVehicleModelCount
description: 获取指定载具模型的数量。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

获取指定载具模型在服务器上的实例数量。

## 参数

| 参数名  | 说明                                        |
| ------- | ------------------------------------------- |
| modelid | 目标[载具模型](../resources/vehicleid)的 ID |

## 返回值

使用指定模型的载具数量。若模型 ID 不在有效范围（400 至 611）内，则返回 `0`。

## 示例代码

```pawn
public OnGameModeInit()
{
    CreateVehicle(560, 2112.7607, -1308.3751, 23.6797, 90.0000, -1, -1, 100);
	CreateVehicle(560, 2104.5730, -1308.3313, 23.6797, 90.0000, -1, -1, 100);
	CreateVehicle(560, 2120.3616, -1308.4973, 23.6797, 90.0000, -1, -1, 100);

    new modelid = 560;
    printf("载具模型：%d - 数量：%d", modelid, GetVehicleModelCount(modelid)); // 载具模型：560 - 数量：3
}
```

## 相关函数

- [CreateVehicle](CreateVehicle): 动态创建载具
- [GetVehicleModelsUsed](GetVehicleModelsUsed): 获取服务器上已使用的载具模型数量
