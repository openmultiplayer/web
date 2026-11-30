---
title: OnVehicleStreamOut
sidebar_label: OnVehicleStreamOut
description: 当车辆从玩家客户端流卸载时触发此回调函数（车辆距离过远超出可视范围）。
tags: ["vehicle"]
---

## 描述

当车辆从玩家客户端流卸载时触发此回调函数（车辆距离过远超出可视范围）。

| 参数        | 说明                     |
| ----------- | ------------------------ |
| vehicleid   | 被流卸载的车辆ID         |
| forplayerid | 停止流加载该车辆的玩家ID |

## 返回值

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnVehicleStreamOut(vehicleid, forplayerid)
{
    new string[48];
    format(string, sizeof(string), "你的客户端已停止流加载车辆 %d", vehicleid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## 须知

<NoteNPCCallbacksZH_CN />

## 相关回调

- [OnVehicleStreamIn](OnVehicleStreamIn): 当车辆被玩家客户端流加载时触发
- [OnPlayerStreamIn](OnPlayerStreamIn): 当玩家被其他客户端流加载时触发
- [OnPlayerStreamOut](OnPlayerStreamOut): 当玩家被其他客户端流卸载时触发
