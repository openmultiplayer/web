---
title: GetVehicleModelsUsed
sidebar_label: GetVehicleModelsUsed
description: 获取服务器上已使用的载具模型数量。
tags: ["vehicle"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

获取服务器上已使用的载具模型数量。

## 示例

```pawn
public OnGameModeInit()
{
    printf("已使用载具模型数: %d", GetVehicleModelsUsed());
}
```

## 相关函数

- [GetVehicleModelCount](GetVehicleModelCount): 获取指定载具模型的计数
