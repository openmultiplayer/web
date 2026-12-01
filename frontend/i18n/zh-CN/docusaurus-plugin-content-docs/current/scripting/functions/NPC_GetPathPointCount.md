---
title: NPC_GetPathPointCount
sidebar_label: NPC_GetPathPointCount
description: 获取 NPC 路径中点的数量。
tags: ["npc", "path"]
---

<VersionWarnZH_CN version='omp v1.5.8.3079' />

## 描述

获取 NPC 路径中点的数量。

| 参数   | 说明      |
| ------ | --------- |
| pathid | 路径的 ID |

## 返回值

返回路径中点的数量，若路径无效则返回 0。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/checkpathpointcount", true))
    {
        new pathid = PlayerPatrolPath[playerid];
        if (pathid == INVALID_PATH_ID)
            return SendClientMessage(playerid, 0xFFFF00FF, "未指定巡逻路径。");

        new count = NPC_GetPathPointCount(pathid);

        SendClientMessage(playerid, 0x00FF00FF, "路径 %d 有 %d 个点", pathid, count);
        return 1;
    }
    return 0;
}

```

## 值得了解

- 若路径无效或为空则返回 0

## 相关函数

- [NPC_AddPointToPath](NPC_AddPointToPath): 向路径添加点
- [NPC_RemovePointFromPath](NPC_RemovePointFromPath): 从路径移除点
- [NPC_GetPathPoint](NPC_GetPathPoint): 获取路径中特定点的信息
- [NPC_ClearPath](NPC_ClearPath): 清除路径中的所有点

## 相关回调

- [OnNPCFinishMovePath](../callbacks/OnNPCFinishMovePath): NPC 完成路径时调用
