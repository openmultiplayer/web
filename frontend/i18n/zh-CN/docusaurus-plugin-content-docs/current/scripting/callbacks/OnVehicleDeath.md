---
title: OnVehicleDeath
sidebar_label: OnVehicleDeath
description: 当载具被摧毁（爆炸或浸没水中）时触发此回调函数。
tags: ["vehicle"]
---

## 描述

当载具被摧毁时触发此回调函数，触发条件包括：

- 载具爆炸
- 载具浸没水中

| 参数      | 说明                                                                          |
| --------- | ----------------------------------------------------------------------------- |
| vehicleid | 被摧毁的载具ID                                                                |
| killerid  | 报告（同步）载具摧毁状态的玩家ID（参数名易误解，通常为驾驶员/乘客或最近玩家） |

## 返回值

此回调不处理返回值。

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnVehicleDeath(vehicleid, killerid)
{
    new string[64];
    format(string, sizeof(string), "载具 %i 已被摧毁。报告者：玩家 %i。", vehicleid, killerid);
    SendClientMessageToAll(0xFFFFFFFF, string);
    return 1;
}
```

## 值得了解

:::note

当载具进入水中时也会触发此回调；若仅部分浸没，仍可通过传送或驶出水域挽救载具。该回调不会第二次触发；载具可能在驾驶员下车后或经过短暂时间后消失。

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnVehicleSpawn](OnVehicleSpawn): 载具重生时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [SetVehicleHealth](../functions/SetVehicleHealth): 设置载具耐久度
