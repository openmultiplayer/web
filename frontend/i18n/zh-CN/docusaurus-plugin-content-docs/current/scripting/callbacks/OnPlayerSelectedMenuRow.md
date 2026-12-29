---
title: OnPlayerSelectedMenuRow
sidebar_label: OnPlayerSelectedMenuRow
description: 当玩家从菜单中选择项目时触发此回调函数（通过ShowMenuForPlayer显示菜单）。
tags: ["player", "menu"]
---

## 描述

当玩家从菜单（通过[ShowMenuForPlayer](../functions/ShowMenuForPlayer)显示）中选择项目时触发此回调函数。

| 参数     | 说明                      |
| -------- | ------------------------- |
| playerid | 选择菜单项的玩家ID        |
| row      | 被选中的行号（首行ID为0） |

## 返回值

此回调不处理返回值。

此回调始终在游戏模式中优先触发

## 示例

```pawn
new Menu:MyMenu;

public OnGameModeInit()
{
    // 创建菜单并添加选项
    MyMenu = CreateMenu("示例菜单", 1, 50.0, 180.0, 200.0, 200.0);
    AddMenuItem(MyMenu, 0, "选项1");
    AddMenuItem(MyMenu, 0, "选项2");
    return 1;
}

public OnPlayerSelectedMenuRow(playerid, row)
{
    if (GetPlayerMenu(playerid) == MyMenu)
    {
        switch (row)
        {
            case 0: // 第一行被选中
            {
                print("选项1 被选中");
            }
            case 1: // 第二行被选中
            {
                print("选项2 被选中");
            }
        }
    }
    return 1;
}
```

## 值得了解

:::note

回调函数不会直接传递菜单ID，需使用[GetPlayerMenu](../functions/GetPlayerMenu)获取当前菜单

:::

## 相关回调

以下回调可能有用，因为它们以某种方式与此回调相关。

- [OnPlayerExitedMenu](OnPlayerExitedMenu): 当玩家退出菜单时触发
- [OnDialogResponse](OnDialogResponse): 当玩家响应对话框时触发

## 相关函数

以下函数可能有用，因为它们以某种方式与此回调相关。

- [CreateMenu](../functions/CreateMenu): 创建菜单
- [DestroyMenu](../functions/DestroyMenu): 销毁菜单
- [AddMenuItem](../functions/AddMenuItem): 为菜单添加项目
- [ShowMenuForPlayer](../functions/ShowMenuForPlayer): 为玩家显示菜单
- [HideMenuForPlayer](../functions/HideMenuForPlayer): 隐藏玩家的菜单
