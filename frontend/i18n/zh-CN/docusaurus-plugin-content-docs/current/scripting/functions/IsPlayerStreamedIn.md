---
title: IsPlayerStreamedIn
sidebar_label: IsPlayerStreamedIn
description: 检测玩家是否在另一玩家的客户端中完成流加载。
tags: ["player"]
---

## 描述

检测指定玩家是否在目标玩家的客户端中完成流加载。

| 参数        | 说明                            |
| ----------- | ------------------------------- |
| playerid    | 被检测的玩家 ID                 |
| forplayerid | 目标玩家 ID（检测的客户端主体） |

## 返回值

**true** - 玩家*已*完成流加载

**false** - 玩家*未*完成流加载

## 示例代码

```pawn
if (IsPlayerStreamedIn(playerid, 0))
{
	SendClientMessage(playerid, -1, "ID 0 可以看到你。");
}
```

## 值得了解

:::note

- **SA-MP 服务器:** 玩家距离超过 200 米时自动流卸载（参见[server.cfg](../../server/server.cfg) - **stream_distance**）
- **open.mp 服务器:** 玩家距离超过 200 米时自动流卸载（参见[config.json](../../server/config.json) - **network.stream_radius**）

:::

## 相关函数

- [IsActorStreamedIn](IsActorStreamedIn): 检测演员是否已为玩家流加载
- [IsVehicleStreamedIn](IsVehicleStreamedIn): 检测载具是否已为玩家流加载

## 相关回调

- [OnPlayerStreamIn](../callbacks/OnPlayerStreamIn): 当玩家被其他客户端流加载时触发
- [OnPlayerStreamOut](../callbacks/OnPlayerStreamOut): 当玩家被其他客户端流卸载时触发
- [OnVehicleStreamIn](../callbacks/OnVehicleStreamIn): 当载具被玩家客户端流加载时触发
- [OnVehicleStreamOut](../callbacks/OnVehicleStreamOut): 当载具从玩家客户端流卸载时触发
