---
title: OnPlayerExitedMenu
sidebar_label: OnPlayerExitedMenu
description: 当玩家退出菜单时触发此回调函数。
tags: ["player", "menu"]
---

## 描述

当玩家退出菜单时触发此回调函数。

| 参数     | 说明             |
| -------- | ---------------- |
| playerid | 退出菜单的玩家ID |

## 返回值

此回调不处理返回值。

此回调始终在游戏模式中优先触发

## 示例

```pawn
public OnPlayerExitedMenu(playerid)
{
    TogglePlayerControllable(playerid, true); // 当玩家退出菜单时解除冻结状态
    return 1;
}
```

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerSelectedMenuRow](OnPlayerSelectedMenuRow): 当玩家选择菜单行时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [CreateMenu](../functions/CreateMenu): 创建菜单
- [DestroyMenu](../functions/DestroyMenu): 销毁菜单
