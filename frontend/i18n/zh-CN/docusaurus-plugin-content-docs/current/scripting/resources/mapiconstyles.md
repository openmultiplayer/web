---
title: 地图图标样式
sidebar_label: 地图图标样式
description: 可用的地图图标样式列表
tags: ["map icon"]
---

:::info

本页面列出了所有可通过[SetPlayerMapIcon](../functions/SetPlayerMapIcon)函数使用的地图图标样式。

:::

| 数值 | 常量                      | 含检查点标记 | 雷达地图范围             |
| ---- | ------------------------- | ------------ | ------------------------ |
| 0    | MAPICON_LOCAL             | 否           | 仅限近距离               |
| 1    | MAPICON_GLOBAL            | 否           | 在范围内时显示于雷达边缘 |
| 2    | MAPICON_LOCAL_CHECKPOINT  | 是           | 仅限近距离               |
| 3    | MAPICON_GLOBAL_CHECKPOINT | 是           | 在范围内时显示于雷达边缘 |

:::note

使用检查点样式时，图标位置还会在游戏世界中显示类似检查点的标记，因此使用时请务必提供正确的 Z 坐标（不能只给 X 和 Y）。

:::
