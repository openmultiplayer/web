---
title: CreateMenu
sidebar_label: CreateMenu
description: 创建菜单。
tags: ["menu"]
---

## 描述

创建菜单。

| 参数               | 说明                                          |
| ------------------ | --------------------------------------------- |
| const title[]      | 新菜单的标题。                                |
| columns            | 新菜单的列数。                                |
| Float:x            | X 轴位置（基于 640x460 画布坐标系，0=最左侧） |
| Float:y            | Y 轴位置（基于 640x460 画布坐标系，0=最顶部） |
| Float:column1width | 首列宽度                                      |
| Float:column2width | 次列宽度                                      |
| OPEN_MP_TAGS:...   | 不定数量的任意标签参数。                      |

## 返回值

成功返回菜单 ID，创建失败返回-1。

## 应用示例

```pawn
new Menu:exampleMenu;

public OnGameModeInit()
{
    // 创建双列菜单（位置200,100 列宽150）
    exampleMenu = CreateMenu("示例菜单", 2, 200.0, 100.0, 150.0, 150.0);
    return 1;
}
```

## 值得了解

:::note

- 此函数仅创建菜单容器，需调用[ShowMenuForPlayer](ShowMenuForPlayer)显示
- 只能创建并访问 2 列（0 和 1）。
- 标题长度大于或等于 32 字符时将被截断为 30 字符。

:::

:::warning

- 单个菜单最多容纳 12 个选项项
- 服务器最多同时存在 128 个菜单

:::

## 相关函数

- [AddMenuItem](AddMenuItem): 添加菜单选项项
- [SetMenuColumnHeader](SetMenuColumnHeader): 设置列标题
- [DestroyMenu](DestroyMenu): 销毁菜单实例
- [ShowMenuForPlayer](ShowMenuForPlayer): 向玩家展示菜单
- [HideMenuForPlayer](HideMenuForPlayer): 隐藏玩家可见菜单

## 相关回调

- [OnPlayerSelectedMenuRow](../callbacks/OnPlayerSelectedMenuRow): 玩家选择菜单项时触发
- [OnPlayerExitedMenu](../callbacks/OnPlayerExitedMenu): 玩家退出菜单时触发
