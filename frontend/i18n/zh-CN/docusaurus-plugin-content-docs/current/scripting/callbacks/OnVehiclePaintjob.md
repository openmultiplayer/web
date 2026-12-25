---
title: OnVehiclePaintjob
sidebar_label: OnVehiclePaintjob
description: 当玩家在改装店预览载具涂装时触发此回调函数。
tags: ["vehicle"]
---

## 描述

当玩家在改装店内预览载具涂装时触发此回调函数（注意：玩家购买涂装时不会触发）。

| 参数       | 说明                                     |
| ---------- | ---------------------------------------- |
| playerid   | 变更涂装预览的玩家ID                     |
| vehicleid  | 变更涂装预览的载具ID                     |
| paintjobid | 新预览的[涂装ID](../resources/paintjobs) |

## 返回值

此回调始终在游戏模式中优先触发，返回0将阻止其他滤镜脚本处理此事件。

## 示例

```pawn
public OnVehiclePaintjob(playerid, vehicleid, paintjobid)
{
    new string[128];
    format(string, sizeof(string), "你已将载具预览涂装变更为 %d 号样式！", paintjobid);
    SendClientMessage(playerid, 0x33AA33AA, string);
    return 1;
}
```

## 值得了解

:::note

- 此回调不会通过 [ChangeVehiclePaintjob](../functions/ChangeVehiclePaintjob) 函数触发
- 如需检测玩家**购买**涂装行为，可使用 [vSync](https://github.com/Vasily-X/vSync) 插件的 OnVehicleChangePaintjob 回调

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnVehicleRespray](OnVehicleRespray): 当载具重新涂装时触发
- [OnVehicleMod](OnVehicleMod): 当载具被改装时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [ChangeVehiclePaintjob](../functions/ChangeVehiclePaintjob): 修改载具涂装样式
- [ChangeVehicleColor](../functions/ChangeVehicleColor): 设置载具颜色
