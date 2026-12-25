---
title: ForceClassSelection
sidebar_label: ForceClassSelection
description: 强制玩家返回职业选择界面。
tags: ["class"]
---

## 描述

此函数强制指定玩家返回职业选择界面。

| 参数     | 说明                        |
| -------- | --------------------------- |
| playerid | 要送回职业选择界面的玩家 ID |

## 返回值

此函数不返回特定值。

## 示例

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/class", true))
    {
        ForceClassSelection(playerid);  // 强制玩家返回职业选择界面
        TogglePlayerSpectating(playerid, true);
        TogglePlayerSpectating(playerid, false);
        return 1;
    }
    return 0;
}
```

## 值得了解

:::warning

- 玩家在重生之前不会回到职业选择界面。可以借助 [TogglePlayerSpectating](TogglePlayerSpectating) 实现，如上例所示。
- 与 [TogglePlayerSpectating](TogglePlayerSpectating) 配合使用时（如上例所示），此函数不会触发到 `PLAYER_STATE_WASTED` 的[状态变化](../callbacks/OnPlayerStateChange)，该状态见[这里](../resources/playerstates)。

:::

## 相关函数

- [AddPlayerClass](AddPlayerClass): 添加职业类别
- [SetPlayerSkin](SetPlayerSkin): 设置玩家皮肤
- [GetPlayerSkin](GetPlayerSkin): 获取玩家当前皮肤 ID

## 相关回调

- [OnPlayerRequestClass](../callbacks/OnPlayerRequestClass): 当玩家在职业选择界面切换职业时触发
