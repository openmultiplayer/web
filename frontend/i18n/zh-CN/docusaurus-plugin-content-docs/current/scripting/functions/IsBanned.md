---
title: IsBanned
sidebar_label: IsBanned
description: 检查指定IP地址是否被封禁
tags: ["ip address"]
---

<VersionWarnZH_CN version='omp v1.1.0.2612' />

## 描述

检查指定 IP 地址是否存在于封禁列表中。

| 参数              | 说明               |
| ----------------- | ------------------ |
| const ipAddress[] | 需要检查的 IP 地址 |

## 返回值

**true** - IP 地址已被封禁  
**false** - IP 地址未被封禁

## 示例

```pawn
if (IsBanned("255.255.255.255"))
{
    // 执行相关操作
}
```

## 值得了解

:::tip

封禁列表可通过查看 **bans.json** 文件获取

:::

## 相关函数

- [BlockIpAddress](BlockIpAddress): 阻止指定IP地址在指定时间内连接服务器
- [UnBlockIpAddress](UnBlockIpAddress): 解除先前被阻止的 IP 地址
- [Ban](Ban): 封禁指定玩家
- [BanEx](BanEx): 封禁玩家并指定原因
- [Kick](Kick): 踢出服务器
- [ClearBanList](ClearBanList): 清空封禁列表
