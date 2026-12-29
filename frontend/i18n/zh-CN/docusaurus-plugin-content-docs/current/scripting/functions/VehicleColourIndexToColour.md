---
title: VehicleColourIndexToColour
sidebar_label: VehicleColourIndexToColour
description: 将载具颜色索引转换为HEX格式颜色值（RGBA）。
tags: ["vehicle"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

将载具颜色索引转换为 HEX 格式颜色值（RGBA）。

## 参数

| 参数         | 说明                                        |
| ------------ | ------------------------------------------- |
| index        | [载具颜色索引](../resources/vehiclecolorid) |
| alpha = 0xFF | Alpha 通道（默认值为 0xFF）                 |

## 返回值

指定颜色索引对应的 RGBA 颜色值。

## 示例

```pawn
new colour = VehicleColourIndexToColour(3, 0xFF); // 将索引3转换为不透明度FF的HEX颜色
```

## 相关函数

- [GetRandomVehicleColourPair](GetRandomVehicleColourPair): 获取指定载具模型的随机有效颜色索引组合
- [GetVehicleColours](GetVehicleColours): 获取载具颜色配置
