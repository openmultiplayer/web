---
title: SetVehicleNumberPlate
sidebar_label: SetVehicleNumberPlate
description: 设置载具车牌。
tags: ["vehicle"]
---

## 描述

设置载具的车牌。

| 参数                | 说明                 |
| ------------------- | -------------------- |
| vehicleid           | 要设置车牌的载具 ID  |
| const numberPlate[] | 要在车牌上显示的文本 |

## 返回值

**true** - 函数执行成功。

**false** - 函数执行失败。载具不存在。

## 示例

```pawn
new
	vehicleid = CreateVehicle(542, 2074.73, 1089.89, 10.51, 0.0, -1, -1, -1);
SetVehicleNumberPlate(vehicleid, "ABCD 123"); // 设置车牌号为ABCD 123
```

## 值得了解

:::note

- 此函数不会进行内置错误校验。请勿为无车牌载具（船只、飞机等）设置自定义车牌，这会导致不必要的客户端处理
- 需[重新生成](SetVehicleToRespawn)或重新流加载载具才能使更改生效
- 车牌文本最大支持 32 字符（含颜色代码）
- 可视区域仅显示约 9-10 个字符，超长文本会自动换行
- 部分载具模型（如 Boxville 498）使用倒置车牌，可用 Boxburg 609 替代（它是 Boxville 的复制版本，但使用正常车牌）。

:::

:::tip

车牌文本支持[颜色代码嵌入](../resources/colorslist#颜色嵌入)

:::

## 相关函数

- [GetVehicleNumberPlate](GetVehicleNumberPlate): 获取载具车牌
- [SetVehicleToRespawn](SetVehicleToRespawn): 重生一辆载具
- [ChangeVehicleColor](ChangeVehicleColor): 设置载具颜色
- [ChangeVehiclePaintjob](ChangeVehiclePaintjob): 修改载具涂装样式
