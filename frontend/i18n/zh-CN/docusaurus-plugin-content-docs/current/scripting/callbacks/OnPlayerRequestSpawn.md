---
title: OnPlayerRequestSpawn
sidebar_label: OnPlayerRequestSpawn
description: 当玩家通过职业选择界面尝试生成角色时触发此回调函数（按下SHIFT或点击生成按钮）。
tags: ["player", "class"]
---

## 描述

当玩家通过职业选择界面尝试生成角色时触发此回调函数（按下 SHIFT 或点击生成按钮）。

| 参数     | 说明                  |
| -------- | --------------------- |
| playerid | 请求生成角色的玩家 ID |

## 返回值

在此回调中返回 **0** 会阻止该玩家生成。

此回调始终在滤镜脚本中最先被调用，因此在滤镜脚本中返回 0 也会阻止其他脚本继续处理该回调。

## 示例

```pawn
public OnPlayerRequestSpawn(playerid)
{
    if (!IsPlayerAdmin(playerid)) // 非管理员玩家
    {
        SendClientMessage(playerid, -1, "你无权生成角色。");
        return 0; // 阻止生成
    }
    return 1; // 允许生成
}
```

## 值得了解

<NoteNPCCallbacksZH_CN />

:::tip

如需限制玩家使用特定职业生成，需在 [OnPlayerRequestClass](OnPlayerRequestClass) 回调中将最后查看的职业类别保存到变量中

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerSpawn](OnPlayerSpawn): 当玩家生成时调用
- [OnPlayerRequestClass](OnPlayerRequestClass): 当玩家在职业选择界面切换职业时触发
