---
title: OnVehicleSirenStateChange
sidebar_label: OnVehicleSirenStateChange
description: 当载具警报器状态发生变更时触发此回调函数。
tags: ["vehicle"]
---

<VersionWarn name='callback' version='SA-MP 0.3.7' />

## 描述

当载具的警报器状态被切换时触发此回调函数。

| 参数      | 说明                             |
| --------- | -------------------------------- |
| playerid  | 切换警报器状态的玩家ID（驾驶员） |
| vehicleid | 警报器状态发生变更的载具ID       |
| newstate  | 警报器新状态（0=关闭，1=开启）   |

## 返回值

**1** - 阻止游戏模式接收此回调  
**0** - 允许回调传递给游戏模式

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnVehicleSirenStateChange(playerid, vehicleid, newstate)
{
    if (newstate)
    {
        GameTextForPlayer(playerid, "~W~警报器 ~G~开启", 1000, 3);
    }
    else
    {
        GameTextForPlayer(playerid, "~W~警报器 ~r~关闭", 1000, 3);
    }
    return 1;
}
```

## 值得了解

:::note

此回调仅在警报器开关状态切换时触发，长按喇叭触发的交替警报器声不会触发

:::

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [GetVehicleParamsSirenState](../functions/GetVehicleParamsSirenState): 检测载具警报器状态
