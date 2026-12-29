---
title: OnNPCFinishMove
sidebar_label: OnNPCFinishMove
description: 当 NPC 完成移动到目标位置时调用此回调。
tags: ["npc", "movement"]
---

<VersionWarn name='callback' version='omp v1.5.8.3079' />

## 描述

当 NPC 完成移动到目标位置时调用此回调。

| 参数  | 说明                 |
| ----- | -------------------- |
| npcid | 完成移动的 NPC 的 ID |

## 返回值

此回调不处理返回值。

## 示例

```pawn
public OnNPCFinishMove(npcid)
{
    // 查找所有追踪此 NPC 的玩家
    for (new playerid = 0; playerid < MAX_PLAYERS; playerid++)
    {
        if (!IsPlayerConnected(playerid))
            continue;

        if (PlayerNPC[playerid] == npcid)
        {
            new Float:x, Float:y, Float:z;
            NPC_GetPos(npcid, x, y, z);
            SendClientMessage(playerid, 0x00FF00FF, "NPC %d 完成移动到位置 (%.2f, %.2f, %.2f)", npcid, x, y, z);
        }
    }
    return 1;
}
```

## 值得了解

- 此回调适用于所有类型的 NPC 移动（步行、跑步、冲刺、驾驶）
- 当 NPC 到达移动函数设置的目标位置时调用此回调
- 对于基于路径的移动，当整个路径完成时调用此回调（路径特定的回调请参见 `OnNPCFinishMovePath`）
- 对于跟随玩家，当 NPC 停止跟随时调用此回调（如果禁用了自动重启）

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [NPC_Move](../functions/NPC_Move): 使 NPC 移动到指定位置
- [NPC_MoveToPlayer](../functions/NPC_MoveToPlayer): 使 NPC 跟随玩家
- [NPC_StopMove](../functions/NPC_StopMove): 停止 NPC 移动
- [NPC_IsMoving](../functions/NPC_IsMoving): 检查 NPC 是否正在移动

## 相关回调

- [OnNPCFinishNodePoint](OnNPCFinishNodePoint): 当 NPC 到达节点中的特定点时调用
- [OnNPCFinishNode](OnNPCFinishNode): NPC 完成节点导航时调用
- [OnNPCFinishMovePath](OnNPCFinishMovePath): NPC 完成路径时调用
