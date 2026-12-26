---
title: OnPlayerStreamIn
sidebar_label: OnPlayerStreamIn
description: 当某个玩家的客户端流加载其他玩家时触发此回调函数。
tags: ["player"]
---

## 描述

当某个玩家的客户端流加载其他玩家时触发此回调函数。

| 参数        | 说明               |
| ----------- | ------------------ |
| playerid    | 被流加载的玩家ID   |
| forplayerid | 发起流加载的玩家ID |

## 返回值

此回调不处理返回值。

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnPlayerStreamIn(playerid, forplayerid)
{
    new string[40];
    format(string, sizeof(string), "玩家 %d 现在已被流加载到你的客户端。", playerid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

## 值得了解

<NoteNPCCallbacks />

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerStreamOut](OnPlayerStreamOut): 当玩家被其他客户端流卸载时触发
- [OnActorStreamIn](OnActorStreamIn): 当演员被玩家客户端流加载时触发
- [OnVehicleStreamIn](OnVehicleStreamIn): 当载具被玩家客户端流加载时触发
