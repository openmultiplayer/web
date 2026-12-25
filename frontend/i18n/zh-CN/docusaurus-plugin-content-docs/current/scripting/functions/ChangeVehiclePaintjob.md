---
title: ChangeVehiclePaintjob
sidebar_label: ChangeVehiclePaintjob
description: 修改载具的涂装样式
tags: ["vehicle"]
---

## 描述

修改载具的涂装样式（纯色修改请参考[ChangeVehicleColor](ChangeVehicleColor)）

| 参数      | 说明                                                                     |
| --------- | ------------------------------------------------------------------------ |
| vehicleid | 目标载具 ID                                                              |
| paintjob  | 要应用的[涂装样式 ID](../resources/paintjobs)。使用 3 可移除当前涂装样式 |

## 返回值

此函数始终返回 **true**（执行成功），即使指定载具不存在

## 示例代码

```pawn
new rand = random(3); // 随机生成0、1或2（均为有效值）
new vehicleid = GetPlayerVehicleID(playerid);

ChangeVehicleColor(vehicleid, 1, 1); // 确保载具为白色以获得更好效果
ChangeVehiclePaintjob(vehicleid, rand); // 将玩家当前载具的涂装样式改为随机样式
```

## 值得了解

:::warning

若载具颜色为黑色，涂装样式可能无法显示。建议应用涂装前先将载具改为白色：

```pawn
ChangeVehicleColor(vehicleid, 1, 1);
```

:::

## 相关函数

- [GetVehiclePaintjob](GetVehiclePaintjob): 获取载具的涂装样式 ID
- [ChangeVehicleColor](ChangeVehicleColor): 设置载具颜色

## 相关回调

- [OnVehiclePaintjob](../callbacks/OnVehiclePaintjob): 玩家在改装店内预览载具涂装时触发

## 相关资源

- [载具涂装样式 ID 对照表](../resources/paintjobs)
