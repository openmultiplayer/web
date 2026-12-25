---
title: IsValidMenu
sidebar_label: IsValidMenu
description: 检测菜单ID是否有效。
tags: ["menu"]
---

## 描述

检测指定菜单 ID 是否有效。

| 参数        | 说明            |
| ----------- | --------------- |
| Menu:menuid | 要检测的菜单 ID |

## 返回值

**true** - 菜单有效

**false** - 菜单无效

## 相关函数

- [CreateMenu](CreateMenu): 创建菜单
- [DestroyMenu](DestroyMenu): 销毁菜单
- [DisableMenu](DisableMenu): 禁用菜单
- [DisableMenuRow](DisableMenuRow): 全局禁用指定菜单行
- [AddMenuItem](AddMenuItem): 为菜单添加项目
- [SetMenuColumnHeader](SetMenuColumnHeader): 设置菜单列标题
- [IsMenuDisabled](IsMenuDisabled): 检查菜单是否被禁用
- [IsMenuRowDisabled](IsMenuRowDisabled): 检查菜单行是否禁用

## 相关回调

- [OnPlayerSelectedMenuRow](../callbacks/OnPlayerSelectedMenuRow): 当玩家选择菜单行时触发
- [OnPlayerExitedMenu](../callbacks/OnPlayerExitedMenu): 当玩家退出菜单时触发
