---
title: IsAdminTeleportAllowed
sidebar_label: IsAdminTeleportAllowed
description: 检查是否允许远程控制台管理员通过右键点击地图传送
tags: ["rcon", "administration"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检查远程控制台管理员是否被允许通过右键点击地图进行传送。

## 返回值

**true** - 允许传送  
**false** - 禁止传送

## 示例

```pawn
if (IsAdminTeleportAllowed())
{
    // 执行相关操作
}
```

## 相关函数

- [AllowAdminTeleport](AllowAdminTeleport): 设置远程控制台管理员的传送权限
- [AllowPlayerTeleport](AllowPlayerTeleport): 设置玩家的地图传送权限
- [IsPlayerAdmin](IsPlayerAdmin): 检测玩家是否为RCON管理员
