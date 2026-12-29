---
title: OnVehicleStreamIn
sidebar_label: OnVehicleStreamIn
description: 当载具被流加载到玩家客户端时触发此回调函数。
tags: ["vehicle"]
---

## 描述

当载具被流加载到玩家客户端时触发此回调函数。

| 参数        | 说明                      |
| ----------- | ------------------------- |
| vehicleid   | 被流加载的载具ID          |
| forplayerid | 该载具为其流加载的玩家 ID |

## 返回值

此回调不处理返回值。

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnVehicleStreamIn(vehicleid, forplayerid)
{
    new string[32];
    format(string, sizeof(string), "你现在可以看到载具 %d。", vehicleid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## 值得了解

<NoteNPCCallbacks />

## 相关回调

- [OnVehicleStreamOut](OnVehicleStreamOut): 当载具从玩家客户端流卸载时触发
- [OnPlayerStreamIn](OnPlayerStreamIn): 当玩家被其他客户端流加载时触发
- [OnPlayerStreamOut](OnPlayerStreamOut): 当玩家被其他客户端流卸载时触发
