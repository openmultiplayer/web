---
title: TogglePlayerGhostMode
sidebar_label: TogglePlayerGhostMode
description: 切换玩家的幽灵模式。
tags: ["player"]
---

<VersionWarn version='omp v1.1.0.2612' />

## 描述

切换玩家的幽灵模式状态。该模式启用后将禁用玩家模型之间的物理碰撞。

| 参数        | 说明                                |
| ----------- | ----------------------------------- |
| playerid    | 需切换模式的玩家 ID                 |
| bool:enable | 设为'true'启用幽灵模式，'false'禁用 |

## 返回值

玩家已连接时返回 **true**，否则返回 **false**。

## 示例代码

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/ghostmode", true))
    {
        TogglePlayerGhostMode(playerid, true);
        SendClientMessage(playerid, -1, "服务器：你已启用幽灵模式！");
        return 1;
    }
    return 0;
}
```

## 相关函数

- [GetPlayerGhostMode](GetPlayerGhostMode): 获取玩家当前幽灵模式状态
