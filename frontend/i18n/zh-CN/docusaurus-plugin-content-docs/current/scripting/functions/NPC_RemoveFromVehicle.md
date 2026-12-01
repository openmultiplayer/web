---
title: NPC_RemoveFromVehicle
sidebar_label: NPC_RemoveFromVehicle
description: 将 NPC 从其当前载具中移出。
tags: ["npc", "vehicle"]
---

<VersionWarnZH_CN version='omp v1.5.8.3079' />

## 描述

将 NPC 从其当前载具中移出。

| 参数  | 说明      |
| ----- | --------- |
| npcid | NPC 的 ID |

## 返回值

如果 NPC 成功从载具中移出则返回`true`，否则返回`false`。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/npcremovefromvehicle", true))
    {
        new npcid = PlayerNPC[playerid];
        if (npcid == INVALID_NPC_ID)
            return SendClientMessage(playerid, 0xFF0000FF, "你没有在调试NPC。");

        if (!NPC_IsValid(npcid))
            return SendClientMessage(playerid, 0xFF0000FF, "无效的NPC。");

        new bool:success = NPC_RemoveFromVehicle(npcid);

        SendClientMessage(playerid, 0x00FF00FF, "NPC %d 从载具中移出：%s", npcid, success ? "成功" : "失败");
        return 1;
    }
    return 0;
}
```

## 值得了解

- NPC 会立即出现在载具外，没有退出动画
- 使用 NPC_ExitVehicle 进行带动画的退出
- 如果 NPC 不在载具中则返回 false
- NPC 位置将设置在载具附近

## 相关函数

- [NPC_PutInVehicle](NPC_PutInVehicle): 将 NPC 放入载具
- [NPC_ExitVehicle](NPC_ExitVehicle): 使 NPC 带动画退出载具
- [NPC_GetVehicleID](NPC_GetVehicleID): 获取 NPC 的载具
- [NPC_GetVehicleSeat](NPC_GetVehicleSeat): 获取 NPC 在载具中的座位

## 相关回调

_此函数不会触发任何特定的回调。_
