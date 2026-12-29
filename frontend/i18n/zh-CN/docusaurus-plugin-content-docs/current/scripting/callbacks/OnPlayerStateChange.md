---
title: OnPlayerStateChange
sidebar_label: OnPlayerStateChange
description: 当玩家状态发生改变时触发此回调函数。
tags: ["player"]
---

## 描述

当玩家[状态](../resources/playerstates)发生改变时触发此回调函数。例如：当玩家从载具驾驶员状态切换为步行状态时。

| 参数                  | 说明                 |
| --------------------- | -------------------- |
| playerid              | 状态发生改变的玩家ID |
| PLAYER_STATE:newstate | 玩家当前的新状态     |
| PLAYER_STATE:oldstate | 玩家之前的旧状态     |

## 返回值

此回调不处理返回值。

此回调始终在滤镜脚本中优先触发。

## 示例

```pawn
public OnPlayerStateChange(playerid, PLAYER_STATE:newstate, PLAYER_STATE:oldstate)
{
    if (oldstate == PLAYER_STATE_ONFOOT && newstate == PLAYER_STATE_DRIVER) // 玩家以驾驶员身份进入载具
    {
        new vehicleid = GetPlayerVehicleID(playerid);
        AddVehicleComponent(vehicleid, 1010); // 为载具添加氮气加速系统
    }
    return 1;
}
```

## 值得了解

<NoteNPCCallbacks />

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerInteriorChange](OnPlayerInteriorChange): 当玩家切换室内场景时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [GetPlayerState](../functions/GetPlayerState): 获取玩家当前状态
- [GetPlayerSpecialAction](../functions/GetPlayerSpecialAction): 获取玩家当前特殊动作
- [SetPlayerSpecialAction](../functions/SetPlayerSpecialAction): 设置玩家特殊动作

## 相关资源

- [玩家状态](../resources/playerstates)
