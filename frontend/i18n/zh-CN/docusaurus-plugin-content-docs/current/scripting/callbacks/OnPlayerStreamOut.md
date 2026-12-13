---
title: OnPlayerStreamOut
sidebar_label: OnPlayerStreamOut
description: 当某个玩家的客户端流卸载其他玩家时触发此回调函数。
tags: ["player"]
---

## 描述

当某个玩家的客户端流卸载其他玩家时触发此回调函数。

| 参数        | 说明               |
| ----------- | ------------------ |
| playerid    | 被流卸载的玩家ID   |
| forplayerid | 发起流卸载的玩家ID |

## 返回值

此回调不处理返回值。

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnPlayerStreamOut(playerid, forplayerid)
{
    new string[80];
    format(string, sizeof(string), "你的计算机刚刚卸载了玩家ID %d", playerid);
    SendClientMessage(forplayerid, 0xFF0000FF, string);
    return 1;
}
```

## 值得了解

<NoteNPCCallbacks />

:::warning

当玩家断开连接时，OnPlayerStreamOut不会为双方玩家触发

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerStreamIn](OnPlayerStreamIn): 当玩家被其他客户端流加载时触发
- [OnActorStreamOut](OnActorStreamOut): 当演员被玩家客户端流卸载时触发
- [OnVehicleStreamOut](OnVehicleStreamOut): 当载具从玩家客户端流卸载时触发
