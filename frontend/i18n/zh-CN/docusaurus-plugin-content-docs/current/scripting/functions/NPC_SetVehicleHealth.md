---
title: NPC_SetVehicleHealth
sidebar_label: NPC_SetVehicleHealth
description: 设置 NPC 载具的耐久度。
tags: ["npc", "vehicle", "health"]
---

<VersionWarn version='omp v1.5.8.3079' />

## 描述

设置 NPC 载具的耐久度。

| 参数         | 说明                 |
| ------------ | -------------------- |
| npcid        | NPC 的 ID            |
| Float:health | 耐久度（0.0-1000.0） |

## 返回值

如果操作成功则返回`true`，否则返回`false`。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/setvehiclehealth ", true, 18))
    {
        new npcid = PlayerNPC[playerid];
        if (npcid == INVALID_NPC_ID)
            return SendClientMessage(playerid, 0xFF0000FF, "你没有在调试NPC。");

        if (!NPC_IsValid(npcid))
            return SendClientMessage(playerid, 0xFF0000FF, "无效的NPC。");

        new Float:health = floatstr(cmdtext[18]);

        NPC_SetVehicleHealth(npcid, health);
        SendClientMessage(playerid, 0x00FF00FF, "NPC %d 载具耐久度设置为 %.2f", npcid, health);

        return 1;
    }
    return 0;
}
```

## 值得了解

- 仅在 NPC 在载具中时有效
- 耐久度范围从 0.0（已摧毁）到 1000.0（完美状态）
- 载具耐久度低于 250 时会爆炸

## 相关函数

- [NPC_GetVehicleHealth](NPC_GetVehicleHealth): 获取载具耐久度
- [NPC_GetVehicleID](NPC_GetVehicleID): 获取 NPC 的载具
- [NPC_PutInVehicle](NPC_PutInVehicle): 将 NPC 放入载具
- [SetVehicleHealth](SetVehicleHealth): 设置载具耐久度

## 相关回调

_此函数不会触发任何特定的回调。_
