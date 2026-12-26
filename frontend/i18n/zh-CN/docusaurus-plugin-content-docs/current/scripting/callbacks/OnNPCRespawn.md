---
title: OnNPCRespawn
sidebar_label: OnNPCRespawn
description: 当 NPC 重生时调用此回调。
tags: ["npc"]
---

<VersionWarn name='callback' version='omp v1.5.8.3079' />

## 描述

当 NPC 重生时调用此回调。

| 参数  | 说明             |
| ----- | ---------------- |
| npcid | 重生的 NPC 的 ID |

## 返回值

此回调不处理返回值。

## 示例

```pawn
public OnNPCRespawn(npcid)
{
    printf("[NPC] NPC %d 已重生", npcid);

    // 通知追踪此 NPC 的玩家
    for (new playerid = 0; playerid < MAX_PLAYERS; playerid++)
    {
        if (!IsPlayerConnected(playerid))
            continue;

        if (PlayerNPC[playerid] == npcid)
        {
            SendClientMessage(playerid, 0x00FF00FF, "你追踪的 NPC %d 已重生", npcid);
        }
    }
    return 1;
}
```

## 值得了解

- 当 NPC 使用 `NPC_Respawn` 重生后调用此回调
- NPC 的生命值和护甲在重生期间会自动恢复
- 重生时任何正在进行的移动、回放等都会停止

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [NPC_Respawn](../functions/NPC_Respawn): 重生 NPC
- [NPC_Spawn](../functions/NPC_Spawn): 生成 NPC
- [NPC_SetHealth](../functions/NPC_SetHealth): 设置 NPC 的生命值
- [NPC_SetPos](../functions/NPC_SetPos): 设置 NPC 的位置

## 相关回调

- [OnNPCSpawn](OnNPCSpawn): NPC 生成时调用
- [OnNPCDeath](OnNPCDeath): NPC 死亡时调用
- [OnPlayerSpawn](OnPlayerSpawn): 当玩家生成时调用
