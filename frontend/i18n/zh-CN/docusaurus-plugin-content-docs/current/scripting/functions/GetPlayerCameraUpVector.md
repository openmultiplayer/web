---
title: GetPlayerCameraUpVector
sidebar_label: GetPlayerCameraUpVector
description: 此函数返回指向玩家视角上方的向量，即指向屏幕顶部中央的向量
tags: ["player", "camera"]
---

## 描述

此函数返回指向玩家视角上方的向量，即指向屏幕顶部中央的向量

| 参数名   | 说明                                          |
| -------- | --------------------------------------------- |
| playerid | 需要获取视角垂直向量的玩家 ID                 |
| &Float:x | 用于存储 X 坐标分量的浮点变量（通过引用传递） |
| &Float:y | 用于存储 Y 坐标分量的浮点变量（通过引用传递） |
| &Float:z | 用于存储 Z 坐标分量的浮点变量（通过引用传递） |

## 返回值

三维向量数据将存储在指定的变量中

## 值得了解

:::warning

此函数已在 SA-MP 0.3b 版本中移除

:::

## 相关函数

- [GetPlayerCameraPos](GetPlayerCameraPos): 获取玩家视角的位置
- [GetPlayerCameraFrontVector](GetPlayerCameraFrontVector): 获取玩家视角前向向量
