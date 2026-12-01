---
title: NPC_GetVehicleHealth
sidebar_label: NPC_GetVehicleHealth
description: 获取 NPC 载具的耐久度。
tags: ["npc", "vehicle"]
---

<VersionWarnZH_CN version='omp v1.5.8.3079' />

## 描述

获取 NPC 载具的耐久度。

| 参数  | 说明      |
| ----- | --------- |
| npcid | NPC 的 ID |

## 返回值

返回载具耐久度（浮点数），若 NPC 不在载具中则返回 0.0。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/checkvehiclehealth", true))
    {
        new npcid = PlayerNPC[playerid];
        if (npcid == INVALID_NPC_ID)
            return SendClientMessage(playerid, 0xFF0000FF, "你没有在调试NPC。");

        if (!NPC_IsValid(npcid))
            return SendClientMessage(playerid, 0xFF0000FF, "无效的NPC。");

        if (NPC_GetVehicle(npcid) == INVALID_VEHICLE_ID)
            return SendClientMessage(playerid, 0xFFFF00FF, "NPC %d 没有在任何载具中。", npcid);

        new Float:health;
        NPC_GetVehicleHealth(npcid, health);

        SendClientMessage(playerid, 0x00FF00FF, "NPC %d 载具耐久度: %.2f", npcid, health);
        return 1;
    }
    return 0;
}
```

## 值得了解

- 若 NPC 不在载具中则返回 0.0
- 载具耐久度通常范围在 0.0 到 1000.0 之间
- 耐久度低于 250.0 通常意味着载具会起火

## 相关函数

- [NPC_SetVehicleHealth](NPC_SetVehicleHealth): 设置载具耐久度
- [NPC_GetVehicle](NPC_GetVehicle): 获取 NPC 当前载具
- [NPC_GetVehicleID](NPC_GetVehicleID): 获取载具 ID
- [NPC_PutInVehicle](NPC_PutInVehicle): 将 NPC 放入载具

## 相关回调

_此函数不会触发任何特定的回调。_
